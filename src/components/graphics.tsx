import type { CSSProperties, ReactNode } from "react";

/** Оригинальный знак ULKA: эллипс (-14°) и белая буква U. Левая «ножка» U — подмигивает. */
export function Sign({
  className,
  fill = "currentColor",
  u = "#fff",
  title,
}: {
  className?: string;
  fill?: string;
  u?: string;
  title?: string;
}) {
  return (
    <svg viewBox="0 0 92 62" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <ellipse cx="46" cy="31" rx="44" ry="27" transform="rotate(-14 46 31)" fill={fill} />
      <path className="wink" d="M33 17v15" fill="none" stroke={u} strokeWidth="10" strokeLinecap="round" />
      <path d="M33 32a13 13 0 0 0 26 0V17" fill="none" stroke={u} strokeWidth="10" strokeLinecap="round" />
    </svg>
  );
}

/** Четырёхконечная звезда ✦ — знак бегущей строки. */
export function Star({ className, fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z" fill={fill} />
    </svg>
  );
}

/** Рукописная лаймовая обводка вокруг слова (только лайм, только обводка). */
export function Scribble({ children, now = false }: { children: ReactNode; now?: boolean }) {
  return (
    <span className={`scrib${now ? " now" : ""}`}>
      <svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength={1} d="M30 12C70 2 150 2 186 16c14 7 10 28-20 36-44 11-124 8-152-6C-2 36 8 12 52 8c40-3 92 2 120 12" />
      </svg>
      {children}
    </span>
  );
}

const G: Record<string, ReactNode> = {
  // самостоятельность — выход за рамку
  auto: (
    <>
      <rect x="7" y="8" width="15" height="32" rx="4" />
      <path d="M22 24h19M34 17l7 7-7 7" />
    </>
  ),
  // решение проблем — цель и верное действие
  solve: (
    <>
      <circle cx="24" cy="24" r="16" />
      <path d="m17 24 5 5 9-10" />
    </>
  ),
  // гибкость — смена направления
  flex: (
    <>
      <path d="M7 19c6-9 19-9 26 0" />
      <path d="m26 12 7 8-9 3" />
      <path d="M41 29c-6 9-19 9-26 0" />
      <path d="m22 36-7-8 9-3" />
    </>
  ),
  // саморегуляция — часы
  reg: (
    <>
      <circle cx="24" cy="26" r="15" />
      <path d="M24 17v9l7 4M19 6h10" />
    </>
  ),
  // коммуникация — два сообщения
  comm: (
    <>
      <path d="M5 9h24a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4H18l-7 6v-6H5a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4z" />
      <path d="M22 33h17a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H33l-6 5v-5" />
    </>
  ),
  // сотрудничество — пересечение
  team: (
    <>
      <circle cx="18" cy="24" r="12" />
      <circle cx="30" cy="24" r="12" />
    </>
  ),
  // вера в свои силы — фирменная звезда
  self: <path d="M24 6c1.7 10.8 5.5 14.6 16.3 16.3C29.5 24 25.7 27.8 24 38.6 22.3 27.8 18.5 24 7.7 22.3 18.5 20.6 22.3 16.8 24 6z" />,
};

export function SkillGlyph({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} width="48" height="48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {G[id] ?? G.self}
    </svg>
  );
}

/* ---------- Иллюстрации к статьям (единый язык: фигуры, траектории, орбиты) ---------- */
export type Tone = "blue" | "pink" | "ink" | "white";
const TONES: Record<Tone, { bg: string; fg: string; ac: string }> = {
  blue: { bg: "#3B64FF", fg: "#FFFFFF", ac: "#FF2E93" },
  pink: { bg: "#FFFFFF", fg: "#171331", ac: "#FF2E93" },
  ink: { bg: "#171331", fg: "#FFFFFF", ac: "#FF2E93" },
  white: { bg: "#FFFFFF", fg: "#171331", ac: "#3B64FF" },
};
export type ArtKind =
  | "orbit" | "path" | "fork" | "stairs" | "bridge" | "duo"
  | "gamepad" | "constellation" | "spark" | "wave" | "clock" | "compare";

