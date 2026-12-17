// 描画領域の幅・高さ（px）。
const sceneWidth = 1980;
const sceneHeight = 600;

// 背景と背景の光、カップの内側・輪郭、ミルクティー・波の奥、黒糖の帯・粒の色。
const backgroundColor = "#F4B66B";
const haloColor = "#FAD796";
const glassColor = "#FFF1CC";
const inkColor = "#582A29";
const teaColor = "#E8945E";
const backTeaColor = "#F7BB83";
const syrupColor = "#AB6251";
const pearlColor = "#51252A";

// 文字面・縁取り・影の色、文字サイズと縁取り幅（px）、書体。
const titleColor = "#FFF1CC";
const titleOutlineColor = "#582A29";
const titleShadowColor = "#B6664E";
const titleSize = 238;
const titleStroke = 13;
const titleFont = '"Arial Rounded MT Bold", "Hiragino Maru Gothic ProN", "Nunito", sans-serif';

// カップの幅・高さ・上端位置（px）。
const glassWidth = 1220;
const glassHeight = 425;
const glassTop = 126;

// ストローの幅・高さ・左端位置（px）と傾き（度、正は時計回り）。
const strawWidth = 51;
const strawHeight = 145;
const strawX = 1366;
const strawAngle = 22;

// 注ぎ始めの時刻、注ぎ終わるまでの時間、前後の波の周期（ms）。
const teaDelayMs = 155;
const teaPourMs = 1420;
const frontWaveMs = 3670;
const backWaveMs = 4290;

// 各粒のカップ内最終中心座標と直径（px）、浮上の開始時刻（ms）。
const pearls = [
  { x: 108, y: 324, diameter: 63, delayMs: 390 },
  { x: 213, y: 366, diameter: 68, delayMs: 465 },
  { x: 314, y: 345, diameter: 44, delayMs: 510 },
  { x: 395, y: 373, diameter: 56, delayMs: 560 },
  { x: 489, y: 354, diameter: 43, delayMs: 620 },
  { x: 589, y: 376, diameter: 55, delayMs: 675 },
  { x: 704, y: 353, diameter: 52, delayMs: 765 },
  { x: 823, y: 374, diameter: 70, delayMs: 820 },
  { x: 945, y: 339, diameter: 54, delayMs: 900 },
  { x: 1072, y: 354, diameter: 70, delayMs: 980 },
  { x: 1137, y: 296, diameter: 45, delayMs: 1045 },
];

// 粒の浮上と穏やかな揺れの周期（ms）。揺れの高さと横幅（px）。
const pearlEnterMs = 730;
const pearlDriftMs = 3430;
const pearlDriftY = 12;
const pearlDriftX = 16;

// 文字が弾んで登場する開始時刻・所要時間（ms）。
const titleDelayMs = 460;
const titleEnterMs = 920;
