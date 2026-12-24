import { speak } from "./speak";
const N = "#17355e", SKIN = "#ffd3ac", HAIR = "#6b3f2a", RED = "#ff6b6b", YEL = "#ffd43b", BLUE = "#4dabf7", GRN = "#69db7c", PINK = "#ff9ec4", W = "#fff";
const c = (x, y, r, f = "none") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const p = (d, f = "none") => `<path d="${d}" fill="${f}"/>`;
const dot = (x, y, r = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${N}" stroke="none"/>`;
const at = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;

const MOUTH = { happy: p("M38 62Q50 74 62 62"), excited: p("M36 60Q50 82 64 60Z", RED), sad: p("M38 70Q50 58 62 70"),
  angry: p("M40 69Q50 61 60 69"), tired: c(50, 68, 5, RED) };
function face(mood = "happy", o = {}) {
  const eyes = mood === "tired" ? p("M34 48h12M54 48h12") : dot(40, 48, 5) + dot(60, 48, 5) + `<g fill="#fff" stroke="none"><circle cx="42" cy="46" r="1.8"/><circle cx="62" cy="46" r="1.8"/></g>`;
  return (o.long ? p("M20 50Q18 14 50 14T80 50V84H20Z", o.hc || HAIR) : "") + c(22, 52, 6, SKIN) + c(78, 52, 6, SKIN) + c(50, 52, 30, SKIN) +
    p("M20 46Q22 18 50 20T80 46Q66 30 50 32T20 46Z", o.hc || HAIR) + eyes + `<g fill="#ff9ec4" stroke="none" opacity=".7"><circle cx="30" cy="60" r="5"/><circle cx="70" cy="60" r="5"/></g>` + p("M50 52v6") + MOUTH[mood] +
    (mood === "angry" ? p("M33 38l13 6M67 38l-13 6") : "") + (o.glasses ? c(40, 48, 8) + c(60, 48, 8) + p("M48 48h4") : "");
}
const kid = (arms = "M38 50L24 66M62 50L76 66", legs = "M43 74V94M57 74V94", shirt = BLUE) =>
  p(arms) + p(legs) + p("M38 46H62L66 76H34Z", shirt) + at(25, 1, 0.5, face());
const animal = (col, ears, extra = "") => ears + c(50, 56, 30, col) + dot(39, 50) + dot(61, 50) + extra + p("M45 63h10l-5 6Z", N) + p("M50 69q-6 8-12 2M50 69q6 8 12 2");
const hl = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${RED}" stroke-width="5"/>`;
const foot = (x) => at(x, 30, 1, p("M8 4H26V34Q46 38 44 50H6Z", SKIN) + p("M32 50v-7M38 50v-7"));
const hand = (x) => at(x, 24, 1, p("M10 56Q2 40 6 30l8 8V10q4-7 8 0v20V6q4-7 8 0v24V10q4-7 8 0v32Q36 60 22 60Z", SKIN));

const ART = {
  happy: face(), smile: face() + c(30, 62, 5, PINK) + c(70, 62, 5, PINK), excited: face("excited") + p("M10 20l8 8M90 20l-8 8M50 4v10"),
  sad: face("sad"), angry: face("angry"), tired: face("tired") + p("M76 12h12l-12 12h12"),
  cry: face("sad") + p("M38 54q-7 12 0 14t0-14M62 54q-7 12 0 14t0-14", BLUE),
  hello: kid("M38 50L24 66M62 50L84 26") + p("M88 14q8 6 6 16"),
  "clap hands": at(2, 0, 1, hand(8)) + `<g transform="translate(100 0) scale(-1 1)">${hand(10)}</g>` + p("M50 8v12M34 12l6 10M66 12l-6 10"),
  "jump up high": kid("M38 50L20 30M62 50L80 30", "M43 74L30 82M57 74L70 82") + p("M30 96h40M40 90v-6M60 90v-6"),
  jump: kid("M38 50L20 34M62 50L80 34", "M43 74L32 86M57 74L68 86") + p("M26 96h48"),
  run: kid("M38 50L20 46M62 50L76 68", "M43 74L24 86M57 74L76 80L74 94") + p("M4 56h14M6 70h16"),
  "stomp feet": kid("M38 50L26 60M62 50L74 60", "M43 74V94M57 74L76 76V88", RED) + p("M68 94l-6-6M84 94l6-6"),
  "go to sleep": p("M6 62H94V82H6Z", BLUE) + p("M10 82v12M90 82v12") + at(2, 24, 0.55, face("tired")) + p("M50 56H94V66H50Z", PINK) + p("M68 16h14L68 30h14"),
  ball: c(50, 54, 36, RED) + p("M15 46Q50 64 85 46M50 18Q34 54 50 90"),
  cat: animal("#ffa94d", p("M22 46L24 14L46 30ZM78 46L76 14L54 30Z", "#ffa94d"), p("M10 60h20M10 70l20-4M90 60H70M90 70l-20-4")),
  dog: animal("#d9a066", p("M28 34Q4 34 12 66l18-8ZM72 34Q96 34 88 66l-18-8Z", HAIR)),
  lion: c(50, 56, 44, "#e8590c") + animal(YEL, c(26, 30, 9, YEL) + c(74, 30, 9, YEL)),
  goat: animal("#f1f3f5", p("M34 32Q22 4 10 14M66 32Q78 4 90 14") + p("M24 46L4 54l20 8ZM76 46l20 8-20 8Z", PINK), p("M42 84l8 14 8-14", W)),
  duck: c(56, 66, 26, YEL) + c(38, 36, 20, YEL) + p("M20 38L2 44L22 50Z", "#ff922b") + dot(34, 32) + p("M52 64q14 12 26-4"),
  fish: p("M70 52L94 30V74Z", "#ff922b") + p("M10 52Q42 12 76 52Q42 92 10 52Z", BLUE) + dot(28, 46, 4) + p("M46 36q10 16 0 32"),
  egg: p("M50 10C28 10 18 48 20 64C24 100 76 100 80 64C82 48 72 10 50 10Z", "#fff3bf"),
  body: kid() + hl(50, 60, 26), head: kid() + hl(50, 26, 24), arms: kid("M38 50L12 62M62 50L88 62") + hl(16, 60, 10) + hl(84, 60, 10),
  legs: kid() + hl(50, 86, 16), hair: face("happy", { long: true }) + p("M84 20l8-6M86 34h10"),
  eyes: face() + hl(40, 48, 9) + hl(60, 48, 9), nose: face() + hl(50, 55, 9), mouth: face() + hl(50, 66, 15),
  ears: face() + hl(20, 52, 11) + hl(80, 52, 11), face: face() + hl(50, 52, 40),
  foot: foot(24), feet: foot(2) + foot(50), hands: hand(6) + hand(54),
  hat: p("M24 68V34Q50 14 76 34V68Z", RED) + p("M24 56H76V68H24Z", YEL) + p("M6 68H94Q94 82 50 82T6 68Z", RED),
  cup: p("M22 30H70V72Q70 90 46 90T22 72Z", BLUE) + p("M70 40q22 0 18 18T70 68") + p("M36 20q-6-8 0-14M54 20q-6-8 0-14"),
  mother: face("happy", { long: true }), father: face("happy", { hc: "#343a40" }) + p("M36 60q14-8 28 0", HAIR),
  grandmother: face("happy", { hc: "#ced4da", glasses: true }) + c(50, 14, 12, "#ced4da"), grandfather: face("happy", { hc: "#ced4da", glasses: true }) + p("M34 62q16-10 32 0", "#ced4da"),
  brother: face("excited"), sister: face("happy", { long: true }) + p("M62 14l18-8v18ZM62 14L48 6v16Z", PINK),
  baby: c(50, 54, 32, SKIN) + p("M50 22q12-16 2-16") + dot(38, 50) + dot(62, 50) + c(50, 70, 9, YEL) + c(50, 70, 3, W),
  parents: at(-4, 18, 0.6, face("happy", { long: true })) + at(44, 18, 0.6, face("happy", { hc: "#343a40" })),
  family: at(-6, 6, 0.55, face("happy", { long: true })) + at(52, 6, 0.55, face("happy", { hc: "#343a40" })) + at(26, 46, 0.48, face("excited")),
  young: at(0, 0, 1, kid(undefined, undefined, GRN)),
  tall: at(14, -2, 1, kid(undefined, "M43 74V98M57 74V98")) + p("M10 6v90M4 14l6-8 6 8"), short: at(22, 46, 0.55, kid()) + p("M12 52v44M6 60l6-8 6 8M6 98h88"),
  jam: p("M28 30H72V88Q50 96 28 88Z", PINK) + p("M24 16H76V30H24Z", RED) + p("M36 48H64V68H36Z", W) + c(50, 58, 6, RED),
  apple: p("M50 32C20 14 8 52 26 78q12 18 24 8 12 10 24-8C92 52 80 14 50 32Z", RED) + p("M50 32q0-16 10-22") + p("M54 18q18-14 26 0-14 12-26 0Z", GRN),
  ant: c(24, 52, 14, RED) + c(50, 56, 12, RED) + c(76, 54, 18, RED) + p("M44 66l-8 16M54 66v16M62 64l12 18M18 40L8 24M30 40l6-16") + dot(20, 50),
  balloon: p("M50 8C14 8 16 62 50 68C84 62 86 8 50 8Z", PINK) + p("M44 76l6-8 6 8Z", PINK) + p("M50 76q-10 10 0 20"),
  elephant: c(20, 46, 20, "#adb5bd") + c(80, 46, 20, "#adb5bd") + c(50, 46, 28, "#ced4da") + p("M42 64v18q0 14 18 8v-8q-6 4-6-4V64Z", "#ced4da") + dot(40, 42) + dot(60, 42),
  fan: c(50, 42, 36, W) + p("M50 42Q20 30 34 14ZM50 42Q70 14 82 34ZM50 42Q52 76 28 66Z", BLUE) + c(50, 42, 6, YEL) + p("M50 78v14M30 94h40"),
  goose: p("M30 62Q20 30 36 18q18-6 16 10l-6 26q46-10 46 16Q80 92 46 86 26 80 30 62Z", W) + p("M30 22L12 30l20 4Z", "#ff922b") + dot(40, 22),
  hen: c(54, 62, 28, W) + c(36, 34, 18, W) + p("M30 18q4-12 10-2 8-8 8 6", RED) + p("M18 34L4 42l16 4Z", YEL) + dot(32, 32) + p("M46 90v8M62 90v8"),
  igloo: p("M8 84Q8 24 50 24T92 84Z", "#d0ebff") + p("M36 84V68q14-18 28 0v16Z", N) + p("M14 62h72M26 42h48M50 24v18M30 42v20M70 42v20"),
  ink: p("M26 46h48v40q-24 10-48 0Z", BLUE) + p("M36 30h28v16H36Z", W) + p("M60 30L88 4l6 8-26 24", YEL),
  kite: p("M50 4L80 36L50 70L20 36Z", YEL) + p("M50 4v66M20 36h60M50 70q-14 12 0 18t-4 10"),
  feelings: at(-6, 16, 0.6, face()) + at(46, 16, 0.6, face("sad")),
  many: [20, 50, 80].map((x) => c(x, 32, 12, RED) + c(x, 68, 12, BLUE)).join(""),
  have: kid("M38 50L24 62M62 50L74 58") + c(82, 54, 10, RED),
  "wash my hair": face("happy", { long: true }) + c(30, 14, 8, W) + c(50, 8, 9, W) + c(70, 14, 8, W),
  "wash my body": kid() + c(24, 38, 8, W) + c(78, 62, 10, W) + c(20, 76, 6, W) + p("M80 8v14M90 8v14", BLUE),
  "wash my face": face() + c(24, 66, 9, W) + c(76, 62, 8, W) + p("M14 20q-8 12 0 14t0-14", BLUE),
  great: p("M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4Z", YEL),
  small: c(50, 56, 10, BLUE) + p("M10 56h22M26 50l6 6-6 6M90 56H68M74 50l-6 6 6 6"),
  big: c(50, 50, 42, BLUE),
  long: p("M6 50h88M18 38L6 50l12 12M82 38l12 12-12 12"),
  "go on foot": kid("M38 50L28 68M62 50L72 64", "M43 74L30 94M57 74L68 92") + p("M4 98h92"),
  "play with toys": at(0, 0, 0.8, kid("M38 50L24 66M62 50L86 72")) + p("M72 74h22v22H72Z", YEL),
  boy: kid(), girl: at(0, 0, 1, p("M43 74V94M57 74V94") + p("M38 46H62L74 78H26Z", PINK) + at(25, 1, 0.5, face("happy", { long: true }))),
  "a tall boy": kid(undefined, "M43 74V98M57 74V98") + p("M10 6v90M4 14l6-8 6 8"),
  "a short girl": at(22, 46, 0.55, p("M43 74V94M57 74V94") + p("M38 46H62L74 78H26Z", PINK) + at(25, 1, 0.5, face("happy", { long: true }))) + p("M6 98h88"),
  old: face("happy", { hc: "#ced4da", glasses: true }) + p("M84 40v54q0-10 10-8"),
  key: c(28, 50, 20, YEL) + c(28, 50, 7, W) + p("M48 44H92V56H84V70H74V56H48Z", YEL),
  lemon: p("M10 52Q14 46 20 40Q50 12 80 40L92 52L80 64Q50 92 20 64Z", YEL) + p("M58 26q8-20 28-14Q76 32 58 26Z", GRN),
};

const SHAPES = { circle: c(50, 50, 40, RED), square: p("M14 14H86V86H14Z", BLUE), triangle: p("M50 10L92 86H8Z", YEL), rectangle: p("M6 28H94V72H6Z", GRN), star: p("M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4Z", YEL) };
Object.assign(ART, SHAPES, Object.fromEntries(Object.entries({ red: RED, orange: "#ff922b", yellow: YEL, green: GRN, blue: BLUE, purple: "#9775fa", pink: PINK, black: "#212529", white: W })
  .map(([k, col]) => [k, p("M50 8C86 6 96 40 82 52s10 34-24 38S8 76 12 50 22 10 50 8Z", col)])));

// Muốn dùng tranh riêng: đặt file vào src/images, tên trùng với từ (vd: "happy.png")
const files = import.meta.glob("./images/*.{png,jpg,jpeg,webp,svg}", { eager: true, query: "?url", import: "default" });
const own = Object.fromEntries(Object.entries(files).map(([k, v]) => [k.split("/").pop().replace(/\.\w+$/, ""), v]));
export const has = (name) => Boolean(own[name] || ART[name]);

export default function Pic({ name, size = 72 }) {
  name = name.split(" / ")[0]; // "toe / toes" dùng ảnh toe.png
  if (own[name]) return <img src={own[name]} alt="hình minh họa" width={size} height={size} style={{ objectFit: "contain" }} />;
  if (!ART[name]) return null;
  return <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="hình minh họa" fill="none" stroke={N}
    strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" style={{ overflow: "visible" }}
    dangerouslySetInnerHTML={{ __html: ART[name] }} />;
}
export function Q({ text }) {
  const m = text.match(/^\[(.+?)\]\s*(.*)$/);
  if (!m) return <div>{text}</div>;
  if (!m[1].startsWith("say:")) return <div><Pic name={m[1]} size={96} /> {m[2]}</div>;
  return <div><button onClick={() => speak(m[1].slice(4), 1)}>Nghe</button> {m[2]}</div>;
}