export function ArticleArt({ kind, tone, className }: { kind: ArtKind; tone: Tone; className?: string }) {
  const { bg, fg, ac } = TONES[tone];
  const st = { stroke: fg, strokeWidth: 4, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  const star = (x: number, y: number, s: number, f = ac) => (
    <path transform={`translate(${x - 12 * s} ${y - 12 * s}) scale(${s})`} d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z" fill={f} />
  );
  let body: ReactNode = null;
  switch (kind) {
    case "orbit":
      body = (
        <>
          <ellipse cx="200" cy="150" rx="160" ry="62" transform="rotate(-20 200 150)" {...st} />
          <ellipse cx="200" cy="150" rx="105" ry="40" transform="rotate(28 200 150)" {...st} />
          <circle cx="200" cy="150" r="36" fill={ac} />
          <circle cx="338" cy="104" r="13" fill={fg} />
          <circle cx="82" cy="204" r="10" fill={fg} />
        </>
      );
      break;
    case "path":
      body = (
        <>
          <path d="M34 250C130 252 110 150 200 168S300 250 340 96" {...st} />
          <circle cx="34" cy="250" r="14" fill={fg} />
          {star(342, 70, 2.1)}
        </>
      );
      break;
    case "fork":
      body = (
        <>
          <path d="M50 150h110M160 150c60 0 60-80 150-80M160 150h150M160 150c60 0 60 80 150 80" {...st} />
          <circle cx="50" cy="150" r="14" fill={fg} />
          <circle cx="316" cy="70" r="12" fill={fg} />
          {star(330, 150, 1.3)}
          <circle cx="316" cy="230" r="12" fill={fg} />
        </>
      );
      break;
    case "stairs":
      body = (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={50 + i * 58} y={230 - i * 34} width="58" height={20 + i * 34 + 30} fill={i === 4 ? ac : "none"} stroke={fg} strokeWidth="4" />
          ))}
          <circle cx="282" cy="62" r="16" fill={fg} />
          <path d="M282 80v22" {...st} />
        </>
      );
      break;
    case "bridge":
      body = (
        <>
          <rect x="20" y="170" width="90" height="110" fill={fg} />
          <rect x="290" y="170" width="90" height="110" fill={fg} />
          <path d="M110 170Q140 110 168 120M232 120Q262 110 290 170" {...st} />
          <circle cx="200" cy="96" r="14" fill={ac} />
          {star(200, 40, 1)}
        </>
      );
      break;
    case "duo":
      body = (
        <>
          <circle cx="156" cy="150" r="82" {...st} />
          <circle cx="244" cy="150" r="82" fill={ac} fillOpacity="0.9" stroke={fg} strokeWidth="4" />
          <circle cx="200" cy="150" r="8" fill={fg} />
        </>
      );
      break;
    case "gamepad":
      body = (
        <>
          <rect x="60" y="90" width="280" height="130" rx="60" {...st} />
          <path d="M118 136v40M98 156h40" {...st} />
          <circle cx="262" cy="140" r="12" fill={ac} />
          <circle cx="294" cy="168" r="12" fill={fg} />
          {star(200, 56, 1.1)}
        </>
      );
      break;
    case "constellation":
      body = (
        <>
          <path d="M50 230 124 120l86 62 80-100 62 70" {...st} />
          {[[50, 230], [124, 120], [210, 182], [290, 82]].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="10" fill={fg} />
          ))}
          {star(352, 152, 1.6)}
        </>
      );
      break;
    case "spark":
      body = (
        <>
          {[0, 45, 90, 135].map((a) => (
            <path key={a} d="M200 40v220" transform={`rotate(${a} 200 150)`} {...st} />
          ))}
          <circle cx="200" cy="150" r="46" fill={bg} stroke={fg} strokeWidth="4" />
          {star(200, 150, 1.6)}
        </>
      );
      break;
    case "wave":
      body = (
        <>
          <path d="M20 120c45-50 90-50 135 0s90 50 135 0 70-30 90-10" {...st} />
          <path d="M20 170c45-50 90-50 135 0s90 50 135 0 70-30 90-10" {...st} />
          <path d="M20 220c45-50 90-50 135 0s90 50 135 0 70-30 90-10" stroke={ac} strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="320" cy="64" r="22" fill={ac} />
        </>
      );
      break;
    case "clock":
      body = (
        <>
          <circle cx="200" cy="150" r="104" {...st} />
          <path d="M200 150V84M200 150l50 28" {...st} />
          <circle cx="200" cy="150" r="10" fill={ac} />
          {[0, 90, 180, 270].map((a) => (
            <path key={a} d="M200 52v14" transform={`rotate(${a} 200 150)`} {...st} />
          ))}
          {star(332, 58, 1.1)}
        </>
      );
      break;
    case "compare":
      body = (
        <>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x="60" y={64 + i * 50} width={[240, 150, 200, 110][i]} height="28" rx="6" fill={i === 1 ? ac : "none"} stroke={fg} strokeWidth="4" />
          ))}
          <circle cx="330" cy="114" r="12" fill={fg} />
        </>
      );
      break;
  }
  return (
    <svg viewBox="0 0 400 300" className={className} role="presentation" aria-hidden="true" preserveAspectRatio="xMidYMid slice" style={{ display: "block", width: "100%", height: "100%" } as CSSProperties}>
      <rect width="400" height="300" fill={bg} />
      {body}
    </svg>
  );
}

