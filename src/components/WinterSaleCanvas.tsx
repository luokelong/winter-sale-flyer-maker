import React from 'react';
import type {
  FlyerLayoutMode,
  HostTier,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Minimal ink white sheet with crisp charcoal winter linework',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#0F172A]', 'bg-[#94A3B8]'],
  },
  {
    id: 'frost-blue',
    name: 'Frost Blue',
    description: 'Icy cerulean backdrop with frosted boughs & snow silhouettes',
    isPro: true,
    swatchClasses: ['bg-[#1B6B8E]', 'bg-[#0F3F58]', 'bg-[#D8F0FA]'],
  },
  {
    id: 'midnight-pine',
    name: 'Midnight Pine',
    description: 'Deep spruce navy with warm winter gold discount accents',
    isPro: true,
    swatchClasses: ['bg-[#0F2B34]', 'bg-[#E2B459]', 'bg-[#B8DBD4]'],
  },
  {
    id: 'nordic-berry',
    name: 'Nordic Berry',
    description: 'Festive winter crimson with snow white & champagne details',
    isPro: true,
    swatchClasses: ['bg-[#8C1D32]', 'bg-[#59101E]', 'bg-[#F5D5A6]'],
  },
];

interface FlyerVectorPalette {
  cardFill: string;
  upperSkyFill: string | null;
  midSkyBandFill: string | null;
  outerFrameStroke: string;
  outerFrameWidth: number;
  innerAccentStroke: string | null;
  pineDark: string;
  pineMid: string;
  pineFrost: string;
  snowflakeStroke: string;
  snowflakeSecondary: string;
  snowDotPrimary: string;
  snowDotSoft: string;
  storeNameFill: string;
  headlineTopFill: string;
  headlineBottomFill: string;
  headlineOutline: string | null;
  bannerFill: string;
  bannerTextFill: string;
  discountFill: string;
  discountOutline: string | null;
  metaTextFill: string;
  promoCodeFill: string;
  promoRuleStroke: string;
  bodyTextFill: string;
  contactTextFill: string;
  snowbankFill: string;
  snowbankStroke: string | null;
  treeBackFill: string;
  treeFrontFill: string;
  treeFrontStroke: string | null;
  cutLineStroke: string;
  isInkSaver: boolean;
}

const THEME_PALETTES: Record<ThemeId, FlyerVectorPalette> = {
  'ink-saver': {
    cardFill: '#FFFFFF',
    upperSkyFill: null,
    midSkyBandFill: null,
    outerFrameStroke: '#1E293B',
    outerFrameWidth: 1,
    innerAccentStroke: '#CBD5E1',
    pineDark: '#334155',
    pineMid: '#64748B',
    pineFrost: '#94A3B8',
    snowflakeStroke: '#94A3B8',
    snowflakeSecondary: '#CBD5E1',
    snowDotPrimary: '#CBD5E1',
    snowDotSoft: '#E2E8F0',
    storeNameFill: '#475569',
    headlineTopFill: '#0F172A',
    headlineBottomFill: '#0F172A',
    headlineOutline: null,
    bannerFill: '#0F172A',
    bannerTextFill: '#FFFFFF',
    discountFill: '#0F172A',
    discountOutline: null,
    metaTextFill: '#334155',
    promoCodeFill: '#0F172A',
    promoRuleStroke: '#CBD5E1',
    bodyTextFill: '#334155',
    contactTextFill: '#475569',
    snowbankFill: '#F8FAFC',
    snowbankStroke: '#CBD5E1',
    treeBackFill: '#CBD5E1',
    treeFrontFill: '#FFFFFF',
    treeFrontStroke: '#334155',
    cutLineStroke: '#94A3B8',
    isInkSaver: true,
  },
  'frost-blue': {
    cardFill: '#1B6E91',
    upperSkyFill: '#3E7DA0',
    midSkyBandFill: '#29769A',
    outerFrameStroke: '#144F6B',
    outerFrameWidth: 1,
    innerAccentStroke: '#72B2CE',
    pineDark: '#234C6B',
    pineMid: '#6B9AB8',
    pineFrost: '#E2F2FA',
    snowflakeStroke: '#B8E0F2',
    snowflakeSecondary: '#73B3CF',
    snowDotPrimary: '#FFFFFF',
    snowDotSoft: '#96CAE0',
    storeNameFill: '#DCEFF8',
    headlineTopFill: '#FFFFFF',
    headlineBottomFill: '#FFFFFF',
    headlineOutline: '#0F4460',
    bannerFill: '#104966',
    bannerTextFill: '#EBF7FC',
    discountFill: '#FFFFFF',
    discountOutline: '#0F4460',
    metaTextFill: '#DFF2FA',
    promoCodeFill: '#FFFFFF',
    promoRuleStroke: '#79B6D1',
    bodyTextFill: '#E8F6FC',
    contactTextFill: '#CBE7F4',
    snowbankFill: '#FFFFFF',
    snowbankStroke: null,
    treeBackFill: '#9ED2E8',
    treeFrontFill: '#FFFFFF',
    treeFrontStroke: null,
    cutLineStroke: '#B8E0F2',
    isInkSaver: false,
  },
  'midnight-pine': {
    cardFill: '#0F2B34',
    upperSkyFill: '#1A404C',
    midSkyBandFill: '#143540',
    outerFrameStroke: '#091C22',
    outerFrameWidth: 1,
    innerAccentStroke: '#3B6A75',
    pineDark: '#0A2027',
    pineMid: '#37676E',
    pineFrost: '#C5DFDC',
    snowflakeStroke: '#6FA39F',
    snowflakeSecondary: '#3C6C6E',
    snowDotPrimary: '#E5F2F0',
    snowDotSoft: '#5A8D8B',
    storeNameFill: '#C5DFDC',
    headlineTopFill: '#F8FAFC',
    headlineBottomFill: '#F8FAFC',
    headlineOutline: '#07171C',
    bannerFill: '#081A20',
    bannerTextFill: '#E2B459',
    discountFill: '#F0C773',
    discountOutline: '#07171C',
    metaTextFill: '#D4E7E5',
    promoCodeFill: '#F0C773',
    promoRuleStroke: '#4A7B80',
    bodyTextFill: '#E2EFEE',
    contactTextFill: '#B6D3D0',
    snowbankFill: '#F1F7F6',
    snowbankStroke: null,
    treeBackFill: '#3C6C6E',
    treeFrontFill: '#F1F7F6',
    treeFrontStroke: null,
    cutLineStroke: '#7AB0AC',
    isInkSaver: false,
  },
  'nordic-berry': {
    cardFill: '#8C1D32',
    upperSkyFill: '#A62940',
    midSkyBandFill: '#982339',
    outerFrameStroke: '#5C101E',
    outerFrameWidth: 1,
    innerAccentStroke: '#C96778',
    pineDark: '#59101E',
    pineMid: '#B55769',
    pineFrost: '#FBECEE',
    snowflakeStroke: '#E8A5B1',
    snowflakeSecondary: '#C46476',
    snowDotPrimary: '#FFFDF9',
    snowDotSoft: '#DDA0AC',
    storeNameFill: '#FBECEE',
    headlineTopFill: '#FFFDF9',
    headlineBottomFill: '#FFFDF9',
    headlineOutline: '#560F1C',
    bannerFill: '#59101E',
    bannerTextFill: '#FFF8F0',
    discountFill: '#F7D7A8',
    discountOutline: '#560F1C',
    metaTextFill: '#FBECEE',
    promoCodeFill: '#F7D7A8',
    promoRuleStroke: '#CE7384',
    bodyTextFill: '#FDF2F4',
    contactTextFill: '#F3D0D7',
    snowbankFill: '#FFFDF9',
    snowbankStroke: null,
    treeBackFill: '#D58796',
    treeFrontFill: '#FFFDF9',
    treeFrontStroke: null,
    cutLineStroke: '#E8A5B1',
    isInkSaver: false,
  },
};

