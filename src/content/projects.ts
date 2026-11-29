import type { Project } from "./types";
import { fotoZa, heroFoto, fotoPoImenu } from "./images";

/**
 * Izvedeni projekti. Kraj, material in leto so obvezni — so vir dolgega repa
 * v iskalniku ("vrtna lopa za savno", "CLT savna") in edini način, da
 * galerija prispeva k lokalni vidnosti.
 *
 * Fotografije: `fotoSkupina` je ime skupine v scripts/mapiranje.py in hkrati
 * vrstni red galerije. `naslovnica` je posnetek, ki nosi kartico in naslovno
 * sliko projekta; lahko kaže v drugo skupino, da ista datoteka ne leži dvakrat
 * na disku. Ker so posnetki z gradbišča večinoma pokončni, naj bo naslovnica
 * ležeča — naslovna slika in kartica sta v ležečem razmerju.
 */
export const PROJECTS_READY = true;

export const projects: Project[] = [
  {
    slug: "nadstresek-s-teraso",
    title: "Nadstrešek s teraso na strehi",
    place: "Štajerska",
    material: "pocinkano jeklo, aluminij, les, WPC, EPDM membrana",
    year: 2026,
    services: ["kovinski-nadstreski", "wpc-terase"],
    summary:
      "Nadstrešek, katerega streha je hkrati terasa zgornjega stanovanja: iz 6 m² podesta 20 m² pohodne površine, pokrite z EPDM membrano in obložene z WPC deskami.",
    body: [
      "Naročnik je želel celovito storitev — svetovanje in izvedbo na ključ. Obstoječe stanje je bilo zapuščina prejšnjih lastnikov, ki so skozi leta dodajali posamezne kose: kovinski podest z lesenimi podnicami in stopnicami je omogočal vhod v zgornje stanovanje, pred njim je stal majhen nadstrešek, nad vhodnimi vrati pa še eden. Skupaj je delovalo neurejeno, predvsem pa neuporabno — ob dežju pod podestom ni bilo mogoče sedeti, ker je voda pronicala med podnicami.",
      "Obstoječi podest smo prestavili v levo, stopnice pa na njegovo nasprotno stran. S tem se je sprostil prostor za razširitev. Dodali smo 14 m² cinkane jeklene konstrukcije in površino podesta povečali s 6 na 20 m². Zgornje stanovanje je tako dobilo pravo teraso, spodaj pa je nastal pokrit prostor ob vhodu.",
      "Med konstrukcijo in hišo smo vgradili 5 cm izolacije. Jeklo, pritrjeno neposredno na zid, bi delovalo kot toplotni most — po njem bi zimski hlad potoval v notranjost, na stiku pa bi se nabirala vlaga. Naročnik ima za prihodnje leto v načrtu še fasado, zato je bilo prekinitev mostu smiselno izvesti zdaj, ko je stik še dostopen.",
      "Na teraso smo položili EPDM membrano. Ta tu ni le hidroizolacija, ampak kritina nadstreška — guma brez stikov, ki vodo prevzame in odvede, tako da pod njo ostane suho. Prav to je bila največja pomanjkljivost starega podesta. Šele nanjo je prišla WPC terasa v odtenku golden teak.",
      "Teraso v nadstropju je bilo treba tudi zavarovati. Ograja ima aluminijaste stebričke in WPC deske v istem odtenku kot pod, tako da se tla in ograja berejo kot ena površina.",
      "Ker si je naročnik želel še uporaben prostor pod stopnicami, smo stopnišče zaprli s spodnje strani. Stopnice smo obložili z WPC podnicami, strop nadstreška pa z lesenim ladijskim podom — ta pokritemu delu ob vhodu da toploto in naraven videz, ki ga kovinska konstrukcija sama po sebi nima.",
    ],
    scope: [
      "Odstranitev dveh obstoječih nadstreškov in podesta",
      "Prestavitev podesta in stopnic",
      "Izdelava in montaža 14 m² cinkane jeklene konstrukcije",
      "Vgradnja 5 cm izolacije na stiku konstrukcije in hiše",
      "Polaganje EPDM membrane kot kritine",
      "Polaganje WPC terase v odtenku golden teak",
      "Izdelava in montaža ograje z aluminijastimi stebrički in WPC deskami",
      "Obloga stopnic z WPC podnicami",
      "Zapiranje stopnišča s spodnje strani",
      "Montaža lesenega ladijskega poda na strop nadstreška",
    ],
    fotoSkupina: "nadstresek-terasa",
    // Vrstni red je potek del, s pridržkom postavitve: ležeča fotografija
    // zasede celo vrstico, zato so pokončne zbrane v trojice — sicer bi za
    // osamljeno pokončno ostali dve prazni mesti do konca vrstice.
    galerija: [
      { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-odstranitev-nadstreska" },
      { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-odstranitev-podesta" },
      { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-odvoz-strehe" },
      { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-konstrukcija-podpore" },
      { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-konstrukcija-razpon" },
      { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-konstrukcija" },
      { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-epdm" },
      { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-epdm-mrak" },
      { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-ograja-stebricki" },
      { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-zakljucna-obroba" },
      { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-strop-opaz" },
      { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-stopnice-wpc" },
      { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-pod-stopnicami" },
      { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-koncana-stran" },
      { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-wpc-pod" },
    ],
    naslovnica: { skupina: "nadstresek-terasa", ime: "nadstresek-terasa-koncana" },
    imageAlt:
      "Dokončan nadstrešek s teraso na strehi, z ograjo iz WPC desk v odtenku golden teak",
    placeholder: false,
  },
  {
    slug: "vrtna-lopa-za-savno",
    title: "Vrtna lopa za zunanjo savno",
    place: "Osrednja Slovenija",
    material: "CLT, prezračevalna macesnova fasada, smrekov opaž, kamena volna",
    year: 2026,
    services: ["vrtne-lope-ute-hiske"],
    summary:
      "Lopa 6 × 2,5 m iz CLT plošč s prezračevalno macesnovo fasado in dvokapnim ostrešjem, zgrajena kot prostor za zunanjo savno.",
    body: [
      "Naročnik je želel zunanjo savno, postavljeno ločeno od hiše. Potreboval je torej objekt, ki savno zaščiti in pred njo pusti dovolj prostora za pripravo in počitek — ne le lope za shranjevanje. Lopa meri 6 × 2,5 metra in stoji na predpripravljeni armiranobetonski plošči na gozdnatem pobočju.",
      "Pri projektu smo sodelovali že pred prvo desko. Skupaj z naročnikom smo pripravili načrte konstrukcije vrtne hiške in ostrešja — razpored sten, odprtin in strešnih leg. Na podlagi teh načrtov je podjetje Stiles iz Sevnice izdelalo CLT plošče, torej križno lepljen les, razrezan na končne mere.",
      "Vse elemente smo pripeljali na lokacijo in na pripravljeni plošči postavili celotno konstrukcijo sten in ostrešja. Ostrešje je klasična dvokapnica, izolirana s kameno volno; sledili so strešna folija in betonski strešniki ter kleparski zaključki s pločevino in žlebovi.",
      "Fasada je prezračevalna, iz macesna, z izolacijo iz kamene volne. Prezračevalni sloj za oblogo odvaja vlago izza desk in je razlog, da lesena fasada na takem mestu zdrži — objekt stoji v gozdu, kjer je vlage več in sonca manj kot na odprtem.",
      "Vhodna vrata smo izdelali iz istega CLT-ja kot stene in jih vgradili, nabavili in vgradili pa smo tudi leseno okno. Notranjost je obložena z opažem, tako da je prostor pred savno uporaben kot garderoba in kotiček za počitek.",
    ],
    scope: [
      "Sodelovanje pri načrtovanju konstrukcije in ostrešja",
      "Prevoz elementov na lokacijo",
      "Postavitev in montaža CLT sten",
      "Izdelava ostrešja in kritine",
      "Izdelava in montaža strešne pločevine ter žlebov",
      "Izolacija ostrešja in sten s kameno volno",
      "Montaža prezračevalne macesnove fasade",
      "Opažiranje stropa",
      "Opažiranje notranje predelne stene",
      "Izdelava vhodnih vrat iz CLT-ja in montaža",
      "Nabava in vgradnja lesenega okna",
    ],
    fotoSkupina: "savna-vrtna-lopa",
    shema: "savna-nacrt",
    // Vrstni red je potek del. Dva posnetka sta že drugje na strani, zato sta
    // tu navedena po sklicu in ne kopirana v to skupino.
    // Vrstni red je potek del. Ležeči posnetek zasede celo vrstico, zato sta
    // oba na mestih, kjer pred njima vrsta ravno izide; sicer bi ostala vrzel.
    // Posnetki iz drugih skupin so navedeni po sklicu in ne kopirani sem.
    galerija: [
      { skupina: "savna-vrtna-lopa", ime: "savna-clt-plosce" },
      { skupina: "savna-vrtna-lopa", ime: "savna-prva-stena" },
      { skupina: "savna-vrtna-lopa", ime: "savna-stene-lega" },
      { skupina: "savna-vrtna-lopa", ime: "savna-meritve" },
      { skupina: "savna-vrtna-lopa", ime: "savna-ostresje" },
      { skupina: "savna-vrtna-lopa", ime: "savna-ostresje-vijacenje" },
      { skupina: "savna-vrtna-lopa", ime: "savna-kritina-letve" },
      { skupina: "savna-vrtna-lopa", ime: "savna-kritina" },
      { skupina: "savna-vrtna-lopa", ime: "savna-fasada-folija" },
      { skupina: "savna-vrtna-lopa", ime: "savna-fasada-letve" },
      { skupina: "vrtne-lope-ute-hiske", ime: "vrtne-lope-25" },
      { skupina: "savna-vrtna-lopa", ime: "savna-fasada-macesen" },
      { skupina: "lesene-fasade", ime: "lesene-fasade-montaza-3" },
      { skupina: "lesene-fasade", ime: "lesene-fasade-montaza-5" },
      { skupina: "savna-vrtna-lopa", ime: "savna-vrata-detajl" },
      { skupina: "savna-vrtna-lopa", ime: "savna-okno-detajl" },
      { skupina: "savna-vrtna-lopa", ime: "savna-opaz-notranjost" },
      { skupina: "savna-vrtna-lopa", ime: "savna-interier-garderoba" },
      { skupina: "savna-vrtna-lopa", ime: "savna-interier-savna" },
      { skupina: "savna-vrtna-lopa", ime: "savna-interier-pocitek" },
    ],
    naslovnica: { skupina: "savna-vrtna-lopa", ime: "savna-koncana-lopa" },
    imageAlt:
      "Dokončana vrtna lopa za zunanjo savno z macesnovo prezračevalno fasado in pokritim vhodom",
    placeholder: false,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Naslovna fotografija projekta — iz lastne skupine ali po sklicu iz druge. */
export function naslovnaFoto(p: Project) {
  if (p.naslovnica) return fotoPoImenu(p.naslovnica.skupina, p.naslovnica.ime);
  return p.fotoSkupina ? heroFoto(p.fotoSkupina) : undefined;
}

/** Načrt ali shema projekta, če jo ima. */
export function projektShema(p: Project) {
  if (!p.fotoSkupina || !p.shema) return undefined;
  return fotoPoImenu(p.fotoSkupina, p.shema);
}

/** Galerija projekta — po meri, sicer skupina brez naslovnice in načrta. */
export function projektGalerija(p: Project) {
  if (p.galerija) {
    return p.galerija
      .map((g) => fotoPoImenu(g.skupina, g.ime))
      .filter((f): f is NonNullable<typeof f> => Boolean(f));
  }
  if (!p.fotoSkupina) return [];
  const naslovna = naslovnaFoto(p);
  const shema = projektShema(p);
  return fotoZa(p.fotoSkupina).filter(
    (f) => f.base !== naslovna?.base && f.base !== shema?.base,
  );
}
