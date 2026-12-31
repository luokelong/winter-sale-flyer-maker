import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { THEME_OPTIONS, WinterSaleCanvas } from './components/WinterSaleCanvas';
import type {
  FlyerLayoutMode,
  HostContext,
  HostTier,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface FlyerFormState extends Record<string, unknown> {
  storeName: string;
  headlineTop: string;
  headlineBottom: string;
  bannerText: string;
  discountText: string;
  saleDates: string;
  promoCode: string;
  details: string;
  contactInfo: string;
  layoutMode: FlyerLayoutMode;
  showCutLines: boolean;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'winter-sale-flyer-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;

const DEFAULT_FORM_STATE: FlyerFormState = {
  storeName: 'Northstar Boutique',
  headlineTop: 'Winter',
  headlineBottom: 'SALE',
  bannerText: 'LIMITED OFFER ONLY',
  discountText: '50% OFF NOW',
  saleDates: 'Dec 26 – Jan 15',
  promoCode: 'WINTER50',
  details:
    'Shop cozy winter coats, knitwear, boots, and seasonal accessories across the entire store. Valid in-store and online while supplies last.',
  contactInfo: '124 Main Street · Open Daily 10 AM – 8 PM · northstarshop.com',
  layoutMode: '1-up',
  showCutLines: true,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const LAYOUT_OPTIONS: {
  id: FlyerLayoutMode;
  label: string;
  caption: string;
}[] = [
  { id: '1-up', label: '1-Up Poster', caption: 'Full sheet' },
  { id: '2-up', label: '2-Up Half', caption: '2 handouts' },
  { id: '4-up', label: '4-Up Mini', caption: '4 mini flyers' },
];

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_LAYOUT_MODES = new Set<FlyerLayoutMode>(['1-up', '2-up', '4-up']);

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: FlyerFormState
): FlyerFormState {
  const storeName =
    typeof raw.storeName === 'string' ? raw.storeName.slice(0, 40) : defaults.storeName;
  const headlineTop =
    typeof raw.headlineTop === 'string'
      ? raw.headlineTop.slice(0, 24)
      : defaults.headlineTop;
  const headlineBottom =
    typeof raw.headlineBottom === 'string'
      ? raw.headlineBottom.slice(0, 24)
      : defaults.headlineBottom;
  const bannerText =
    typeof raw.bannerText === 'string'
      ? raw.bannerText.slice(0, 40)
      : defaults.bannerText;
  const discountText =
    typeof raw.discountText === 'string'
      ? raw.discountText.slice(0, 32)
      : defaults.discountText;
  const saleDates =
    typeof raw.saleDates === 'string' ? raw.saleDates.slice(0, 40) : defaults.saleDates;
  const promoCode =
    typeof raw.promoCode === 'string' ? raw.promoCode.slice(0, 24) : defaults.promoCode;
  const details =
    typeof raw.details === 'string' ? raw.details.slice(0, 180) : defaults.details;
  const contactInfo =
    typeof raw.contactInfo === 'string'
      ? raw.contactInfo.slice(0, 80)
      : defaults.contactInfo;
  const layoutMode: FlyerLayoutMode =
    typeof raw.layoutMode === 'string' &&
    VALID_LAYOUT_MODES.has(raw.layoutMode as FlyerLayoutMode)
      ? (raw.layoutMode as FlyerLayoutMode)
      : defaults.layoutMode;
  const showCutLines =
    typeof raw.showCutLines === 'boolean' ? raw.showCutLines : defaults.showCutLines;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    storeName,
    headlineTop,
    headlineBottom,
    bannerText,
    discountText,
    saleDates,
    promoCode,
    details,
    contactInfo,
    layoutMode,
    showCutLines,
    paperSize,
    themeId,
  };
}

function toSafeFilename(headlineTop: string, headlineBottom: string, storeName: string): string {
  const combined = [storeName.trim(), headlineTop.trim(), headlineBottom.trim()]
    .filter(Boolean)
    .join(' ');
  const slug = combined
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    storeName,
    headlineTop,
    headlineBottom,
    bannerText,
    discountText,
    saleDates,
    promoCode,
    details,
    contactInfo,
    layoutMode,
    showCutLines,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof FlyerFormState>(field: K, value: FlyerFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Flyer reset',
      detail: 'Restored default winter sale copy, 1-Up Poster layout, US Letter, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(headlineTop, headlineBottom, storeName);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const inputBaseClass =
    'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

  const controls = (
    <>
      {/* 1. Headline & Offer */}
      <section aria-labelledby="section-headline" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-headline" className="text-xs font-semibold text-slate-900">
            1. Headline &amp; Offer
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="headline-top" className="text-xs font-medium text-slate-700">
                Top Headline
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineTop.length}/24
              </span>
            </div>
            <input
              id="headline-top"
              type="text"
              value={headlineTop}
              maxLength={24}
              onChange={(e) => updateFormField('headlineTop', e.target.value)}
              placeholder="Winter"
              className={inputBaseClass}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="headline-bottom" className="text-xs font-medium text-slate-700">
                Main Headline
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headlineBottom.length}/24
              </span>
            </div>
            <input
              id="headline-bottom"
              type="text"
              value={headlineBottom}
              maxLength={24}
              onChange={(e) => updateFormField('headlineBottom', e.target.value)}
              placeholder="SALE"
              className={inputBaseClass}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="offer-banner" className="text-xs font-medium text-slate-700">
              Offer Banner
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {bannerText.length}/40
            </span>
          </div>
          <input
            id="offer-banner"
            type="text"
            value={bannerText}
            maxLength={40}
            onChange={(e) => updateFormField('bannerText', e.target.value)}
            placeholder="LIMITED OFFER ONLY"
            className={inputBaseClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="discount-highlight" className="text-xs font-medium text-slate-700">
              Discount Highlight
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {discountText.length}/32
            </span>
          </div>
          <input
            id="discount-highlight"
            type="text"
            value={discountText}
            maxLength={32}
            onChange={(e) => updateFormField('discountText', e.target.value)}
            placeholder="50% OFF NOW"
            className={inputBaseClass}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Store & Event Details */}
      <section aria-labelledby="section-details" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-details" className="text-xs font-semibold text-slate-900">
            2. Store &amp; Event Details
          </h2>
          <span className="text-[11px] text-slate-400 whitespace-nowrap">
            Optional fields hide if blank
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="store-name" className="text-xs font-medium text-slate-700">
              Store Name
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {storeName.length}/40
            </span>
          </div>
          <input
            id="store-name"
            type="text"
            value={storeName}
            maxLength={40}
            onChange={(e) => updateFormField('storeName', e.target.value)}
            placeholder="Northstar Boutique"
            className={inputBaseClass}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="sale-dates" className="text-xs font-medium text-slate-700">
                Sale Dates
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {saleDates.length}/40
              </span>
            </div>
            <input
              id="sale-dates"
              type="text"
              value={saleDates}
              maxLength={40}
              onChange={(e) => updateFormField('saleDates', e.target.value)}
              placeholder="Dec 26 – Jan 15"
              className={inputBaseClass}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <label htmlFor="promo-code" className="text-xs font-medium text-slate-700">
                Promo Code
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {promoCode.length}/24
              </span>
            </div>
            <input
              id="promo-code"
              type="text"
              value={promoCode}
              maxLength={24}
              onChange={(e) => updateFormField('promoCode', e.target.value)}
              placeholder="WINTER50"
              className={inputBaseClass}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="promo-details" className="text-xs font-medium text-slate-700">
              Promotional Details
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {details.length}/180
            </span>
          </div>
          <textarea
            id="promo-details"
            rows={3}
            value={details}
            maxLength={180}
            onChange={(e) => updateFormField('details', e.target.value)}
            placeholder="Describe eligible categories, exclusions, or in-store and online offer details..."
            className={`${inputBaseClass} resize-y min-h-[76px] leading-relaxed`}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="contact-info" className="text-xs font-medium text-slate-700">
              Location &amp; Contact Line
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {contactInfo.length}/80
            </span>
          </div>
          <input
            id="contact-info"
            type="text"
            value={contactInfo}
            maxLength={80}
            onChange={(e) => updateFormField('contactInfo', e.target.value)}
            placeholder="124 Main Street · Open Daily 10 AM – 8 PM · northstarshop.com"
            className={inputBaseClass}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Print Layout */}
      <section aria-labelledby="section-layout" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-layout" className="text-xs font-semibold text-slate-900">
            3. Print Layout
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap font-tabular">
            {layoutMode === '1-up'
              ? '1 flyer / sheet'
              : layoutMode === '2-up'
                ? '2 flyers / sheet'
                : '4 flyers / sheet'}
          </span>
        </div>

        <div
          role="radiogroup"
          aria-label="Flyer sheet layout"
          className="grid grid-cols-3 gap-2"
        >
          {LAYOUT_OPTIONS.map((option) => {
            const isSelected = layoutMode === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('layoutMode', option.id)}
                className={`min-h-[54px] px-2 py-2 rounded-xl border-2 text-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <span className="block text-xs font-semibold text-slate-900 whitespace-nowrap">
                  {option.label}
                </span>
                <span className="block mt-0.5 text-[11px] text-slate-500 whitespace-nowrap">
                  {option.caption}
                </span>
              </button>
            );
          })}
        </div>

        {layoutMode !== '1-up' ? (
          <label className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 cursor-pointer select-none min-h-[42px]">
            <span className="text-xs font-medium text-slate-700">
              Show dashed cut lines
            </span>
            <input
              type="checkbox"
              checked={showCutLines}
              onChange={(e) => updateFormField('showCutLines', e.target.checked)}
              className="w-4 h-4 accent-slate-900 rounded cursor-pointer"
            />
          </label>
        ) : null}
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 28–65 lb (105–176 gsm) matte brochure paper or cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; so cut lines stay exact. Pro themes extend
          edge-to-edge for borderless printing while keeping all text inside 36 pt safe
          margins.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Paper Weight by Format
          </strong>
          Use 28–32 lb bright matte paper for 1-Up window posters and 65 lb cover stock for
          durable 2-Up counter handouts or 4-Up bag stuffers.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Clean Multi-Up Trimming
          </strong>
          Enable dashed cut lines when printing 2-Up or 4-Up sheets and trim straight along
          the center guide using a paper trimmer or ruler and craft blade.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Winter Sale Flyer Maker"
      toolSubtitle="Customize headline, discount offer, details & print themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <WinterSaleCanvas
          data={{
            storeName,
            headlineTop,
            headlineBottom,
            bannerText,
            discountText,
            saleDates,
            promoCode,
            details,
            contactInfo,
          }}
          layoutMode={layoutMode}
          showCutLines={showCutLines}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