const SERIF_FONT = '"Times", Georgia, serif';
const SANS_FONT = '"Helvetica", Arial, sans-serif';
const MONO_FONT = '"Courier", monospace';

export interface FlyerContentData {
  storeName: string;
  headlineTop: string;
  headlineBottom: string;
  bannerText: string;
  discountText: string;
  saleDates: string;
  promoCode: string;
  details: string;
  contactInfo: string;
}

export interface WinterSaleCanvasProps {
  data: FlyerContentData;
  layoutMode: FlyerLayoutMode;
  showCutLines: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

function fitFontSize(
  text: string,
  baseSize: number,
  maxWidth: number,
  charWidthRatio: number,
  letterSpacing = 0,
  minSize = 10
): number {
  const len = Math.max(1, text.length);
  const estimated = len * baseSize * charWidthRatio + Math.max(0, len - 1) * letterSpacing;
  if (estimated <= maxWidth) {
    return baseSize;
  }
  const scaled = (baseSize * maxWidth) / estimated;
  return Math.max(minSize, Number(scaled.toFixed(1)));
}

function wrapTextLines(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) {
    return [];
  }

  const words = normalized.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word.length > maxCharsPerLine ? word.slice(0, maxCharsPerLine) : word;
    } else if (current.length + 1 + word.length <= maxCharsPerLine) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      if (lines.length >= maxLines) {
        return lines;
      }
      current = word.length > maxCharsPerLine ? word.slice(0, maxCharsPerLine) : word;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  return lines;
}

interface OutlinedTextProps {
  x: number;
  y: number;
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  fontStyle?: 'normal' | 'italic';
  letterSpacing?: number;
  fill: string;
  outline: string | null;
  outlineWidth?: number;
}

function OutlinedText({
  x,
  y,
  text,
  fontFamily,
  fontSize,
  fontWeight,
  fontStyle = 'normal',
  letterSpacing = 0,
  fill,
  outline,
  outlineWidth = 4,
}: OutlinedTextProps) {
  return (
    <g>
      {outline ? (
        <text
          x={x}
          y={y}
          fill="none"
          stroke={outline}
          strokeWidth={outlineWidth}
          strokeLinejoin="round"
          strokeLinecap="round"
          fontFamily={fontFamily}
          fontSize={fontSize}
          fontWeight={fontWeight}
          fontStyle={fontStyle}
          letterSpacing={letterSpacing}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {text}
        </text>
      ) : null}
      <text
        x={x}
        y={y}
        fill={fill}
        fontFamily={fontFamily}
        fontSize={fontSize}
        fontWeight={fontWeight}
        fontStyle={fontStyle}
        letterSpacing={letterSpacing}
        textAnchor="middle"
        dominantBaseline="alphabetic"
      >
        {text}
      </text>
    </g>
  );
}

interface SnowflakeProps {
  cx: number;
  cy: number;
  radius: number;
  color: string;
  strokeWidth?: number;
  detailed?: boolean;
}

