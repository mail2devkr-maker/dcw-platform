import { useId } from "react";

/** Illustrated "world" for each build. Decorative: the name is always in text beside it. */
export function Scene({ id }: { id: string }) {
  const uid = useId();
  const g = (name: string) => `${uid}${name}`;
  const fill = (name: string) => `url(#${g(name)})`;

  return (
    <svg className="scene" viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {id === "fastque" ? <FastQue g={g} fill={fill} /> : null}
      {id === "irish" ? <Irish /> : null}
      {id === "lam360" ? <Lam360 g={g} fill={fill} /> : null}
      {id === "ashengrid" ? <Ashengrid g={g} fill={fill} /> : null}
      {id === "swarnanjali-jewels" ? <Jewels g={g} fill={fill} /> : null}
    </svg>
  );
}

type Ids = { g: (name: string) => string; fill: (name: string) => string };

/** A barber pole beside a row of queue tokens. */
function FastQue({ g, fill }: Ids) {
  return (
    <>
      <defs>
        <linearGradient id={g("wall")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8c1a5e" />
          <stop offset="1" stopColor="#5d1049" />
        </linearGradient>
        <linearGradient id={g("shine")} x1="0" x2="1">
          <stop offset="0" stopColor="#2b0423" stopOpacity=".5" />
          <stop offset=".35" stopColor="#fff" stopOpacity=".3" />
          <stop offset="1" stopColor="#2b0423" stopOpacity=".6" />
        </linearGradient>
        <clipPath id={g("glass")}><rect x="84" y="112" width="92" height="262" /></clipPath>
      </defs>
      <rect width="400" height="480" fill={fill("wall")} />
      <circle cx="130" cy="230" r="190" fill="#b32a68" opacity=".45" />
      <g clipPath={`url(#${g("glass")})`}>
        <rect x="84" y="112" width="92" height="262" fill="#fff3e8" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i} transform={`translate(0 ${i * 76 - 40})`}>
            <path d="M84 150 176 96v30L84 180z" fill="#ff5a36" />
            <path d="M84 188 176 134v18L84 206z" fill="#5d1049" />
          </g>
        ))}
        <rect x="84" y="112" width="92" height="262" fill={fill("shine")} />
      </g>
      <path d="M72 88h116v26H72zM72 372h116v26H72z" fill="#ffc27a" />
      <path d="M92 88a38 38 0 0 1 76 0zM92 398h76l-14 26h-48z" fill="#f59a4c" />
      <circle cx="130" cy="42" r="15" fill="#ffc27a" />
      {[
        { y: 118, n: "12", c: "#ffc27a", t: "#5d1049" },
        { y: 216, n: "13", c: "#d9487d", t: "#fff" },
        { y: 314, n: "14", c: "#a82a68", t: "#ffd9e6" },
      ].map((token) => (
        <g key={token.n} transform={`translate(228 ${token.y})`}>
          <path d="M0 10A10 10 0 0 1 10 0h110a10 10 0 0 1 10 10v18a11 11 0 0 0 0 22v18a10 10 0 0 1-10 10H10A10 10 0 0 1 0 68V50a11 11 0 0 0 0-22z" fill={token.c} />
          <text x="65" y="54" textAnchor="middle" fontSize="42" fontWeight="800" fill={token.t}>{token.n}</text>
        </g>
      ))}
    </>
  );
}

