# -*- coding: utf-8 -*-
"""
Razporeditev fotografij po storitvenih podstraneh.

Ključ = mapa v public/slike/ IN hkrati slug storitve — heroFoto(slug) in
fotoZa(slug) v images.ts se nanju vežeta, zato se morata ujemati z imeni
datotek v src/content/services/.

Vrednost = seznam parov (ime izvirnika brez .jpg, alt). **Prva v seznamu je
naslovna (hero) fotografija storitve**, ostale gredo v galerijo.

Vir: fotografije naročnika iz oktobra 2026
(~/Documents/STRUKTURA PLUS/SLIKE ZA WEBSITE ORIGINAL).
V .raw-slike so prenesene pomanjšane na 1600 px — to je zgornja meja, ki jo
cevovod sploh uporabi, zato v projektu ni razloga za 585 MB izvirnikov.
Izvirniki v polni ločljivosti ostanejo v Dokumentih.

Alt besedila so pisana po ogledu vsake posamezne fotografije; opisujejo, kaj
je na posnetku, in niso polnila s ključnimi besedami.

IZPUŠČENO NAMENOMA: kovinski-nadstreski-5, -7 in -9 so 3D vizualizacije
(SketchUp), ne posnetki izvedenih del, zato med referencami nimajo kaj iskati.
"""