function Snowflake({
  cx,
  cy,
  radius,
  color,
  strokeWidth = 1.15,
  detailed = true,
}: SnowflakeProps) {
  const arms = [0, 60, 120, 180, 240, 300];
  const innerR = radius * 0.22;

  return (
    <g>
      {arms.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const x2 = cx + cos * radius;
        const y2 = cy + sin * radius;

        const b1Dist = radius * 0.52;
        const b1Len = radius * 0.3;
        const b1x = cx + cos * b1Dist;
        const b1y = cy + sin * b1Dist;
        const a1 = rad + Math.PI / 4;
        const a2 = rad - Math.PI / 4;

        const b2Dist = radius * 0.78;
        const b2Len = radius * 0.18;
        const b2x = cx + cos * b2Dist;
        const b2y = cy + sin * b2Dist;

        return (
          <g key={deg}>
            <line
              x1={cx}
              y1={cy}
              x2={Number(x2.toFixed(2))}
              y2={Number(y2.toFixed(2))}
              stroke={color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
            <line
              x1={Number(b1x.toFixed(2))}
              y1={Number(b1y.toFixed(2))}
              x2={Number((b1x + Math.cos(a1) * b1Len).toFixed(2))}
              y2={Number((b1y + Math.sin(a1) * b1Len).toFixed(2))}
              stroke={color}
              strokeWidth={strokeWidth * 0.82}
              strokeLinecap="round"
            />
            <line
              x1={Number(b1x.toFixed(2))}
              y1={Number(b1y.toFixed(2))}
              x2={Number((b1x + Math.cos(a2) * b1Len).toFixed(2))}
              y2={Number((b1y + Math.sin(a2) * b1Len).toFixed(2))}
              stroke={color}
              strokeWidth={strokeWidth * 0.82}
              strokeLinecap="round"
            />
            {detailed ? (
              <>
                <line
                  x1={Number(b2x.toFixed(2))}
                  y1={Number(b2y.toFixed(2))}
                  x2={Number((b2x + Math.cos(a1) * b2Len).toFixed(2))}
                  y2={Number((b2y + Math.sin(a1) * b2Len).toFixed(2))}
                  stroke={color}
                  strokeWidth={strokeWidth * 0.7}
                  strokeLinecap="round"
                />
                <line
                  x1={Number(b2x.toFixed(2))}
                  y1={Number(b2y.toFixed(2))}
                  x2={Number((b2x + Math.cos(a2) * b2Len).toFixed(2))}
                  y2={Number((b2y + Math.sin(a2) * b2Len).toFixed(2))}
                  stroke={color}
                  strokeWidth={strokeWidth * 0.7}
                  strokeLinecap="round"
                />
              </>
            ) : null}
          </g>
        );
      })}
      {detailed ? (
        <polygon
          points={arms
            .map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return `${(cx + Math.cos(rad) * innerR).toFixed(2)},${(cy + Math.sin(rad) * innerR).toFixed(2)}`;
            })
            .join(' ')}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth * 0.75}
        />
      ) : (
        <circle cx={cx} cy={cy} r={Math.max(1, radius * 0.12)} fill={color} />
      )}
    </g>
  );
}

interface PineBranchSpec {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  steps: number;
  needleLen: number;
}

function renderPineBranch(
  branch: PineBranchSpec,
  palette: FlyerVectorPalette,
  keyPrefix: string,
  w: number,
  h: number,
  fullBleed: boolean
) {
  const { x0, y0, x1, y1, steps, needleLen } = branch;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const baseAngle = Math.atan2(dy, dx);
  const pad = fullBleed ? 0 : 4;

  const clampX = (v: number) => Math.max(pad, Math.min(w - pad, v));
  const clampY = (v: number) => Math.max(pad, Math.min(h - pad, v));

  const needles: React.ReactNode[] = [];

  for (let i = 1; i <= steps; i += 1) {
    const t = i / (steps + 1);
    const sx = x0 + dx * t;
    const sy = y0 + dy * t;
    const taper = 1 - Math.abs(t - 0.45) * 0.6;
    const len = needleLen * Math.max(0.45, taper);

    const spread = 0.62;
    const leftAngle = baseAngle + spread;
    const rightAngle = baseAngle - spread;

    const lx = clampX(sx + Math.cos(leftAngle) * len);
    const ly = clampY(sy + Math.sin(leftAngle) * len);
    const rx = clampX(sx + Math.cos(rightAngle) * len);
    const ry = clampY(sy + Math.sin(rightAngle) * len);

    const color =
      i % 3 === 0 ? palette.pineFrost : i % 2 === 0 ? palette.pineMid : palette.pineDark;
    const sw = i % 3 === 0 ? 1.15 : 1.4;

    needles.push(
      <line
        key={`${keyPrefix}-l-${i}`}
        x1={Number(clampX(sx).toFixed(2))}
        y1={Number(clampY(sy).toFixed(2))}
        x2={Number(lx.toFixed(2))}
        y2={Number(ly.toFixed(2))}
        stroke={color}
        strokeWidth={sw}
        strokeLinecap="round"
      />,
      <line
        key={`${keyPrefix}-r-${i}`}
        x1={Number(clampX(sx).toFixed(2))}
        y1={Number(clampY(sy).toFixed(2))}
        x2={Number(rx.toFixed(2))}
        y2={Number(ry.toFixed(2))}
        stroke={color}
        strokeWidth={sw}
        strokeLinecap="round"
      />
    );
  }

  return (
    <g key={keyPrefix}>
      <line
        x1={Number(clampX(x0).toFixed(2))}
        y1={Number(clampY(y0).toFixed(2))}
        x2={Number(clampX(x1).toFixed(2))}
        y2={Number(clampY(y1).toFixed(2))}
        stroke={palette.pineDark}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
      {needles}
    </g>
  );
}

interface PineTreeProps {
  cx: number;
  baseY: number;
  treeH: number;
  treeW: number;
  fill: string;
  stroke: string | null;
}

