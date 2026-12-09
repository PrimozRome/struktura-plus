import type { ReactNode } from "react";

/**
 * Razlagalne risbe za članke.
 *
 * Zakaj vdelan SVG in ne fotografija ali PNG: risba mora ostati berljiva od
 * 320 px do polne širine članka, kar rastrska slika ni; hkrati ne potrebuje
 * nobenega zahtevka po omrežju in se z barvnimi žetoni sama prilagodi temi.
 * Isti razlog kot pri ikonah v Icons.tsx.
 *
 * Zakaj je legenda v HTML pod risbo in ne v SVG: besedilo v SVG se na telefonu
 * pomanjša skupaj z risbo in postane nečitljivo. V podnapisu ostane pravo
 * besedilo, ki se prelomi, se da izbrati in ga preberejo tudi bralniki zaslona.
 *
 * Risbe so shematske in niso v merilu. Edina zapisana mera je širina zračne
 * reže, ker je to podatek, zaradi katerega je risba sploh tu.
 */

function Okvir({
  naslov,
  opis,
  viewBox = "0 4 720 296",
  children,
  podnapis,
}: {
  naslov: string;
  opis: string;
  viewBox?: string;
  children: ReactNode;
  podnapis: ReactNode;
}) {
  return (
    <figure>
      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-6">
        <svg
          viewBox={viewBox}
          className="h-auto w-full"
          role="img"
          aria-label={naslov}
          preserveAspectRatio="xMidYMid meet"
        >
          <title>{naslov}</title>
          <desc>{opis}</desc>
          {children}
        </svg>
      </div>
      <figcaption className="mt-3 max-w-[var(--measure)] text-[var(--text-body-sm)] text-[var(--text-muted)]">
        {podnapis}
      </figcaption>
    </figure>
  );
}

/* Barve risb — vse iz žetonov, da risba sledi temi. */
const C = {
  crta: "var(--border-strong)",
  tanka: "var(--border)",
  polnilo: "var(--bg)",
  masa: "var(--bg-muted)",
  les: "var(--les-300)",
  poudarek: "var(--accent)",
  besedilo: "var(--text-muted)",
};

/** Številčna oznaka; legenda je v podnapisu. */
function St({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="13" fill={C.polnilo} stroke={C.crta} strokeWidth="1.5" />
      <text x={x} y={y + 4.5} textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--text)">
        {n}
      </text>
    </g>
  );
}

/** Puščica navzgor: od spodaj navzgor, s konico na vrhu. */
function Navzgor({ x, od, doY }: { x: number; od: number; doY: number }) {
  return (
    <g stroke={C.poudarek} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <line x1={x} y1={od} x2={x} y2={doY} />
      <path d={`M ${x - 7} ${doY + 11} L ${x} ${doY} L ${x + 7} ${doY + 11}`} />
    </g>
  );
}

/* ---------------------------------------------------------------- 1. SESTAV */

/**
 * Prerez skozi steno, plasti od znotraj navzven.
 * Letve so črtkane: v prerezu skozi režo jih ni povsod, so na razmakih.
 */