/* ---------- Мини-интерфейсы для шагов «Как работает первая миссия» ---------- */
export function StepArt({ n }: { n: 1 | 2 | 3 | 4 }) {
  const ink = "#171331", pink = "#FF2E93", blue = "#3B64FF";
  return (
    <svg viewBox="0 0 240 150" className="img-fit" aria-hidden="true">
      <rect x="2" y="2" width="236" height="146" rx="16" fill="#fff" stroke={ink} strokeWidth="3" />
      {n === 1 && (
        <>
          <rect x="22" y="26" width="86" height="34" rx="10" fill={ink} />
          <path d="m36 43 6 6 10-12" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="120" y="26" width="98" height="34" rx="10" fill="none" stroke={ink} strokeWidth="3" />
          <rect x="22" y="72" width="104" height="34" rx="10" fill={pink} stroke={ink} strokeWidth="3" />
          <rect x="136" y="72" width="82" height="34" rx="10" fill="none" stroke={ink} strokeWidth="3" />
          <rect x="22" y="118" width="196" height="10" rx="5" fill="none" stroke={ink} strokeWidth="3" />
          <rect x="22" y="118" width="98" height="10" rx="5" fill={blue} />
        </>
      )}
      {n === 2 && (
        <>
          <rect x="62" y="24" width="116" height="102" rx="14" fill={blue} />
          <circle cx="120" cy="66" r="24" fill="#fff" />
          <path d="m112 54 20 12-20 12z" fill={ink} />
          <rect x="82" y="102" width="76" height="12" rx="6" fill={pink} stroke={ink} strokeWidth="3" />
        </>
      )}
      {n === 3 && (
        <>
          <path d="M14 112h212" stroke={ink} strokeWidth="3" strokeLinecap="round" />
          <rect x="30" y="92" width="52" height="20" fill={blue} />
          <rect x="104" y="72" width="52" height="40" fill={blue} />
          <circle cx="56" cy="76" r="12" fill={pink} stroke={ink} strokeWidth="3" />
          <path d="M82 70c14-22 20-22 34-6" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="1 8" />
          <path transform="translate(168 30) scale(2)" d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z" fill={pink} />
        </>
      )}
      {n === 4 && (
        <>
          <polygon points="120,26 168,52 160,104 120,122 78,98 72,50" fill={blue} fillOpacity="0.28" stroke={blue} strokeWidth="4" strokeLinejoin="round" />
          <polygon points="120,58 146,70 142,92 120,100 100,86 98,66" fill={pink} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="120" cy="26" r="6" fill={ink} />
          <circle cx="168" cy="52" r="6" fill={ink} />
        </>
      )}
    </svg>
  );
}

/* ---------- Карта сил (радар по 7 метанавыкам) ---------- */
export function Radar({
  values,
  compare,
  className,
}: {
  values: number[];
  compare?: number[];
  className?: string;
}) {
  const n = values.length;
  const cx = 150, cy = 150, R = 108;
  const pt = (i: number, v: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v] as const;
  };
  const poly = (vals: number[]) => vals.map((v, i) => pt(i, Math.max(0.12, v)).join(",")).join(" ");
  return (
    <svg viewBox="0 0 300 300" className={className} aria-hidden="true">
      {[0.34, 0.67, 1].map((r) => (
        <polygon key={r} points={Array.from({ length: n }, (_, i) => pt(i, r).join(",")).join(" ")} fill="none" stroke="#171331" strokeOpacity={r === 1 ? 0.9 : 0.25} strokeWidth={r === 1 ? 2.5 : 1.5} />
      ))}
      {Array.from({ length: n }, (_, i) => (
        <line key={i} x1={cx} y1={cy} x2={pt(i, 1)[0]} y2={pt(i, 1)[1]} stroke="#171331" strokeOpacity="0.25" strokeWidth="1.5" />
      ))}
      {compare && <polygon points={poly(compare)} fill="none" stroke="#171331" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" strokeLinejoin="round" />}
      <polygon className="pop" style={{ transformOrigin: "150px 150px" }} points={poly(values)} fill="#3B64FF" fillOpacity="0.3" stroke="#3B64FF" strokeWidth="4" strokeLinejoin="round" />
      {values.map((v, i) => {
        const [x, y] = pt(i, Math.max(0.12, v));
        return <circle key={i} cx={x} cy={y} r={v >= 0.66 ? 9 : 6} fill={v >= 0.66 ? "#FF2E93" : "#171331"} stroke="#fff" strokeWidth="2" />;
      })}
      {values.map((_, i) => {
        const [x, y] = pt(i, 1.17);
        return (
          <text key={i} x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill="#171331">
            {i + 1}
          </text>
        );
      })}
    </svg>
  );
}