function PineTree({ cx, baseY, treeH, treeW, fill, stroke }: PineTreeProps) {
  const t1Top = baseY - treeH;
  const t1Bot = baseY - treeH * 0.56;
  const t2Bot = baseY - treeH * 0.28;
  const t3Bot = baseY;

  const w1 = treeW * 0.44;
  const w2 = treeW * 0.72;
  const w3 = treeW;

  const pathD = [
    `M ${cx.toFixed(2)} ${t1Top.toFixed(2)}`,
    `L ${(cx + w1 * 0.5).toFixed(2)} ${t1Bot.toFixed(2)}`,
    `L ${(cx + w1 * 0.22).toFixed(2)} ${t1Bot.toFixed(2)}`,
    `L ${(cx + w2 * 0.5).toFixed(2)} ${t2Bot.toFixed(2)}`,
    `L ${(cx + w2 * 0.26).toFixed(2)} ${t2Bot.toFixed(2)}`,
    `L ${(cx + w3 * 0.5).toFixed(2)} ${t3Bot.toFixed(2)}`,
    `L ${(cx - w3 * 0.5).toFixed(2)} ${t3Bot.toFixed(2)}`,
    `L ${(cx - w2 * 0.26).toFixed(2)} ${t2Bot.toFixed(2)}`,
    `L ${(cx - w2 * 0.5).toFixed(2)} ${t2Bot.toFixed(2)}`,
    `L ${(cx - w1 * 0.22).toFixed(2)} ${t1Bot.toFixed(2)}`,
    `L ${(cx - w1 * 0.5).toFixed(2)} ${t1Bot.toFixed(2)}`,
    'Z',
  ].join(' ');

  return (
    <path
      d={pathD}
      fill={fill}
      stroke={stroke ?? 'none'}
      strokeWidth={stroke ? 1.15 : 0}
      strokeLinejoin="round"
    />
  );
}

interface SingleFlyerProps {
  w: number;
  h: number;
  data: FlyerContentData;
  palette: FlyerVectorPalette;
  variant: 'portrait' | 'half-horizontal';
  fullBleed: boolean;
}