function Sestav() {
  const y0 = 52;
  const y1 = 236;
  const v = y1 - y0;
  return (
    <>
      <defs>
        <clipPath id="sp-stena">
          <rect x="60" y={y0} width="140" height={v} />
        </clipPath>
      </defs>

      <text x="8" y="30" fontSize="15" fill={C.besedilo}>
        notranjost
      </text>
      <text x="712" y="30" fontSize="15" textAnchor="end" fill={C.besedilo}>
        zunanjost
      </text>

      {/* 1 nosilna stena */}
      <rect x="60" y={y0} width="140" height={v} fill={C.masa} stroke={C.crta} strokeWidth="2" />
      <g clipPath="url(#sp-stena)">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <line
            key={i}
            x1={-20 + i * 30}
            y1={y1}
            x2={40 + i * 30}
            y2={y0}
            stroke={C.tanka}
            strokeWidth="1.2"
          />
        ))}
      </g>

      {/* 2 toplotna izolacija */}
      <rect x="200" y={y0} width="220" height={v} fill={C.polnilo} stroke={C.crta} strokeWidth="2" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M 200 ${y0 + 24 + i * 36} q 55 -20 110 0 q 55 20 110 0`}
          fill="none"
          stroke={C.tanka}
          strokeWidth="1.5"
        />
      ))}

      {/* 3 vetrna zapora */}
      <rect x="420" y={y0} width="10" height={v} fill={C.poudarek} opacity="0.45" stroke={C.crta} strokeWidth="1" />

      {/* 4 zračna reža z letvami */}
      <rect x="430" y={y0} width="130" height={v} fill={C.polnilo} stroke={C.crta} strokeWidth="2" />
      <rect
        x="430"
        y={y0 + 22}
        width="130"
        height="48"
        fill={C.les}
        opacity="0.45"
        stroke={C.crta}
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <rect
        x="430"
        y={y1 - 70}
        width="130"
        height="48"
        fill={C.les}
        opacity="0.45"
        stroke={C.crta}
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <Navzgor x={495} od={y1 - 24} doY={y0 + 26} />

      {/* mera reže */}
      <g stroke={C.crta} strokeWidth="1.2">
        <line x1="430" y1="246" x2="430" y2="264" />
        <line x1="560" y1="246" x2="560" y2="264" />
        <line x1="430" y1="258" x2="560" y2="258" />
      </g>
      <text x="495" y="284" textAnchor="middle" fontSize="16" fill="var(--text)">
        30–40 mm
      </text>

      {/* 5 vidna obloga */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x="560"
          y={y0 + i * (v / 5)}
          width="80"
          height={v / 5}
          fill={C.les}
          stroke={C.crta}
          strokeWidth="1.5"
        />
      ))}

      <St x={130} y={26} n={1} />
      <St x={310} y={26} n={2} />
      <St x={425} y={26} n={3} />
      <St x={495} y={26} n={4} />
      <St x={600} y={26} n={5} />
    </>
  );
}

/* ----------------------------------------------------------------- 2. LETVE */

function Panel({
  x,
  naslov,
  ok,
  children,
}: {
  x: number;
  naslov: string;
  ok: boolean;
  children: ReactNode;
}) {
  return (
    <g>
      <text x={x + 105} y="22" textAnchor="middle" fontSize="16" fontWeight="600" fill="var(--text)">
        {naslov}
      </text>
      <rect
        x={x}
        y="36"
        width="210"
        height="190"
        fill={C.polnilo}
        stroke={ok ? C.crta : C.tanka}
        strokeWidth="2"
      />
      {children}
      <text
        x={x + 105}
        y="254"
        textAnchor="middle"
        fontSize="16"
        fill={ok ? "var(--text)" : C.besedilo}
      >
        {ok ? "zrak teče" : "zrak obstane"}
      </text>
    </g>
  );
}

function Letve() {
  const vodoravne = [60, 122, 184];
  return (
    <>
      {/* A — vodoravna obloga: en sloj navpičnih letev */}
      <Panel x={20} naslov="Vodoravna obloga" ok>
        {[46, 108, 170].map((bx) => (
          <rect key={bx} x={bx} y="36" width="26" height="190" fill={C.les} stroke={C.crta} strokeWidth="1.5" />
        ))}
        <Navzgor x={90} od={214} doY={56} />
        <Navzgor x={152} od={214} doY={56} />
      </Panel>

      {/* B — navpična obloga: protiletve pod vodoravnimi.
             Puščici sta narisani PRED vodoravnimi letvami, zato gresta za njimi
             — zrak res teče v kanalu zadaj, ne skozi letev. */}
      <Panel x={255} naslov="Navpična obloga" ok>
        {[281, 343, 405].map((bx) => (
          <rect
            key={bx}
            x={bx}
            y="36"
            width="26"
            height="190"
            fill={C.les}
            opacity="0.4"
            stroke={C.tanka}
            strokeWidth="1.5"
          />
        ))}
        <Navzgor x={307} od={214} doY={46} />
        <Navzgor x={369} od={214} doY={46} />
        {vodoravne.map((by) => (
          <rect key={by} x="255" y={by} width="210" height="22" fill={C.les} stroke={C.crta} strokeWidth="1.5" />
        ))}
      </Panel>

      {/* C — napaka: samo vodoravne letve, brez protiletev */}
      <Panel x={490} naslov="Brez protiletev" ok={false}>
        {vodoravne.map((by) => (
          <rect key={by} x="490" y={by} width="210" height="22" fill={C.masa} stroke={C.crta} strokeWidth="1.5" />
        ))}
        <g stroke={C.besedilo} strokeWidth="2.5" fill="none" strokeLinecap="round">
          <line x1="595" y1="224" x2="595" y2="212" />
          <path d="M 588 221 L 595 212 L 602 221" strokeLinejoin="round" />
          <line x1="583" y1="183" x2="607" y2="207" />
          <line x1="583" y1="207" x2="607" y2="183" />
        </g>
      </Panel>
    </>
  );
}

/* ------------------------------------------------------------------ 3. ZRAK */

/** Navpični prerez od tal do napušča: vstop spodaj, izstop zgoraj. */
function PotZraka() {
  const tla = 292;
  const dnoObloge = 250;
  return (
    <>
      <defs>
        <clipPath id="sp-tla">
          <rect x="150" y={tla} width="420" height="28" />
        </clipPath>
      </defs>

      {/* napušč */}
      <rect x="214" y="44" width="226" height="22" fill={C.masa} stroke={C.crta} strokeWidth="2" />

      {/* nosilna stena do tal */}
      <rect x="230" y="66" width="70" height={tla - 66} fill={C.masa} stroke={C.crta} strokeWidth="2" />

      {/* zračna reža */}
      <rect x="300" y="82" width="44" height={dnoObloge - 82} fill={C.polnilo} stroke={C.crta} strokeWidth="2" />

      {/* obloga */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x="344"
          y={82 + i * ((dnoObloge - 82) / 6)}
          width="44"
          height={(dnoObloge - 82) / 6}
          fill={C.les}
          stroke={C.crta}
          strokeWidth="1.5"
        />
      ))}

      {/* izstop pod napuščem: odprtina med vrhom obloge in napuščem */}
      <line x1="300" y1="82" x2="388" y2="82" stroke={C.poudarek} strokeWidth="3" />
      <Navzgor x={322} od={238} doY={70} />

      {/* mrežica in vstop spodaj */}
      <g stroke={C.crta} strokeWidth="1.5">
        <rect x="300" y={dnoObloge} width="44" height="14" fill={C.polnilo} />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={310 + i * 11} y1={dnoObloge} x2={310 + i * 11} y2={dnoObloge + 14} />
        ))}
      </g>
      <Navzgor x={322} od={tla - 4} doY={dnoObloge + 20} />

      {/* tla */}
      <line x1="150" y1={tla} x2="570" y2={tla} stroke={C.crta} strokeWidth="2" />
      <g clipPath="url(#sp-tla)">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <line
            key={i}
            x1={160 + i * 44}
            y1={tla}
            x2={144 + i * 44}
            y2={tla + 18}
            stroke={C.tanka}
            strokeWidth="1.5"
          />
        ))}
      </g>

      {/* mera odmika od tal */}
      <line x1="300" y1={dnoObloge} x2="206" y2={dnoObloge} stroke={C.tanka} strokeWidth="1.2" strokeDasharray="4 3" />
      <g stroke={C.crta} strokeWidth="1.2">
        <line x1="214" y1={dnoObloge} x2="214" y2={tla} />
        <path d="M 210 255 L 214 250 L 218 255" fill="none" strokeLinejoin="round" />
        <path d="M 210 287 L 214 292 L 218 287" fill="none" strokeLinejoin="round" />
      </g>

      {/* oznake */}
      <St x={492} y={76} n={1} />
      <line x1="476" y1="78" x2="392" y2="82" stroke={C.tanka} strokeWidth="1.2" />
      <St x={492} y={166} n={2} />
      <line x1="476" y1="166" x2="346" y2="166" stroke={C.tanka} strokeWidth="1.2" />
      <St x={492} y={257} n={3} />
      <line x1="476" y1="257" x2="348" y2="257" stroke={C.tanka} strokeWidth="1.2" />
      <St x={174} y={271} n={4} />
      <line x1="190" y1="271" x2="212" y2="271" stroke={C.tanka} strokeWidth="1.2" />
    </>
  );
}

/* --------------------------------------------------------------- IZBIRALNIK */

const risbe: Record<string, () => ReactNode> = {
  sestav: () => (
    <Okvir
      naslov="Prerez prezračevane fasade po plasteh"
      opis="Od notranjosti navzven: nosilna stena, toplotna izolacija, vetrna zapora, letve z zračno režo širine 30 do 40 milimetrov in vidna lesena obloga. Zrak v reži se dviga navzgor."
      podnapis={
        <>
          Prerez skozi steno, od notranjosti navzven: <strong>1</strong> nosilna stena ·{" "}
          <strong>2</strong> toplotna izolacija · <strong>3</strong> vetrna zapora ·{" "}
          <strong>4</strong> letve in zračna reža · <strong>5</strong> vidna obloga. Letve so
          črtkane, ker jih v reži ni povsod — so na razmakih in zrak teče med njimi. Risba ni v
          merilu.
        </>
      }
    >
      <Sestav />
    </Okvir>
  ),
  letve: () => (
    <Okvir
      naslov="En sloj letev ali dva"
      viewBox="10 0 700 268"
      opis="Pri vodoravni oblogi navpične letve pustijo zraku prosto pot navzgor. Pri navpični oblogi so pod vodoravnimi letvami potrebne navpične protiletve. Če protiletev ni, vodoravne letve režo prekinejo in zrak obstane."
      podnapis={
        <>
          Pogled na podkonstrukcijo pred oblogo. Pri vodoravni oblogi zadostuje en sloj navpičnih
          letev. Pri navpični sta potrebna dva — navpične protiletve spodaj, vodoravne letve nanje;
          zrak teče v kanalu za njimi. Brez protiletev vodoravne letve režo razrežejo na predale in
          zrak obstane.
        </>
      }
    >
      <Letve />
    </Okvir>
  ),
  zrak: () => (
    <Okvir
      naslov="Pot zraka od vstopa pri tleh do izstopa pod napuščem"
      viewBox="150 28 370 288"
      opis="Zrak vstopi skozi odprtino z mrežico pri dnu fasade, se v reži med letvami dviga in izstopi pod napuščem. Spodnji rob obloge mora biti odmaknjen od tal."
      podnapis={
        <>
          <strong>1</strong> izstop pod napuščem · <strong>2</strong> zračna reža ·{" "}
          <strong>3</strong> mrežica proti mrčesu · <strong>4</strong> odmik spodnjega roba obloge
          od tal. Brez vstopa ali brez izstopa reža ne deluje — ostane le prazen prostor.
        </>
      }
    >
      <PotZraka />
    </Okvir>
  ),
};

/** Risba po imenu; neznano ime ne izriše ničesar. */
export function Risba({ ime }: { ime?: string }) {
  if (!ime) return null;
  const r = risbe[ime];
  return r ? <>{r()}</> : null;
}