/** A run of finished steps that stops at the owner's approval. */
function Irish() {
  const steps = ["Plan", "Build", "Check"];
  return (
    <>
      <rect width="400" height="480" fill="#07362e" />
      <path d="M0 0h400v210L0 380z" fill="#0b4a3e" />
      <path d="M92 92v282" stroke="#63e6be" strokeWidth="6" />
      {steps.map((step, i) => (
        <g key={step} transform={`translate(0 ${i * 92})`}>
          <rect x="130" y="50" width="210" height="68" rx="10" fill="#0e5c4d" />
          <text x="154" y="94" fontSize="29" fontWeight="700" fill="#e5fff7">{step}</text>
          <circle cx="92" cy="84" r="25" fill="#63e6be" />
          <path d="m80 84 9 9 16-18" fill="none" stroke="#07362e" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <rect x="130" y="326" width="210" height="96" rx="10" fill="#e5fff7" />
      <text x="154" y="366" fontSize="29" fontWeight="700" fill="#07362e">Approve</text>
      <text x="154" y="398" fontSize="20" fill="#1b5b4d">Owner decides</text>
      <circle cx="92" cy="374" r="25" fill="#07362e" stroke="#e5fff7" strokeWidth="6" />
      <path d="M85 363v22M99 363v22" stroke="#e5fff7" strokeWidth="6" strokeLinecap="round" />
    </>
  );
}

/** A phone acting as a live viewer onto a front door. */
function Lam360({ g, fill }: Ids) {
  return (
    <>
      <defs>
        <linearGradient id={g("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fc7ff" />
          <stop offset="1" stopColor="#e3f3ff" />
        </linearGradient>
        <clipPath id={g("screen")}><rect x="112" y="60" width="176" height="360" rx="20" /></clipPath>
      </defs>
      <rect width="400" height="480" fill="#1740b8" />
      <circle cx="200" cy="240" r="232" fill="#1e50d6" />
      <circle cx="200" cy="240" r="172" fill="#2a63ee" />
      <path d="M306 78v344a30 30 0 0 1-30 30h20a30 30 0 0 0 30-30V78a30 30 0 0 0-30-30h-20a30 30 0 0 1 30 30z" fill="#0c2675" />
      <rect x="98" y="46" width="204" height="388" rx="32" fill="#0b1b4d" />
      <g clipPath={`url(#${g("screen")})`}>
        <rect x="112" y="60" width="176" height="360" fill={fill("sky")} />
        <path d="M112 214 200 148l88 66v206H112z" fill="#fff6e5" />
        <path d="m100 222 100-76 100 76v-24L200 122 100 198z" fill="#c9502f" />
        <rect x="176" y="280" width="54" height="102" fill="#1f5f56" />
        <path d="M176 280h54v14h-54z" fill="#123f39" />
        <circle cx="219" cy="336" r="4" fill="#ffc94d" />
        <rect x="130" y="262" width="34" height="40" fill="#8fc7ff" stroke="#c9502f" strokeWidth="5" />
        <rect x="242" y="262" width="34" height="40" fill="#8fc7ff" stroke="#c9502f" strokeWidth="5" />
        <path d="M112 382h176v38H112z" fill="#7fae5a" />
        <path d="M172 382h62l14 38h-90z" fill="#e6d5b4" />
      </g>
      <path d="M130 104V80h24M270 104V80h-24M130 376v24h24M270 376v24h-24" fill="none" stroke="#fff" strokeWidth="5" />
      <rect x="164" y="92" width="72" height="28" rx="6" fill="#d61f3d" />
      <text x="200" y="112" textAnchor="middle" fontSize="17" fontWeight="800" fill="#fff">LIVE</text>
    </>
  );
}

/** A lone runner facing a dead power grid at dusk. */
function Ashengrid({ g, fill }: Ids) {
  return (
    <>
      <defs>
        <linearGradient id={g("dusk")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c2410c" />
          <stop offset="1" stopColor="#ffb45c" />
        </linearGradient>
      </defs>
      <rect width="400" height="480" fill={fill("dusk")} />
      <circle cx="236" cy="216" r="78" fill="#ffe2a8" />
      <path d="M0 262h34v-54h44v34h26v-76h40v96h30v-34h40v52h44v-88h36v-26h30v80h42v-38h34v212H0z" fill="#d9682b" />
      <path d="M0 316h54v-46h38v60h54v-32h46v44h60v-60h44v36h50v-50h54v212H0z" fill="#a83e14" />
      <g fill="none" stroke="#4c1607" strokeWidth="7" strokeLinejoin="round">
        <path d="m72 420 34-268 34 268M84 324h44M90 274h32M78 372h56M84 324l50 48M128 324l-50 48M90 274l38 50M122 274l-38 50" />
        <path d="M50 188h112M62 222h88" />
      </g>
      <path d="M54 188c-22 34-42 48-54 52M160 188c80 66 160 62 240 6" fill="none" stroke="#4c1607" strokeWidth="3" />
      <path d="M0 404c90-26 170-10 240-4s110-10 160-20v100H0z" fill="#3a0f05" />
      <g fill="#1c0703">
        <circle cx="282" cy="288" r="15" />
        <path d="M266 306h32l8 48-10 4 8 58h-16l-9-46-9 46h-16l6-60-8-6z" />
        <path d="m296 312 40 14 4-10 12 4-8 22-54-14z" />
        <path d="M252 308h16v38h-16z" />
      </g>
      <path d="M354 318h20" stroke="#fff3cf" strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

/** A gold and ruby necklace on a velvet display bust. */
function Jewels({ g, fill }: Ids) {
  const beads = Array.from({ length: 15 }, (_, i) => {
    const angle = Math.PI * (0.06 + (0.88 * i) / 14);
    return { x: +(200 - 92 * Math.cos(angle)).toFixed(1), y: +(206 + 116 * Math.sin(angle)).toFixed(1), big: i % 2 === 1 };
  });
  return (
    <>
      <defs>
        <linearGradient id={g("velvet")} x1="0" x2="1">
          <stop offset="0" stopColor="#8d1f38" />
          <stop offset="1" stopColor="#520d1e" />
        </linearGradient>
        <linearGradient id={g("gold")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe08a" />
          <stop offset="1" stopColor="#c98a1b" />
        </linearGradient>
      </defs>
      <rect width="400" height="480" fill="#f1dfb6" />
      <circle cx="200" cy="200" r="178" fill="#f9edcf" />
      <path d="M156 54c0-16 88-16 88 0v84c0 34 26 44 62 58 42 16 62 60 62 118v166H32V314c0-58 20-102 62-118 36-14 62-24 62-58z" fill={fill("velvet")} />
      <ellipse cx="200" cy="54" rx="44" ry="13" fill="#a93650" />
      <path d="M244 60v78c0 34 26 44 62 58 42 16 62 60 62 118v166h-60V330c0-90-74-90-74-190V60z" fill="#3d0a17" opacity=".28" />
      <path d="M112 212c4 150 172 150 176 0" fill="none" stroke="#c98a1b" strokeWidth="4" />
      {beads.map((bead) => (
        <g key={bead.x + "-" + bead.y}>
          <circle cx={bead.x} cy={bead.y} r={bead.big ? 14 : 9} fill={fill("gold")} />
          {bead.big ? <circle cx={bead.x} cy={bead.y} r="7" fill="#d11e3f" /> : null}
        </g>
      ))}
      <path d="M200 334c30 22 36 44 36 58a36 36 0 0 1-72 0c0-14 6-36 36-58z" fill={fill("gold")} />
      <path d="M200 356c17 14 21 27 21 36a21 21 0 0 1-42 0c0-9 4-22 21-36z" fill="#d11e3f" />
      <path d="M200 362c-11 10-14 20-14 28" fill="none" stroke="#ff9db0" strokeWidth="4" strokeLinecap="round" />
      <circle cx="200" cy="442" r="9" fill={fill("gold")} />
    </>
  );
}