function FlyerArtwork({ w, h, data, palette, variant, fullBleed }: SingleFlyerProps) {
  const cx = w / 2;
  const isHalf = variant === 'half-horizontal';

  const storeName = data.storeName.trim().toUpperCase();
  const headlineTop = data.headlineTop.trim() || 'Winter';
  const headlineBottom = (data.headlineBottom.trim() || 'SALE').toUpperCase();
  const bannerText = (data.bannerText.trim() || 'LIMITED OFFER ONLY').toUpperCase();
  const discountText = (data.discountText.trim() || '50% OFF NOW').toUpperCase();
  const saleDates = data.saleDates.trim();
  const promoCode = data.promoCode.trim().toUpperCase();
  const contactInfo = data.contactInfo.trim();

  const detailLines = wrapTextLines(
    data.details,
    isHalf ? 60 : 44,
    isHalf ? 2 : 3
  );

  const edgePad = fullBleed ? 0 : 6;
  const edgePadTall = fullBleed ? 0 : 8;

  // Top corner pine boughs (edge-to-edge on full-bleed Pro themes, safely inset on Ink Saver)
  const pineBranches: PineBranchSpec[] = isHalf
    ? [
        // Top-left cluster
        { x0: edgePad, y0: edgePad, x1: w * 0.26, y1: h * 0.145, steps: 12, needleLen: 16 },
        { x0: edgePad, y0: edgePad + 12, x1: w * 0.17, y1: h * 0.275, steps: 9, needleLen: 15 },
        { x0: w * 0.14, y0: edgePad, x1: w * 0.32, y1: h * 0.125, steps: 8, needleLen: 13 },
        // Top-right cluster
        { x0: w - edgePad, y0: edgePad, x1: w * 0.74, y1: h * 0.145, steps: 12, needleLen: 16 },
        { x0: w - edgePad, y0: edgePad + 12, x1: w * 0.83, y1: h * 0.275, steps: 9, needleLen: 15 },
        { x0: w * 0.86, y0: edgePad, x1: w * 0.68, y1: h * 0.125, steps: 8, needleLen: 13 },
      ]
    : [
        // Top-left frosted pine canopy
        { x0: edgePadTall, y0: edgePadTall, x1: w * 0.43, y1: h * 0.13, steps: 18, needleLen: 24 },
        { x0: edgePadTall, y0: edgePadTall + 14, x1: w * 0.31, y1: h * 0.2, steps: 14, needleLen: 22 },
        { x0: edgePadTall, y0: edgePadTall + 28, x1: w * 0.17, y1: h * 0.26, steps: 11, needleLen: 19 },
        { x0: w * 0.18, y0: edgePadTall, x1: w * 0.48, y1: h * 0.085, steps: 12, needleLen: 17 },
        // Top-right frosted pine canopy
        { x0: w - edgePadTall, y0: edgePadTall, x1: w * 0.57, y1: h * 0.13, steps: 18, needleLen: 24 },
        { x0: w - edgePadTall, y0: edgePadTall + 14, x1: w * 0.69, y1: h * 0.2, steps: 14, needleLen: 22 },
        { x0: w - edgePadTall, y0: edgePadTall + 28, x1: w * 0.83, y1: h * 0.26, steps: 11, needleLen: 19 },
        { x0: w * 0.82, y0: edgePadTall, x1: w * 0.52, y1: h * 0.085, steps: 12, needleLen: 17 },
      ];

  // Scattered geometric snowflakes positioned in open flank space
  const snowflakes = isHalf
    ? [
        { cx: w * 0.09, cy: h * 0.48, r: 15, detailed: true, primary: true },
        { cx: w * 0.16, cy: h * 0.65, r: 10, detailed: false, primary: false },
        { cx: w * 0.91, cy: h * 0.46, r: 16, detailed: true, primary: true },
        { cx: w * 0.84, cy: h * 0.64, r: 9.5, detailed: false, primary: false },
        { cx: w * 0.26, cy: h * 0.23, r: 8, detailed: false, primary: false },
        { cx: w * 0.74, cy: h * 0.23, r: 8, detailed: false, primary: false },
      ]
    : [
        { cx: w * 0.095, cy: h * 0.535, r: 24, detailed: true, primary: true },
        { cx: w * 0.155, cy: h * 0.68, r: 16, detailed: true, primary: false },
        { cx: w * 0.905, cy: h * 0.495, r: 25, detailed: true, primary: true },
        { cx: w * 0.86, cy: h * 0.665, r: 14, detailed: false, primary: false },
        { cx: w * 0.22, cy: h * 0.235, r: 12, detailed: false, primary: false },
        { cx: w * 0.77, cy: h * 0.245, r: 13, detailed: false, primary: false },
        { cx: w * 0.63, cy: h * 0.17, r: 9.5, detailed: false, primary: false },
        { cx: w * 0.36, cy: h * 0.175, r: 9, detailed: false, primary: false },
      ];

  // Crisp flat snow dots (upper snowfall + bottom snowdrift sparkle)
  const snowDots = isHalf
    ? [
        [0.24, 0.16, 2.2, true],
        [0.36, 0.11, 1.8, false],
        [0.64, 0.11, 1.8, false],
        [0.76, 0.16, 2.4, true],
        [0.07, 0.36, 1.9, true],
        [0.93, 0.34, 2.0, true],
        [0.13, 0.77, 1.8, false],
        [0.87, 0.76, 1.8, false],
        [0.22, 0.86, 2.2, true],
        [0.33, 0.9, 1.7, false],
        [0.67, 0.9, 1.7, false],
        [0.78, 0.86, 2.2, true],
        [0.47, 0.93, 1.8, true],
        [0.54, 0.92, 1.5, false],
      ]
    : [
        [0.28, 0.145, 3.2, true],
        [0.42, 0.125, 2.6, false],
        [0.58, 0.13, 2.8, false],
        [0.72, 0.15, 3.4, true],
        [0.18, 0.28, 2.2, true],
        [0.82, 0.29, 2.4, true],
        [0.11, 0.41, 2.0, false],
        [0.89, 0.39, 2.1, false],
        [0.09, 0.63, 2.4, true],
        [0.91, 0.61, 2.3, true],
        [0.14, 0.76, 2.0, false],
        [0.86, 0.75, 2.0, false],
        [0.26, 0.89, 2.6, true],
        [0.34, 0.92, 2.1, false],
        [0.43, 0.91, 2.4, true],
        [0.51, 0.93, 2.0, false],
        [0.61, 0.91, 2.5, true],
        [0.7, 0.92, 2.0, false],
        [0.78, 0.89, 2.6, true],
      ];

  // Dynamic typography sizing
  const maxHeroWidth = w * 0.82;
  const topFontSize = fitFontSize(
    headlineTop,
    isHalf ? 54 : 90,
    maxHeroWidth,
    0.53,
    1.5,
    isHalf ? 24 : 36
  );
  const bottomFontSize = fitFontSize(
    headlineBottom,
    isHalf ? 58 : 96,
    maxHeroWidth,
    0.66,
    isHalf ? 4 : 6,
    isHalf ? 26 : 38
  );

  const bannerMaxW = w * 0.78;
  const bannerFontSize = fitFontSize(
    bannerText,
    isHalf ? 12.5 : 18.5,
    bannerMaxW - 28,
    0.66,
    isHalf ? 2.4 : 3.2,
    8.5
  );
  const bannerW = Math.min(
    bannerMaxW,
    Math.max(
      w * 0.56,
      bannerText.length * bannerFontSize * 0.68 +
        Math.max(0, bannerText.length - 1) * (isHalf ? 2.4 : 3.2) +
        (isHalf ? 36 : 48)
    )
  );
  const bannerH = isHalf ? 25 : 34;

  const discountFontSize = fitFontSize(
    discountText,
    isHalf ? 22 : 34,
    w * 0.8,
    0.64,
    isHalf ? 1.5 : 2.2,
    13
  );

  // Vertical layout coordinates
  const hasMetaRow = Boolean(saleDates || promoCode);
  const storeY = isHalf ? h * 0.145 : h * 0.215;
  const heroTopY = isHalf
    ? storeName
      ? h * 0.315
      : h * 0.295
    : storeName
      ? h * 0.355
      : h * 0.34;
  const heroBottomY = heroTopY + (isHalf ? bottomFontSize * 0.88 : bottomFontSize * 0.92);
  const bannerY = heroBottomY + (isHalf ? 14 : 24);
  const discountY = bannerY + bannerH + (isHalf ? 26 : 44);
  const metaY = discountY + (isHalf ? 20 : 32);
  const detailsStartY = hasMetaRow
    ? metaY + (isHalf ? 20 : 34)
    : discountY + (isHalf ? 24 : 42);
  const detailLineStep = isHalf ? 13 : 16.5;
  const contactY = isHalf ? h * 0.895 : h * 0.865;

  // Snowdrift horizon & trees along the bottom edge
  const snowBaseY = h;
  const snowCrestY = isHalf ? h - 18 : h - 28;
  const snowPath = `M 0 ${(snowCrestY + 6).toFixed(2)} Q ${(w * 0.25).toFixed(2)} ${(snowCrestY - 5).toFixed(2)} ${(w * 0.5).toFixed(2)} ${(snowCrestY + 4).toFixed(2)} Q ${(w * 0.78).toFixed(2)} ${(snowCrestY + 12).toFixed(2)} ${w.toFixed(2)} ${(snowCrestY + 2).toFixed(2)} L ${w.toFixed(2)} ${snowBaseY.toFixed(2)} L 0 ${snowBaseY.toFixed(2)} Z`;

  return (
    <g>
      {/* Flat card base fill */}
      <rect x={0} y={0} width={w} height={h} fill={palette.cardFill} />

      {/* Layered flat winter atmosphere bands (Pro themes only, zero gradients/filters) */}
      {palette.upperSkyFill ? (
        <path
          d={`M 0 0 L ${w.toFixed(2)} 0 L ${w.toFixed(2)} ${(h * 0.26).toFixed(2)} Q ${(w * 0.5).toFixed(2)} ${(h * 0.34).toFixed(2)} 0 ${(h * 0.26).toFixed(2)} Z`}
          fill={palette.upperSkyFill}
        />
      ) : null}
      {palette.midSkyBandFill ? (
        <path
          d={`M 0 ${(h * 0.26).toFixed(2)} Q ${(w * 0.5).toFixed(2)} ${(h * 0.34).toFixed(2)} ${w.toFixed(2)} ${(h * 0.26).toFixed(2)} L ${w.toFixed(2)} ${(h * 0.46).toFixed(2)} Q ${(w * 0.5).toFixed(2)} ${(h * 0.52).toFixed(2)} 0 ${(h * 0.46).toFixed(2)} Z`}
          fill={palette.midSkyBandFill}
        />
      ) : null}

      {/* Top frosted evergreen pine boughs */}
      <g>
        {pineBranches.map((branch, idx) =>
          renderPineBranch(branch, palette, `pine-${idx}`, w, h, fullBleed)
        )}
      </g>

      {/* Geometric 6-point snowflakes */}
      <g>
        {snowflakes.map((sf, idx) => (
          <Snowflake
            key={`sf-${idx}`}
            cx={sf.cx}
            cy={sf.cy}
            radius={sf.r}
            color={sf.primary ? palette.snowflakeStroke : palette.snowflakeSecondary}
            strokeWidth={sf.detailed ? (isHalf ? 1.0 : 1.25) : 0.9}
            detailed={sf.detailed}
          />
        ))}
      </g>

      {/* Falling snow dots */}
      <g>
        {snowDots.map(([fx, fy, r, isPrimary], idx) => (
          <circle
            key={`dot-${idx}`}
            cx={Number((w * (fx as number)).toFixed(2))}
            cy={Number((h * (fy as number)).toFixed(2))}
            r={r as number}
            fill={isPrimary ? palette.snowDotPrimary : palette.snowDotSoft}
          />
        ))}
      </g>

      {/* Bottom snowy pine tree silhouettes + curved snowdrift */}
      <g>
        {isHalf ? (
          <>
            <PineTree
              cx={w * 0.08}
              baseY={h - 6}
              treeH={58}
              treeW={38}
              fill={palette.treeFrontFill}
              stroke={palette.treeFrontStroke}
            />
            <PineTree
              cx={w * 0.145}
              baseY={h - 4}
              treeH={38}
              treeW={26}
              fill={palette.treeBackFill}
              stroke={palette.treeFrontStroke}
            />
            <PineTree
              cx={w * 0.92}
              baseY={h - 6}
              treeH={54}
              treeW={36}
              fill={palette.treeFrontFill}
              stroke={palette.treeFrontStroke}
            />
            <PineTree
              cx={w * 0.855}
              baseY={h - 4}
              treeH={34}
              treeW={24}
              fill={palette.treeBackFill}
              stroke={palette.treeFrontStroke}
            />
          </>
        ) : (
          <>
            <PineTree
              cx={w * 0.17}
              baseY={h - 10}
              treeH={84}
              treeW={56}
              fill={palette.treeFrontFill}
              stroke={palette.treeFrontStroke}
            />
            <PineTree
              cx={w * 0.085}
              baseY={h - 8}
              treeH={58}
              treeW={40}
              fill={palette.treeBackFill}
              stroke={palette.treeFrontStroke}
            />
            <PineTree
              cx={w * 0.275}
              baseY={h - 8}
              treeH={46}
              treeW={32}
              fill={palette.treeFrontFill}
              stroke={palette.treeFrontStroke}
            />
            <PineTree
              cx={w * 0.865}
              baseY={h - 10}
              treeH={72}
              treeW={48}
              fill={palette.treeFrontFill}
              stroke={palette.treeFrontStroke}
            />
            <PineTree
              cx={w * 0.775}
              baseY={h - 8}
              treeH={44}
              treeW={30}
              fill={palette.treeBackFill}
              stroke={palette.treeFrontStroke}
            />
          </>
        )}
        <path
          d={snowPath}
          fill={palette.snowbankFill}
          stroke={palette.snowbankStroke ?? 'none'}
          strokeWidth={palette.snowbankStroke ? 0.8 : 0}
        />
      </g>

      {/* Optional Store Name kicker */}
      {storeName ? (
        <text
          x={cx}
          y={storeY}
          fill={palette.storeNameFill}
          fontFamily={SANS_FONT}
          fontSize={fitFontSize(storeName, isHalf ? 9.5 : 12.5, w * 0.62, 0.68, 2.8, 7.5)}
          fontWeight={700}
          letterSpacing={isHalf ? 2.4 : 3.2}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {storeName}
        </text>
      ) : null}

      {/* Stacked Hero Display Headline ("Winter" over "SALE") */}
      <OutlinedText
        x={cx}
        y={heroTopY}
        text={headlineTop}
        fontFamily={SERIF_FONT}
        fontSize={topFontSize}
        fontWeight={700}
        fontStyle="italic"
        letterSpacing={1}
        fill={palette.headlineTopFill}
        outline={palette.headlineOutline}
        outlineWidth={isHalf ? 4.5 : 7}
      />

      <OutlinedText
        x={cx}
        y={heroBottomY}
        text={headlineBottom}
        fontFamily={SANS_FONT}
        fontSize={bottomFontSize}
        fontWeight={700}
        letterSpacing={isHalf ? 3.5 : 5.5}
        fill={palette.headlineBottomFill}
        outline={palette.headlineOutline}
        outlineWidth={isHalf ? 5 : 8}
      />

      {/* Horizontal Offer Banner Bar ("LIMITED OFFER ONLY") */}
      <rect
        x={cx - bannerW / 2}
        y={bannerY}
        width={bannerW}
        height={bannerH}
        fill={palette.bannerFill}
      />
      <text
        x={cx}
        y={bannerY + bannerH * 0.68}
        fill={palette.bannerTextFill}
        fontFamily={SANS_FONT}
        fontSize={bannerFontSize}
        fontWeight={400}
        letterSpacing={isHalf ? 2.4 : 3.2}
        textAnchor="middle"
        dominantBaseline="alphabetic"
      >
        {bannerText}
      </text>

      {/* Discount Highlight ("50% OFF NOW") */}
      <OutlinedText
        x={cx}
        y={discountY}
        text={discountText}
        fontFamily={SANS_FONT}
        fontSize={discountFontSize}
        fontWeight={700}
        letterSpacing={isHalf ? 1.4 : 2}
        fill={palette.discountFill}
        outline={palette.discountOutline}
        outlineWidth={isHalf ? 2.4 : 3.4}
      />

      {/* Optional Sale Dates & Promo Code Row */}
      {hasMetaRow ? (
        <g>
          <line
            x1={cx - w * 0.22}
            y1={metaY - (isHalf ? 13 : 17)}
            x2={cx + w * 0.22}
            y2={metaY - (isHalf ? 13 : 17)}
            stroke={palette.promoRuleStroke}
            strokeWidth={0.75}
          />
          {saleDates && promoCode ? (
            <text
              x={cx}
              y={metaY}
              fill={palette.metaTextFill}
              fontFamily={SANS_FONT}
              fontSize={fitFontSize(
                `${saleDates}  •  CODE: ${promoCode}`,
                isHalf ? 10 : 12.5,
                w * 0.78,
                0.62,
                0.6,
                7.5
              )}
              fontWeight={700}
              letterSpacing={0.6}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {`${saleDates}   ·   CODE: ${promoCode}`}
            </text>
          ) : promoCode ? (
            <text
              x={cx}
              y={metaY}
              fill={palette.promoCodeFill}
              fontFamily={MONO_FONT}
              fontSize={isHalf ? 10.5 : 13}
              fontWeight={700}
              letterSpacing={1.2}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {`USE CODE: ${promoCode}`}
            </text>
          ) : (
            <text
              x={cx}
              y={metaY}
              fill={palette.metaTextFill}
              fontFamily={SANS_FONT}
              fontSize={isHalf ? 10 : 12.5}
              fontWeight={700}
              letterSpacing={0.8}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {saleDates}
            </text>
          )}
        </g>
      ) : null}

      {/* Auto-wrapped Promotional Details */}
      {detailLines.length > 0 ? (
        <g>
          {detailLines.map((line, idx) => (
            <text
              key={`detail-${idx}`}
              x={cx}
              y={detailsStartY + idx * detailLineStep}
              fill={palette.bodyTextFill}
              fontFamily={SANS_FONT}
              fontSize={isHalf ? 9.5 : 11.5}
              fontWeight={400}
              letterSpacing={0.35}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {line}
            </text>
          ))}
        </g>
      ) : null}

      {/* Optional Contact / Location Line */}
      {contactInfo ? (
        <text
          x={cx}
          y={contactY}
          fill={palette.contactTextFill}
          fontFamily={SANS_FONT}
          fontSize={fitFontSize(contactInfo, isHalf ? 8.5 : 10.5, w * 0.66, 0.56, 0.4, 7)}
          fontWeight={700}
          letterSpacing={0.4}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {contactInfo}
        </text>
      ) : null}

      {/* Crisp frame on Ink Saver only; Pro themes remain clean borderless full-bleed */}
      {!fullBleed ? (
        <>
          {palette.innerAccentStroke ? (
            <rect
              x={6}
              y={6}
              width={w - 12}
              height={h - 12}
              fill="none"
              stroke={palette.innerAccentStroke}
              strokeWidth={0.6}
            />
          ) : null}
          <rect
            x={0.5}
            y={0.5}
            width={w - 1}
            height={h - 1}
            fill="none"
            stroke={palette.outerFrameStroke}
            strokeWidth={palette.outerFrameWidth}
          />
        </>
      ) : null}
    </g>
  );
}