GROUPS = {
  # --- Terase ---------------------------------------------------------------
  "lesene-terase": [
    # Naslovnica. Ista slika nosi hero domače strani, naslovnico storitvene
    # podstrani in kartico na /storitve, zato stoji tu in ne podvojena drugje.
    ("naslovna-terasa",    "Lesena terasa ob hiši, deloma pokrita z nadstreškom, z razgledom na travnik in hribe"),
    ("lesene-terase-17",   "Velika lesena terasa ob hiši z razgledom na griče"),
    ("lesene-terase-23",   "Nova lesena terasa pred hišo z zelenimi polkni"),
    ("lesene-terase-5",    "Široka lesena terasa na nastavljivih podstavkih pred leseno hišo"),
    # ⚠️ Isti objekt kot wpc-terase-32 in -33 (prej lesene-terase-14 in -15), ki
    #    sta bila prepoznana kot WPC — ista siva hiša, isti jekleni steber, isti
    #    poševni vzorec desk. Material tega posnetka torej ni potrjen, zato alt
    #    ne trdi, da je terasa lesena. Čaka na odločitev naročnika.
    ("lesene-terase-hero", "Velika terasa s poševno položenimi deskami ob zastekljeni hiši"),
    ("lesene-terase-24",   "Terasa ob hiši z vrtno mizo in kamnitim žarom"),
    ("lesene-terase-2",    "Pokrita lesena terasa z lesenim stebrom in razgledom na hribe"),
    ("lesene-terase-7",    "Ozka lesena terasa ob hiši s travnato površino"),
    ("lesene-terase-9",    "Samostoječa lesena ploščad na vrtu"),
    ("lesene-terase-3",    "Terasne deske ob lesenem stebru in macesnovi fasadi"),
    ("lesene-terase-25",   "Detajl stika terasnih desk in navpične obloge v istem tonu"),
    ("lesene-terase-18",   "Ozek terasni pas ob steni hiše"),
    ("lesene-terase-10",   "Vrtna pot iz betonskih plošč in lesenih vložkov v prodnatem pasu"),
    ("lesene-terase-11",   "Pot iz plošč in lesa ob robu lesene terase"),
    ("lesene-terase-6",    "Polaganje terasnih desk ob hiši"),
    ("lesene-terase-20",   "Dvignjena terasna ploščad med polaganjem desk"),
    ("lesene-terase-19",   "Leseni nosilci podkonstrukcije terase na pobočju"),
    ("lesene-terase-21",   "Podkonstrukcija dvignjene terase pod zaščitno folijo"),
  ],
  "wpc-terase": [
    ("wpc-terase-hero", "WPC terasa ob hiši z visokimi gredami in prodnatim pasom"),
    # Prestavljeni iz lesene-terase: naročnik je potrdil, da gre za WPC.
    ("wpc-terase-33",   "WPC terasa z vrtno mizo in stoli ob zastekljeni fasadi"),
    ("wpc-terase-32",   "L-oblikovana WPC terasa ob sivi hiši s prodnatim robom"),
    ("wpc-terase-25",   "Opremljena WPC terasa z jedilno mizo in sedežno garnituro"),
    ("wpc-terase-17",   "Bazenska obloga iz WPC desk z vgrajenimi stopnicami"),
    ("wpc-terase-19",   "L-oblikovana WPC terasa s stopnico pred temno obloženo hišo"),
    ("wpc-terase-9",    "WPC terasa pod lesenim nadstreškom z zavesami"),
    ("wpc-terase-2",    "Terakotna WPC terasa s temno obrobo ob opečnem stebru"),
    ("wpc-terase-15",   "Pokrita WPC terasa pod napuščem strehe"),
    ("wpc-terase-11",   "WPC terasa pod kovinskim nadstreškom ob hiši"),
    ("wpc-terase-12",   "WPC terasa v dveh odtenkih pod nadstreškom"),
    ("wpc-terase-27",   "WPC terasa ob hiši s kamnito oblogo in cvetjem"),
    ("wpc-terase-29",   "Temno rjava WPC terasa ob zastekljeni fasadi"),
    ("wpc-terase-22",   "Velika WPC terasa na dvorišču med hišama"),
    ("wpc-terase-23",   "WPC terasa s senčnikom ob temni ograji"),
    ("wpc-terase-30",   "WPC terasa z visokimi gredami in peskovnikom"),
    ("wpc-terase-18",   "WPC obloga bazena z dostopnimi vrati med okrasnimi travami"),
    ("wpc-terase-24",   "WPC stopnice do dvignjene terase s pregrado"),
    ("wpc-terase-31",   "WPC stopnice in pot ob hiši s prodnatim robom"),
    ("wpc-terase-4",    "WPC terasa pod senčnikom z jeklenično ograjo"),
    ("wpc-terase-14",   "Položene WPC deske ob steni hiše"),
  ],

  # --- Nadstreški -----------------------------------------------------------
  "nadstreski-za-avto": [
    ("nadstresek-za-avto-hero", "Leseni nadstrešek za avto s križno opaženo stranico in ravno streho"),
    ("nadstresek-za-avto-2",    "Križna lesena konstrukcija nadstreška za avto"),
    ("nadstresek-za-avto-3",    "Osvetljen leseni nadstrešek za avto v večernem času"),
  ],
  "leseni-nadstreski": [
    ("leseni-nadstreski-hero", "Leseni nadstrešek s poševnimi oporniki in opaženim stropom"),
    ("leseni-nadstreski-1",    "Pokrit prostor za sedenje z leseno letveno steno in mizo"),
    ("leseni-nadstreski-3",    "Leseni nadstrešek z letveno pregrado in opaženim stropom"),
    ("leseni-nadstreski-7",    "Dokončan leseni nadstrešek z opaženim stropom in kleparsko obrobo"),
    ("leseni-nadstreski-2",    "Nadstrešek z vodoravno letveno steno ob tlakovani poti"),
    ("leseni-nadstreski-11",   "Nadstrešek na lesenih stebrih ob hiši z razgledom"),
    ("leseni-nadstreski-14",   "Nadstrešek s temno prosojno kritino na oranžni hiši"),
    ("leseni-nadstreski-8",    "Nadstrešek na lesenih stebrih nad odprto teraso"),
    ("leseni-nadstreski-13",   "Pogled izpod nadstreška na opažen strop in nosilec"),
    ("leseni-nadstreski-6",    "Konstrukcija lesenega nadstreška s stebri in legami"),
    ("leseni-nadstreski-4",    "Postavljanje lesenega nadstreška ob rdeči hiši"),
    ("leseni-nadstreski-5",    "Lege nadstreška pod prosojno kritino med montažo"),
  ],
  "kovinski-nadstreski": [
    ("kovinski-nadstreski-hero", "Nadstrešek za avto s kovinskimi stebri in lesenim opažem stropa"),
    ("kovinski-nadstreski-2",    "Samostoječ dvojni nadstrešek s kovinsko konstrukcijo nad dovozom"),
    ("kovinski-nadstreski-6",    "Kovinska pergola nad leseno teraso ob sodobni hiši"),
    ("kovinski-nadstreski-10",   "Nadstrešek nad teraso s kovinsko ograjo z vodoravnimi letvami"),
    ("kovinski-nadstreski-1",    "Pokrit vhod z leseno oblogo in kovinsko letveno steno pozimi"),
  ],
  "lesene-pergole": [
    ("lesene-pergole-hero", "Vrtna pergola iz temno lazuriranega lesa z odprtimi legami"),
    ("lesene-pergole-3",    "Lesena pergola s prosojno kritino nad vrtno mizo"),
  ],

  # --- Ograje ---------------------------------------------------------------
  "lesene-ograje": [
    ("lesene-ograje-hero", "Visoka lesena pregradna stena iz macesnovih letev ob dovozu"),
    ("lesene-ograje-1",    "Lesena ograja z vodoravnimi letvami različnih razmikov"),
    ("lesene-ograje-7",    "Navpična lesena pregrada za zasebnost ob vhodu v hišo"),
    ("lesene-ograje-13",   "Lesena ograja ob betonskih stopnicah in dvignjeni terasi"),
    ("lesene-ograje-11",   "Lesena ograja ob zunanjih stopnicah stanovanjske hiše"),
    ("lesene-ograje-12",   "Ograja iz navpičnih letev ob stopnišču in terasi"),
    ("lesene-ograje-8",    "Skobljane macesnove letve v delavnici pred montažo ograje"),
  ],
  "balkonske-ograje": [
    ("balkonske-ograje-hero", "Zaobljena balkonska ograja z navpičnimi lesenimi letvami"),
    ("balkonske-ograje-1",    "Balkonski ograji z vodoravnimi letvami na rumeni fasadi"),
    ("balkonske-ograje-2",    "Balkonski ograji v dveh nadstropjih z navpičnimi letvami"),
    ("balkonske-ograje-5",    "Zaobljen balkon z navpično leseno ograjo ob smrekah"),
    ("balkonske-ograje-10",   "Velika balkonska terasa na kamnitih stebrih z leseno oblogo in ograjo"),
    ("balkonske-ograje-9",    "Balkonska ograja z vodoravnimi letvami pod čelom strehe"),
    ("balkonske-ograje-11",   "Manjši balkon z vodoravno leseno ograjo na hiši z leseno čelno steno"),
    ("balkonske-ograje-7",    "Steklena balkonska ograja s kovinskim okvirjem na sodobni hiši"),
    ("balkonske-ograje-3",    "Starejša lesena balkonska ograja z rezljanimi letvami"),
  ],
  "wpc-ograje": [
    ("wpc-ograje-hero", "Svetla WPC panelna ograja na podporni kamniti steni"),
    ("wpc-ograje-6",    "Temno rjava WPC panelna ograja s kovinskimi stebri na vrtu"),
    ("wpc-ograje-1",    "Zaobljen balkon z navpično WPC ograjo"),
    ("wpc-ograje-2",    "WPC balkonska ograja pod leseno čelno steno"),
    ("wpc-ograje-12",   "Terasna ograja iz WPC desk z enakomernimi razmiki"),
    ("wpc-ograje-9",    "Dolga WPC panelna ograja ob cesti"),
    ("wpc-ograje-5",    "WPC ograja z vodoravnimi letvami pod belim čelom strehe"),
    ("wpc-ograje-11",   "Balkonska WPC ograja z vodoravnimi letvami"),
    ("wpc-ograje-7",    "WPC ograja ob prodnatem pasu"),
  ],

  # --- Fasade in opaži ------------------------------------------------------
  "lesene-fasade": [
    ("lesene-fasade-hero", "Lesena fasada iz macesna na čelni steni z okroglim oknom"),
    ("lesene-fasade-15",   "Nova hiša z navpično macesnovo fasado in oranžnimi vhodnimi vrati"),
    ("lesene-fasade-21",   "Čelna stena, v celoti obložena z ožganim lesom"),
    ("lesene-fasade-19",   "Dolg objekt s temno leseno fasado in trakastim oknom"),
    ("lesene-fasade-7",    "Vogal hiše z macesnovo fasado in nadstreškom z diagonalno oporo"),
    ("lesene-fasade-5",    "Lesena fasada in nosilni stebri na hiši med gradnjo"),
    ("lesene-fasade-24",   "Lesena drvarnica z macesnovo oblogo in križnimi opornicami"),
    ("lesene-fasade-20",   "Fasada iz ožganega lesa s trakastim oknom nad dolino"),
    ("lesene-fasade-22",   "Objekt z ožgano leseno fasado in velikim vogalnim zastekljenjem"),
    ("lesene-fasade-9",    "Čelna stena z lesenim opažem napušča in temno obrobo"),
    ("lesene-fasade-23",   "Posivela macesnova fasada na čelni steni z lesenim napuščem"),
    ("lesene-fasade-31",   "Previsno nadstropje z vodoravno macesnovo oblogo med gradnjo"),
    ("lesene-fasade-25",   "Drvarnica z macesnovo fasado in ravno streho"),
    ("lesene-fasade-18",   "Sodobna hiša z leseno oblogo nadstropja in nadstreškom"),
    ("lesene-fasade-16",   "Navpična lesena fasada z okni v zaključni fazi"),
    ("lesene-fasade-17",   "Lesena obloga pokritega vhoda z oknom in vrati"),
    ("lesene-fasade-13",   "Detajl macesnove okenske police in navpične fasadne obloge"),
    ("lesene-fasade-3",    "Detajl macesnove fasadne obloge ob napušču"),
    ("lesene-fasade-14",   "Vgradnja okroglega okna v leseno oblogo čelne stene"),
    ("lesene-fasade-27",   "Temna letvena obloga na fasadi nadstropja"),
    ("lesene-fasade-28",   "Vogal hiše s temno letveno oblogo pod napuščem"),
    ("lesene-fasade-30",   "Temna letvena obloga ob oknu na ometani fasadi"),
    ("lesene-fasade-26",   "Svetla fasadna obloga in terasne deske v istem tonu"),
    # Montaža fasade na gozdnem objektu, oktober 2026. Posnetka sta točno 4/3,
    # kolikor je razmerje galerije, zato ju obrez ne odreže.
    ("lesene-fasade-montaza-3", "Navpična lesena fasada na objektu v gozdu med montažo, desno še neobložena stena z vetrno zaporo in letvami"),
    ("lesene-fasade-montaza-5", "Pokrita terasa lesenega objekta med gradnjo, vgrajena vrata in okno ter delno obložena stena"),
  ],
  "wpc-fasade": [
    ("wpc-fasade-hero", "Rjava WPC fasadna obloga na nadstropju s trakastim oknom"),
    ("wpc-fasade-3",    "WPC fasada z vgrajenimi vrati in ravno streho"),
    ("wpc-fasade-2",    "Vogal objekta z vodoravno WPC fasadno oblogo"),
  ],
  "leseni-stropi-opazi": [
    ("stropi-opazi-hero", "Mansardni strop, obložen s smrekovimi deskami, s strešnima oknoma"),
    ("stropi-opazi-1",    "Lesen opaž napušča pod globokim previsom strehe"),
    ("stropi-opazi-9",    "Opaž mansardnega stropa, speljan po obeh strešnih ploskvah do slemena"),
    ("stropi-opazi-6",    "Notranji leseni strop z vgrajeno svetlobno linijo"),
    ("stropi-opazi-2",    "Vogalni detajl lesenega opaža napušča s temno obrobo"),
  ],

  # --- Strehe ---------------------------------------------------------------
  "krovstvo-kleparstvo": [
    ("krovstvo-kleparstvo-hero", "Polaganje strešnikov na novo ostrešje v fazi gradnje"),
    ("krovstvo-kleparstvo-5",    "Hiša z novo streho in strešnimi okni med gradnjo"),
    ("krovstvo-kleparstvo-8",    "Dokončana pločevinasta streha s slemenom"),
    ("krovstvo-kleparstvo-12",   "Dokončana temna strešna kritina na lesenem objektu v gozdu"),
    ("krovstvo-kleparstvo-6",    "Novo ostrešje s strešnimi okni in dimnikom v odru"),
    ("krovstvo-kleparstvo-14",   "Vgradnja dveh strešnih oken v strešno ploskev"),
    ("krovstvo-kleparstvo-13",   "Krovca na novem ostrešju z izolacijskimi ploščami"),
    ("krovstvo-kleparstvo-3",    "Dokončana temno siva streha s slemenom in kapnim robom"),
    ("krovstvo-kleparstvo-2",    "Strešniki, razloženi po letvah pred polaganjem"),
    ("krovstvo-kleparstvo-9",    "Paropropustna folija in kontraletve na strešni ploskvi"),
    ("krovstvo-kleparstvo-11",   "Detajl kapnega roba z obrobo, letvami in lesenim nosilcem"),
    ("krovstvo-kleparstvo-10",   "Kleparska obroba kapnega roba iz temne pločevine"),
    ("krovstvo-kleparstvo-1",    "Kleparsko obrobljena ravna streha nad vhodom v hišo"),
    ("krovstvo-kleparstvo-7",    "Leseni objekt z letvanjem strehe in paropropustno folijo"),
  ],
  "ravne-strehe-epdm": [
    ("ravne-strehe-epdm-hero", "Ravna streha z EPDM membrano na prizidku"),
    ("ravne-strehe-epdm-10",   "Velika ravna streha z EPDM membrano nad dolino"),
    ("ravne-strehe-epdm-9",    "EPDM streha na lesenem vrtnem objektu"),
    ("ravne-strehe-epdm-3",    "EPDM streha z obrobo okoli dimniške tuljave"),
    ("ravne-strehe-epdm-6",    "Zaobljen vogal ravne strehe z EPDM membrano in obrobo"),
    ("ravne-strehe-epdm-1",    "Položena EPDM membrana na veliki ravni strehi"),
    ("ravne-strehe-epdm-7",    "Zaobljen rob EPDM strehe nad vrtom"),
    ("ravne-strehe-epdm-4",    "Rob ravne strehe s kleparsko obrobo in EPDM membrano"),
    ("ravne-strehe-epdm-5",    "Detajl dviga EPDM membrane do robne obrobe"),
  ],

  # --- Vrtni objekti --------------------------------------------------------
  # --- Projekti -----------------------------------------------------------
  # Skupina pripada projektu /projekti/vrtna-lopa-za-savno. Vrstni red je
  # vrstni red galerije: načrt, postavitev CLT, ostrešje in kritina, fasada,
  # dokončana notranjost. Naslovnica projekta ni tu — je posnetek fasade iz
  # skupine lesene-fasade, da ista datoteka ne leži dvakrat na disku.
  "savna-vrtna-lopa": [
    ("savna-nacrt",            "Načrt izvedbe CLT sten in ostrešja vrtne lope s prerezi in 3D pogledom"),
    ("savna-clt-plosce",       "CLT plošče, pripravljene na armiranobetonski plošči pred postavitvijo"),
    ("savna-prva-stena",       "Prva postavljena CLT stena z zatrepom na pripravljeni plošči"),
    ("savna-stene-lega",       "Postavljene CLT stene z montirano slemensko lego"),
    ("savna-meritve",          "Merjenje pred pritrditvijo strešne lege na CLT steno"),
    ("savna-ostresje",         "Montaža špirovcev dvokapnega ostrešja"),
    ("savna-ostresje-vijacenje", "Vijačenje strešnih letev na ostrešju vrtne lope"),
    ("savna-kritina-letve",    "Strešna folija in letve pred polaganjem kritine"),
    ("savna-kritina",          "Dokončana streha vrtne lope med drevesi"),
    ("savna-fasada-folija",    "Vetrna zapora in podkonstrukcija na zatrepni steni pred oblogo"),
    ("savna-fasada-letve",     "Pritrjevanje podkonstrukcije prezračevalne fasade"),
    ("savna-fasada-macesen",   "Macesnova obloga prezračevalne fasade ob oknih"),
    ("savna-koncana-lopa",      "Dokončana vrtna lopa za savno z macesnovo fasado in pokritim vhodom v gozdu"),
    ("savna-vrata-detajl",       "Vhodna vrata iz CLT-ja z lesenim podbojem"),
    ("savna-okno-detajl",        "Leseno okno z obrobo in kapno polico na macesnovi fasadi"),
    ("savna-opaz-notranjost",  "Pritrjevanje notranjega opaža pod ostrešjem"),
    ("savna-interier-garderoba", "Notranjost pred savno z vgrajeno klopjo in temnimi ploščicami"),
    ("savna-interier-savna",   "Dokončana notranjost z vhodom v savno"),
    ("savna-interier-pocitek", "Kotiček za počitek pred savno z ležalnikom in solno svetilko"),
  ],
  # --- Projekt: nadstrešek s teraso (Štajerska, 2026) -----------------------
  # Lastna skupina projekta, ne storitve. Vrstni red tu je kronološki; galerija
  # projekta ga po potrebi prerazporedi zaradi postavitve.
  "nadstresek-terasa": [
    ("nadstresek-terasa-koncana",                "Dokončan nadstrešek s teraso na strehi in ograjo iz WPC desk v odtenku golden teak"),
    ("nadstresek-terasa-odstranitev-nadstreska", "Avtodvigalo dviguje odstranjen star nadstrešek s polikarbonatno kritino na tovornjak"),
    ("nadstresek-terasa-odstranitev-podesta",    "Avtodvigalo dviguje star kovinski podest z lesenimi podnicami in ograjo"),
    ("nadstresek-terasa-odvoz-strehe",           "Avtodvigalo odnaša odstranjeno streho starega nadstreška čez ograjo"),
    ("nadstresek-terasa-konstrukcija-podpore",   "Jeklena konstrukcija na podpornikih ob stopnicah, z izkopanimi temelji v tlaku"),
    ("nadstresek-terasa-konstrukcija-razpon",    "Razpon jeklene konstrukcije nad tlakovanim dvoriščem ob stopnicah v zgornje stanovanje"),
    ("nadstresek-terasa-konstrukcija",           "Nova cinkana jeklena konstrukcija, pritrjena na hišo in podprta s podporniki"),
    ("nadstresek-terasa-epdm",                   "Položena EPDM membrana na strehi nadstreška, obtežena s tlakovci"),
    ("nadstresek-terasa-epdm-mrak",              "Mokra EPDM kritina na strehi nadstreška ob mraku, z razgledom na cesto"),
    ("nadstresek-terasa-ograja-stebricki",       "Postavljeni aluminijasti stebrički ograje na EPDM kritini terase"),
    ("nadstresek-terasa-zakljucna-obroba",       "Dokončan nadstrešek s temno kleparsko obrobo in vidnimi lesenimi legami"),
    ("nadstresek-terasa-strop-opaz",             "Nadstrešek od spodaj z leseno oblogo stropa in temno obrobo, med izvedbo"),
    ("nadstresek-terasa-stopnice-wpc",           "Vgrajevanje WPC podnic na jeklene stopnice ob hiši"),
    ("nadstresek-terasa-pod-stopnicami",         "Leseni ladijski pod na stropu nadstreška in zaprta spodnja stran stopnic"),
    ("nadstresek-terasa-koncana-stran",          "Dokončana terasa z WPC ograjo nad pokritim delom tlakovanega dvorišča"),
    ("nadstresek-terasa-wpc-pod",                "WPC terasa v odtenku golden teak z ograjo in razgledom na vas"),
  ],
  "vrtne-lope-ute-hiske": [
    ("vrtne-lope-hero", "Lesena vrtna hiška z macesnovo oblogo, letveno steno in teraso"),
    ("vrtne-lope-27",   "Lesena vrtna lopa z dvokapno streho in deskastimi vrati"),
    ("vrtne-lope-3",    "Vrtna lopa z veliko odprtino, opaženim stropom in teraso"),
    ("vrtne-lope-26",   "Vrtna hiška z letveno steno in leseno teraso"),
    ("vrtne-lope-20",   "Vrtna hiška z dokončanim ostrešjem in kritino"),
    ("vrtne-lope-5",    "Vrtna lopa s pločevinasto stranico in leseno oblogo"),
    ("vrtne-lope-2",    "Vrtna lopa z navpično leseno oblogo in odprtino za vrata"),
    ("vrtne-lope-25",   "Notranjost vrtne hiške z vidnimi legami in opaženim stropom"),
    ("vrtne-lope-14",   "Ostrešje vrtne hiške z nadstreškom nad vhodom"),
    ("vrtne-lope-11",   "Montaža strešnih leg na vrtni hiški"),
    ("vrtne-lope-10",   "Postavljanje sten vrtne hiške v gozdu"),
    ("vrtne-lope-9",    "Prva stena lesene hiške na betonski plošči v gozdu"),
    ("vrtne-lope-7",    "Pripravljeni stenski elementi vrtne hiške pred postavitvijo"),
    ("vrtne-lope-1",    "Gradnja vrtne lope — stene iz plošč in strešne letve"),
    # Montaža obloge na vrtni hiški v gozdu, oktober 2026. Pokončen posnetek —
    # galerija ga izriše v razmerju 4/3, zato ga obreže na sredinski pas.
    ("vrtne-lope-montaza-4", "Montaža navpične lesene obloge na vrtni hiški, vidne letve, vetrna zapora in zunanja elektro omarica"),
    # Notranjost iste hiške. Izvirnik je pokončen; obrezan je na 4/3 s kadrom
    # višje, ker bi sredinski obrez galerije odrezal prav opažen strop.
    ("vrtne-lope-interier-opaz", "Notranjost vrtne hiške z opaženimi stenami in poševnim stropom ter odprtino v shrambo"),
  ],
  # ZAČASNO: stran Stopnice nima lastnih fotografij. Do takrat sta tu dve, ki
  # res prikazujeta stopnice — gre za isti posnetek kot wpc-terase-31 in -24,
  # le pod imenom, ki se ujema s stranjo. Ko naročnik dostavi posnetke stopnic,
  # ti dve vrstici in datoteki .raw-slike/stopnice-wpc-*.jpg odpadeta.
  "stopnice": [
    ("stopnice-wpc-1", "Zunanje stopnice in pot iz WPC desk ob hiši"),
    ("stopnice-wpc-2", "WPC stopnice do dvignjene terase s pregrado"),
  ],

  "visoke-grede": [
    ("tople-grede-2", "Dve visoki gredi iz vodoravnih macesnovih letev na vrtu"),
    ("tople-grede-1", "Visoka greda iz macesnovih letev med izdelavo"),
    ("tople-grede-3", "Notranjost visoke grede z zaščitno čepasto folijo"),
  ],

  # --- Ne-storitvene skupine (ostajajo s stare strani) ----------------------
  "o-nas": [
    # Naslovna slika strani O nas je ilustracija, ne fotografija: družine
    # naročnika namenoma ne objavljamo s pravimi obrazi.
    ("o-nas-ilustracija", "Ilustracija družine na sprehodu po poti med gozdom in travniki proti sončnemu zahodu"),
    ("o-nas-marko-na-delu", "Marko Pogorevc med gradnjo lesene hiške v gozdu"),
    ("o-nas-marko",   "Marko Pogorevc pri montaži lesenega objekta"),
    ("o-nas-montaza", "Postavljanje sten lesenega objekta v gozdu"),
  ],
}