export function WinterSaleCanvas({
  data,
  layoutMode,
  showCutLines,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: WinterSaleCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const isFullBleed = activeTheme.isPro;
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const watermarkReserve = showFreeWatermark ? 14 : 0;
  const areaH = innerH - watermarkReserve;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const ariaHeadline = `${data.headlineTop.trim() || 'Winter'} ${data.headlineBottom.trim() || 'SALE'}`;

  // Inset layout coordinates (Ink Saver)
  const twoUpGap = 16;
  const twoUpCardH = (areaH - twoUpGap) / 2;
  const twoUpCutY = innerY + twoUpCardH + twoUpGap / 2;

  const fourUpGap = 14;
  const fourUpCellW = (innerW - fourUpGap) / 2;
  const fourUpCellH = (areaH - fourUpGap) / 2;
  const fourUpScale = 0.5;
  const fourUpLogicalW = fourUpCellW / fourUpScale;
  const fourUpLogicalH = fourUpCellH / fourUpScale;
  const fourUpCutX = innerX + fourUpCellW + fourUpGap / 2;
  const fourUpCutY = innerY + fourUpCellH + fourUpGap / 2;

  // Full-bleed layout coordinates (Pro themes fill entire sheet edge-to-edge)
  const bleedHalfH = heightPt / 2;
  const bleedQuarterW = widthPt / 2;
  const bleedQuarterH = heightPt / 2;

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${ariaHeadline} - ${layoutMode} flyer sheet`}
      >
        {/* Full-sheet background fill (edge-to-edge color on Pro themes, clean white on Ink Saver) */}
        <rect
          x={0}
          y={0}
          width={widthPt}
          height={heightPt}
          fill={isFullBleed ? palette.cardFill : '#FFFFFF'}
        />

        {layoutMode === '1-up' ? (
          isFullBleed ? (
            <FlyerArtwork
              w={widthPt}
              h={heightPt}
              data={data}
              palette={palette}
              variant="portrait"
              fullBleed={true}
            />
          ) : (
            <g transform={`translate(${innerX}, ${innerY})`}>
              <FlyerArtwork
                w={innerW}
                h={areaH}
                data={data}
                palette={palette}
                variant="portrait"
                fullBleed={false}
              />
            </g>
          )
        ) : null}

        {layoutMode === '2-up' ? (
          isFullBleed ? (
            <g>
              {[0, 1].map((row) => (
                <g
                  key={`two-up-bleed-${row}`}
                  transform={`translate(0, ${row * bleedHalfH})`}
                >
                  <FlyerArtwork
                    w={widthPt}
                    h={bleedHalfH}
                    data={data}
                    palette={palette}
                    variant="half-horizontal"
                    fullBleed={true}
                  />
                </g>
              ))}

              {showCutLines ? (
                <g>
                  <line
                    x1={0}
                    y1={bleedHalfH}
                    x2={widthPt}
                    y2={bleedHalfH}
                    stroke={palette.cutLineStroke}
                    strokeWidth={0.85}
                    strokeDasharray="6 4"
                  />
                  <text
                    x={widthPt - 18}
                    y={bleedHalfH - 4}
                    fill={palette.cutLineStroke}
                    fontFamily={SANS_FONT}
                    fontSize={6.5}
                    fontWeight={700}
                    textAnchor="end"
                    dominantBaseline="alphabetic"
                  >
                    CUT HERE
                  </text>
                </g>
              ) : null}
            </g>
          ) : (
            <g>
              {[0, 1].map((row) => (
                <g
                  key={`two-up-${row}`}
                  transform={`translate(${innerX}, ${innerY + row * (twoUpCardH + twoUpGap)})`}
                >
                  <FlyerArtwork
                    w={innerW}
                    h={twoUpCardH}
                    data={data}
                    palette={palette}
                    variant="half-horizontal"
                    fullBleed={false}
                  />
                </g>
              ))}

              {showCutLines ? (
                <g>
                  <line
                    x1={innerX - 10}
                    y1={twoUpCutY}
                    x2={innerX + innerW + 10}
                    y2={twoUpCutY}
                    stroke={palette.cutLineStroke}
                    strokeWidth={0.75}
                    strokeDasharray="5 4"
                  />
                  <text
                    x={innerX + innerW + 10}
                    y={twoUpCutY - 3}
                    fill={palette.cutLineStroke}
                    fontFamily={SANS_FONT}
                    fontSize={6.5}
                    textAnchor="end"
                    dominantBaseline="alphabetic"
                  >
                    CUT HERE
                  </text>
                </g>
              ) : null}
            </g>
          )
        ) : null}

        {layoutMode === '4-up' ? (
          isFullBleed ? (
            <g>
              {[0, 1].map((row) =>
                [0, 1].map((col) => (
                  <g
                    key={`four-up-bleed-${row}-${col}`}
                    transform={`translate(${col * bleedQuarterW}, ${row * bleedQuarterH}) scale(${fourUpScale})`}
                  >
                    <FlyerArtwork
                      w={widthPt}
                      h={heightPt}
                      data={data}
                      palette={palette}
                      variant="portrait"
                      fullBleed={true}
                    />
                  </g>
                ))
              )}

              {showCutLines ? (
                <g>
                  <line
                    x1={bleedQuarterW}
                    y1={0}
                    x2={bleedQuarterW}
                    y2={heightPt}
                    stroke={palette.cutLineStroke}
                    strokeWidth={0.85}
                    strokeDasharray="6 4"
                  />
                  <line
                    x1={0}
                    y1={bleedQuarterH}
                    x2={widthPt}
                    y2={bleedQuarterH}
                    stroke={palette.cutLineStroke}
                    strokeWidth={0.85}
                    strokeDasharray="6 4"
                  />
                </g>
              ) : null}
            </g>
          ) : (
            <g>
              {[0, 1].map((row) =>
                [0, 1].map((col) => {
                  const tx = innerX + col * (fourUpCellW + fourUpGap);
                  const ty = innerY + row * (fourUpCellH + fourUpGap);
                  return (
                    <g
                      key={`four-up-${row}-${col}`}
                      transform={`translate(${tx}, ${ty}) scale(${fourUpScale})`}
                    >
                      <FlyerArtwork
                        w={fourUpLogicalW}
                        h={fourUpLogicalH}
                        data={data}
                        palette={palette}
                        variant="portrait"
                        fullBleed={false}
                      />
                    </g>
                  );
                })
              )}

              {showCutLines ? (
                <g>
                  <line
                    x1={fourUpCutX}
                    y1={innerY - 10}
                    x2={fourUpCutX}
                    y2={innerY + areaH + 10}
                    stroke={palette.cutLineStroke}
                    strokeWidth={0.75}
                    strokeDasharray="5 4"
                  />
                  <line
                    x1={innerX - 10}
                    y1={fourUpCutY}
                    x2={innerX + innerW + 10}
                    y2={fourUpCutY}
                    stroke={palette.cutLineStroke}
                    strokeWidth={0.75}
                    strokeDasharray="5 4"
                  />
                </g>
              ) : null}
            </g>
          )
        ) : null}

        {/* Conditional Free-Tier Centered Footer Credit (NEVER rendered on Pro themes or Pro tier) */}
        {showFreeWatermark ? (
          <text
            x={widthPt / 2}
            y={innerY + innerH - 2}
            fill="#94A3B8"
            fontFamily={SANS_FONT}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
