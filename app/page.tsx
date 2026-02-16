"use client";

import { useState } from "react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface Episode {
  emoji: string;
  title: string;
  hook: string;
  bullets: string[];
}

const CZ_OPEN = "\u201E"; // „
const CZ_CLOSE = "\u201C"; // "
const DASH = "\u2014"; // —

const episodes: Episode[] = [
  {
    emoji: "\u{1F914}",
    title: CZ_OPEN + "Bude m\u011B nahrazovat robot?" + CZ_CLOSE + " " + DASH + " Up\u0159\u00EDmn\u00E1 odpov\u011B\u010F",
    hook: "Ot\u00E1zka, kterou si klade \u00FApln\u011B ka\u017Ed\u00FD. Filip vysv\u011Btl\u00ED, co AI opravdu dok\u00E1\u017Ee a co ne.",
    bullets: [
      "Kter\u00E9 pr\u00E1ce se zm\u011Bn\u00ED a kter\u00E9 zmiz\u00ED " + DASH + " konkr\u00E9tn\u011B a bez paniky",
      "Pro\u010D v\u00E1s AI nenahrad\u00ED, ale \u010Dlov\u011Bk s AI ano",
      "Co m\u016F\u017Eete ud\u011Blat u\u017E dnes, abyste z\u016Fstali relevantn\u00ED",
    ],
  },
  {
    emoji: "\u{1F468}\u200D\u{1F469}\u200D\u{1F467}",
    title: "Co \u0159\u00EDct d\u011Btem, kdy\u017E se ptaj\u00ED " + CZ_OPEN + "Pro\u010D se m\u00E1m n\u011Bco u\u010Dit, kdy\u017E to um\u00ED AI?" + CZ_CLOSE,
    hook: "T\u00E9ma, kter\u00E9 tr\u00E1p\u00ED ka\u017Ed\u00E9ho rodi\u010De. Filip jako t\u00E1ta i jako odborn\u00EDk d\u00E1 up\u0159\u00EDmnou odpov\u011B\u010F.",
    bullets: [
      "Pro\u010D klasick\u00E9 vzd\u011Bl\u00E1v\u00E1n\u00ED p\u0159est\u00E1v\u00E1 d\u00E1vat smysl (ale u\u010Den\u00ED ne)",
      "Jak\u00E9 dovednosti budou d\u011Bti opravdu pot\u0159ebovat",
      "Co jako rodi\u010De m\u016F\u017Eeme d\u011Blat u\u017E te\u010F",
    ],
  },
  {
    emoji: "\u{1F680}",
    title: CZ_OPEN + "Za p\u00E1r let bude program\u00E1torem ka\u017Ed\u00FD" + CZ_CLOSE + " " + DASH + " Jak je to mo\u017En\u00E9?",
    hook: "Filip \u0159ekl v\u011Btu, kter\u00E1 se za rok za\u010Dala plnit. Dnes d\u00EDky AI tvo\u0159\u00ED aplikace i neprogramáto\u0159i.",
    bullets: [
      "Co je " + CZ_OPEN + "vibe coding" + CZ_CLOSE + " a pro\u010D d\u00EDky n\u011Bmu m\u016F\u017Ee aplikaci vytvo\u0159it ka\u017Ed\u00FD",
      "Jak dnes lid\u00E9 bez technick\u00E9ho vzd\u011Bl\u00E1n\u00ED stav\u011Bj\u00ED weby a aplikace",
      "Pro\u010D to m\u011Bn\u00ED pravidla hry pro \u00FApln\u011B ka\u017Ed\u00E9ho",
    ],
  },
  {
    emoji: "\u{1F9E0}",
    title: "Zv\u011Bdavost poraz\u00ED diplom " + DASH + " Jak\u00E9 dovednosti budou opravdu d\u016Fle\u017Eit\u00E9?",
    hook: "Kl\u00ED\u010Dov\u00E9 dovednosti budoucnosti nejsou technick\u00E9 " + DASH + " jsou lidsk\u00E9. A to je dobr\u00E1 zpr\u00E1va.",
    bullets: [
      "Pro\u010D je zv\u011Bdavost d\u016Fle\u017Eit\u011Bj\u0161\u00ED ne\u017E jak\u00FDkoli kurz",
      "Schopnost se pt\u00E1t na spr\u00E1vn\u00E9 ot\u00E1zky " + DASH + " to je nov\u00FD superpower",
      "Konkr\u00E9tn\u00ED p\u0159\u00EDklady lid\u00ED, kte\u0159\u00ED se d\u00EDky AI posunuli o level v\u00FD\u0161",
    ],
  },
  {
    emoji: "\u{1F1E8}\u{1F1FF}",
    title: "M\u00E1me v \u010Cesku \u0161anci b\u00FDt v AI sv\u011Btov\u011B nejlep\u0161\u00ED. V\u00E1\u017En\u011B.",
    hook: "Filip objel p\u016Fl sv\u011Bta a v\u0161ude \u0159e\u0161\u00ED to sam\u00E9. To znamen\u00E1, \u017Ee jsme na stejn\u00E9 startovn\u00ED \u010D\u00E1\u0159e.",
    bullets: [
      "Pro\u010D tentokr\u00E1t nejsme pozadu za z\u00E1padem",
      "Co d\u011Blaj\u00ED \u010Ce\u0161i, kter\u00FDm se da\u0159\u00ED s AI usp\u011Bt na sv\u011Btov\u00E9 \u00FArovni",
      "Jak toho m\u016F\u017Ee vyu\u017E\u00EDt ka\u017Ed\u00FD z n\u00E1s",
    ],
  },
  {
    emoji: "\u{1F4F1}",
    title: "AI v ka\u017Edodenn\u00EDm \u017Eivot\u011B " + DASH + " Co u\u017E dnes m\u016F\u017Eete vyu\u017E\u00EDvat",
    hook: "AI nen\u00ED jen ChatGPT. Filip uk\u00E1\u017Ee, jak AI u\u017E dnes pom\u00E1h\u00E1 b\u011B\u017En\u00FDm lidem v ka\u017Edodenn\u00EDm \u017Eivot\u011B.",
    bullets: [
      "Praktick\u00E9 tipy, kter\u00E9 m\u016F\u017Eete zkusit hned po poslechu",
      "Jak si u\u0161et\u0159it hodiny t\u00FDdn\u011B s jednoduch\u00FDmi AI n\u00E1stroji",
      "Pro\u010D se nemus\u00EDte b\u00E1t za\u010D\u00EDt " + DASH + " i kdy\u017E jste " + CZ_OPEN + "netechni\u010Dt\u00ED" + CZ_CLOSE,
    ],
  },
  {
    emoji: "\u{1F4D6}",
    title: "Jak vznikla kniha, kterou \u010Dtou v Koreji, Indii i dal\u0161\u00EDch zem\u00EDch",
    hook: "Osobn\u00ED p\u0159\u00EDb\u011Bh \u010Desk\u00E9ho autora, jeho\u017E kniha o budoucnosti pr\u00E1ce rezonuje po cel\u00E9m sv\u011Bt\u011B.",
    bullets: [
      "Cesta od n\u00E1padu a\u017E po mezin\u00E1rodn\u00ED vyd\u00E1n\u00ED",
      "Co na knize lidi po cel\u00E9m sv\u011Bt\u011B zaujalo nejv\u00EDc",
      "P\u0159\u00EDb\u011Bhy \u010Dten\u00E1\u0159\u016F, kter\u00FDm kniha zm\u011Bnila pohled na pr\u00E1ci",
    ],
  },
  {
    emoji: "\u2753",
    title: CZ_OPEN + "Jsem p\u0159\u00EDli\u0161 star\u00FD/star\u00E1 na AI?" + CZ_CLOSE,
    hook: "Odpov\u011B\u010F je jednozna\u010Dn\u00E1: ne. Filip vysv\u011Btl\u00ED, pro\u010D v\u011Bk nehraje roli a co rozhoduje m\u00EDsto n\u011Bj.",
    bullets: [
      "Pro\u010D lid\u00E9 50+ \u010Dasto zvl\u00E1daj\u00ED AI l\u00E9pe, ne\u017E by \u010Dekali",
      "Co je d\u016Fle\u017Eit\u011Bj\u0161\u00ED ne\u017E technick\u00E9 znalosti",
      "Inspira\u010Dn\u00ED p\u0159\u00EDklady lid\u00ED, kte\u0159\u00ED za\u010Dali " + CZ_OPEN + "pozd\u011B" + CZ_CLOSE + " a dnes jsou na tom l\u00E9pe",
    ],
  },
  {
    emoji: "\u{1F50B}",
    title: "AI a produktivita " + DASH + " Jak d\u011Blat v\u00EDc bez vyho\u0159en\u00ED",
    hook: "AI m\u016F\u017Ee b\u00FDt n\u00E1stroj pro klid, ne pro chaos. Filip uk\u00E1\u017Ee, jak si d\u00EDky AI vy\u0159\u00EDdit pr\u00E1ci efektivn\u011Bji a z\u00EDskat \u010Das zp\u011Bt.",
    bullets: [
      "3 workflow uk\u00E1zky: psan\u00ED, hled\u00E1n\u00ED informac\u00ED, rozhodov\u00E1n\u00ED",
      "Jak delegovat rutinu na AI a soust\u0159edit se na to, co v\u00E1s bav\u00ED",
      "Pro\u010D " + CZ_OPEN + "v\u00EDc AI" + CZ_CLOSE + " neznamen\u00E1 " + CZ_OPEN + "v\u00EDc pr\u00E1ce" + CZ_CLOSE + " " + DASH + " ale naopak",
    ],
  },
  {
    emoji: "\u26A0\uFE0F",
    title: "Kde si lid\u00E9 s AI nejv\u00EDc \u0161kod\u00ED " + DASH + " A jak se tomu vyhnout",
    hook: "Slep\u00E9 kop\u00EDrov\u00E1n\u00ED, halucinace, \u00FAnik dat. Filip pop\u00ED\u0161e nejv\u011Bt\u0161\u00ED pasti a d\u00E1 jednoduch\u00E1 pravidla pro bezpe\u010Dn\u00E9 pou\u017E\u00EDv\u00E1n\u00ED.",
    bullets: [
      "5 nej\u010Dast\u011Bj\u0161\u00EDch chyb, kter\u00E9 d\u011Blaj\u00ED i zku\u0161en\u00ED u\u017Eivatel\u00E9",
      "Jednoduch\u00FD checklist: jak bezpe\u010Dn\u011B sd\u00EDlet data s AI",
      "Kdy AI (ne)v\u011B\u0159it " + DASH + " a jak si odpov\u011B\u010F ov\u011B\u0159it",
    ],
  },
];

const soundbites = [
  "M\u011Bli bychom se p\u0159ipravovat na sv\u011Bt bez program\u00E1tor\u016F, ve kter\u00E9m budou program\u00E1tory \u00FApln\u011B v\u0161ichni.",
  "Objel jsem cel\u00FD sv\u011Bt a v\u0161ude \u0159e\u0161\u00ED to sam\u00E9. To znamen\u00E1 jednu v\u011Bc: jsme v\u0161ichni na stejn\u00E9 startovn\u00ED \u010D\u00E1\u0159e.",
  "Nejd\u016Fle\u017Eit\u011Bj\u0161\u00ED dovednost budoucnosti nen\u00ED programov\u00E1n\u00ED. Je to zv\u011Bdavost.",
  "Nemus\u00EDte b\u00FDt techni\u010Dt\u00ED. Sta\u010D\u00ED b\u00FDt zv\u011Bdav\u00ED.",
];

interface FactItem {
  icon: string;
  label: string;
  value: string;
}

const facts: FactItem[] = [
  { icon: "\u{1F4D6}", label: "Bestseller", value: "25 000+ prodan\u00FDch v\u00FDtisk\u016F" },
  { icon: "\u{1F30D}", label: "Mezin\u00E1rodn\u00ED vyd\u00E1n\u00ED", value: "Ji\u017En\u00ED Korea, Indie, Bulharsko a dal\u0161\u00ED" },
  { icon: "\u{1F465}", label: "Dosah", value: "Des\u00EDtky tis\u00EDc pro\u0161kolen\u00FDch lid\u00ED ro\u010Dn\u011B" },
  { icon: "\u{1F3A4}", label: "P\u0159edn\u00E1\u0161ky", value: "Sr\u00ED Lanka, Austr\u00E1lie, Amerika\u2026" },
  { icon: "\u{1F680}", label: "Projekty", value: "Digiskills \u00B7 Aibility \u00B7 nowork.ai" },
  { icon: "\u{1F4DA}", label: "Druh\u00E1 kniha", value: "HOT: Jak usp\u011Bt v digit\u00E1ln\u00EDm sv\u011Bt\u011B" },
];

interface WhyItem {
  icon: string;
  title: string;
  desc: string;
}

const whyFilip: WhyItem[] = [
  {
    icon: "\u{1F5E3}\uFE0F",
    title: "Mluv\u00ED srozumiteln\u011B",
    desc: "AI vysv\u011Btluje tak, \u017Ee to pochop\u00ED ka\u017Ed\u00FD " + DASH + " \u017E\u00E1dn\u00FD technick\u00FD \u017Eargon.",
  },
  {
    icon: "\u{1F4A1}",
    title: "M\u00E1 re\u00E1ln\u00E9 p\u0159\u00EDb\u011Bhy",
    desc: "Ka\u017Ed\u00FD den vid\u00ED, jak AI m\u011Bn\u00ED \u017Eivoty lid\u00ED " + DASH + " m\u00E1 stovky konkr\u00E9tn\u00EDch p\u0159\u00EDklad\u016F.",
  },
  {
    icon: "\u{1F30D}",
    title: "Glob\u00E1ln\u00ED perspektiva",
    desc: "V\u00ED, co se d\u011Bje v AI po cel\u00E9m sv\u011Bt\u011B " + DASH + " a jak na tom jsme v \u010Cesku.",
  },
  {
    icon: "\u{1F381}",
    title: "Konkr\u00E9tn\u00ED hodnota pro poslucha\u010De",
    desc: "Dod\u00E1 checklisty a n\u00E1vody, co si poslucha\u010D nastav\u00ED za 60\u00A0minut, 7\u00A0dn\u00ED i 30\u00A0dn\u00ED.",
  },
  {
    icon: "\u{1F91D}",
    title: "Recipro\u010Dn\u00ED vizibilita",
    desc: "Filip aktivn\u011B sd\u00EDl\u00ED epizody na sv\u00FDch kan\u00E1lech " + DASH + " des\u00EDtky tis\u00EDc sleduj\u00EDc\u00EDch na LinkedIn a soci\u00E1ln\u00EDch s\u00EDt\u00EDch.",
  },
];

const reactiveTopics: string[] = [
  "\u{1F4F0} Novinky od velk\u00FDch firem (Google, OpenAI, Apple\u2026)",
  "\u{1F468}\u200D\u{1F469}\u200D\u{1F467} AI ve \u0161kol\u00E1ch " + DASH + " zakazovat, nebo u\u010Dit?",
  "\u{1F4BC} Zm\u011Bny na trhu pr\u00E1ce " + DASH + " kter\u00E9 profese rostou a kter\u00E9 miz\u00ED?",
  "\u{1F1E8}\u{1F1FF} Jak si stoj\u00ED \u010Cesko ve srovn\u00E1n\u00ED se sv\u011Btem?",
];

const practicalInfo: string[][] = [
  ["D\u00E9lka rozhovoru", "Ide\u00E1ln\u011B 45\u201375 minut, p\u0159izp\u016Fsob\u00ED se form\u00E1tu"],
  ["Form\u00E1t", "Osobn\u011B i online (Zoom, Google Meet, Riverside\u2026)"],
  ["Jazyk", "\u010Cesky i anglicky"],
  ["P\u0159\u00EDprava", "Sta\u010D\u00ED t\u00E9ma a p\u00E1r ot\u00E1zek p\u0159edem " + DASH + " Filip je zvykl\u00FD na \u017Eiv\u00E9 rozhovory"],
  ["Recipro\u010Dn\u00ED promo", "Filip sd\u00EDl\u00ED epizodu na sv\u00FDch kan\u00E1lech (LinkedIn, soci\u00E1ln\u00ED s\u00EDt\u011B " + DASH + " des\u00EDtky tis\u00EDc sleduj\u00EDc\u00EDch)"],
  ["Materi\u00E1ly pro poslucha\u010De", "Checklisty a n\u00E1vody " + DASH + " co si nastavit za 60 min / 7 dn\u00ED / 30 dn\u00ED"],
];

/* ------------------------------------------------------------------ */
/*  Components                                                         */
/* ------------------------------------------------------------------ */

function EpisodeCard({ episode }: { episode: Episode }) {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className="card-hover w-full cursor-pointer rounded-2xl border border-white/5 bg-surface p-6 text-left transition-colors hover:border-accent/20"
    >
      <div className="flex items-start gap-4">
        <span className="text-3xl leading-none">{episode.emoji}</span>
        <div className="flex-1">
          <h3 className="text-lg font-semibold leading-snug text-foreground">
            {episode.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {episode.hook}
          </p>
          {open && (
            <ul className="mt-4 space-y-2">
              {episode.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2 text-sm text-foreground/80"
                >
                  <span className="mt-1 text-accent">{"\u2022"}</span>
                  {b}
                </li>
              ))}
            </ul>
          )}
          <span className="mt-3 inline-block text-xs font-medium text-accent">
            {open ? "Skr\u00FDt detail \u2191" : "Zobrazit detail \u2193"}
          </span>
        </div>
      </div>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* HERO */}
      <header className="relative overflow-hidden pb-16 pt-20 md:pb-24 md:pt-32">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <p className="mb-4 text-sm font-semibold tracking-widest text-accent uppercase">
            Podcast Guest Kit
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            <span className="gradient-text">Filip D{"\u0159\u00ED"}malka</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            {"Expert na AI, autor bestselleru "}
            <strong className="text-foreground">{"Budoucnost nepr\u00E1ce"}</strong>
            {" a \u010Dlov\u011Bk, kter\u00FD srozumiteln\u011B vysv\u011Btl\u00ED, co um\u011Bl\u00E1 inteligence znamen\u00E1 pro b\u011B\u017En\u00FD \u017Eivot ka\u017Ed\u00E9ho z\u00A0n\u00E1s."}
          </p>
          <a
            href="#kontakt"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-dark hover:shadow-xl hover:shadow-accent/30"
          >
            {"Pozvat do podcastu \u2192"}
          </a>
        </div>
      </header>

      <div className="divider-gradient mx-auto max-w-3xl" />

      {/* FACTS */}
      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-3xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((f) => (
            <div
              key={f.label}
              className="rounded-2xl border border-white/5 bg-surface p-5"
            >
              <span className="text-2xl">{f.icon}</span>
              <p className="mt-2 text-xs font-semibold tracking-wider text-accent uppercase">
                {f.label}
              </p>
              <p className="mt-1 text-base font-medium text-foreground">
                {f.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="divider-gradient mx-auto max-w-3xl" />

      {/* WHO IS FILIP */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl font-bold md:text-3xl">
            {"\u{1F44B} Kdo je Filip?"}
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
            <p>
              {"Filip D\u0159\u00EDmalka napsal knihu "}
              <strong className="text-foreground">{"Budoucnost nepr\u00E1ce"}</strong>
              {", kter\u00E1 se stala nejprod\u00E1van\u011Bj\u0161\u00ED \u010Deskou knihou o\u00A0um\u011Bl\u00E9 inteligenci (p\u0159es 25\u00A0000 prodan\u00FDch v\u00FDtisk\u016F). Kniha vych\u00E1z\u00ED po cel\u00E9m sv\u011Bt\u011B \u2014\u00A0v\u00A0Ji\u017En\u00ED Koreji, Indii, Bulharsku a dal\u0161\u00EDch zem\u00EDch. Je tak\u00E9 autorem knihy "}
              <strong className="text-foreground">{"HOT: Jak usp\u011Bt v\u00A0digit\u00E1ln\u00EDm sv\u011Bt\u011B"}</strong>
              {"."}
            </p>
            <p>
              {"Stoj\u00ED za projekty "}
              <strong className="text-foreground">{"Digiskills"}</strong>
              {", "}
              <strong className="text-foreground">{"Aibility"}</strong>
              {" a\u00A0"}
              <strong className="text-foreground">{"nowork.ai"}</strong>
              {" \u2014\u00A0ka\u017Ed\u00FD den pom\u00E1h\u00E1 firm\u00E1m i\u00A0jednotlivc\u016Fm pochopit, jak um\u011Bl\u00E1 inteligence m\u011Bn\u00ED sv\u011Bt pr\u00E1ce a\u00A0co s\u00A0t\u00EDm m\u016F\u017Eeme d\u011Blat. Nen\u00ED to teoretik \u2014\u00A0jeho firmami ka\u017Edoro\u010Dn\u011B projdou "}
              <strong className="text-foreground">
                {"des\u00EDtky tis\u00EDc lid\u00ED"}
              </strong>
              {", kte\u0159\u00ED se u\u010D\u00ED pracovat s\u00A0AI v\u00A0praxi."}
            </p>
            <p>
              {"Objel s\u00A0p\u0159edn\u00E1\u0161kami p\u016Fl sv\u011Bta (Sr\u00ED Lanka, Austr\u00E1lie, Amerika\u2026) a zjistil jednu d\u016Fle\u017Eitou v\u011Bc: "}
              <strong className="text-foreground">
                {"v\u0161ude na sv\u011Bt\u011B \u0159e\u0161\u00ED lid\u00E9 \u00FApln\u011B to sam\u00E9."}
              </strong>
            </p>
          </div>
        </div>
      </section>

      <div className="divider-gradient mx-auto max-w-3xl" />

      {/* WHY FILIP */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl font-bold md:text-3xl">
            {"\u{1F3AF} Pro\u010D je Filip skv\u011Bl\u00FD host?"}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyFilip.map((item) => (
              <div
                key={item.title}
                className="glow rounded-2xl border border-white/5 bg-surface p-6 text-center"
              >
                <span className="text-3xl">{item.icon}</span>
                <h3 className="mt-3 text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider-gradient mx-auto max-w-3xl" />

      {/* EPISODE IDEAS */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl font-bold md:text-3xl">
            {"\u{1F3AC} N\u00E1m\u011Bty na epizody"}
          </h2>
          <p className="mt-3 text-muted">
            {"T\u00E9mata, kter\u00E1 zaujmou i\u00A0poslucha\u010De, kte\u0159\u00ED o\u00A0AI skoro nesly\u0161eli. Ka\u017Ed\u00FD n\u00E1m\u011Bt je postaven\u00FD tak, aby si poslucha\u010D odnesl konkr\u00E9tn\u00ED hodnotu \u2014\u00A0v\u011Bci, kter\u00E9 m\u016F\u017Ee vyu\u017E\u00EDt hned. Klikn\u011Bte pro detail."}
          </p>
          <div className="mt-8 grid gap-4">
            {episodes.map((ep) => (
              <EpisodeCard key={ep.title} episode={ep} />
            ))}
          </div>
        </div>
      </section>

      <div className="divider-gradient mx-auto max-w-3xl" />

      {/* SOUNDBITES */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl font-bold md:text-3xl">
            {"\u{1F4AC} V\u011Bty, kter\u00E9 zaujmou poslucha\u010De"}
          </h2>
          <div className="mt-8 space-y-4">
            {soundbites.map((sb) => (
              <blockquote
                key={sb}
                className="rounded-xl border-l-4 border-accent bg-surface py-4 pr-6 pl-6 text-base leading-relaxed text-foreground/90 italic"
              >
                {"\u201E" + sb + "\u201C"}
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <div className="divider-gradient mx-auto max-w-3xl" />

      {/* REACTIVE TOPICS */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl font-bold md:text-3xl">
            {"\u26A1 Aktu\u00E1ln\u00ED t\u00E9mata, na kter\u00E1 Filip reaguje"}
          </h2>
          <p className="mt-3 text-muted">
            {"Filip pravideln\u011B komentuje d\u011Bn\u00ED v\u00A0AI sv\u011Bt\u011B srozumitelnou formou."}
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {reactiveTopics.map((item) => (
              <div
                key={item}
                className="rounded-xl border border-white/5 bg-surface px-5 py-4 text-sm text-foreground/80"
              >
                {item}
              </div>
            ))}
          </div>

          {/* Sample media */}
          <div className="mt-10 rounded-2xl border border-white/5 bg-surface-light p-6">
            <h3 className="text-sm font-semibold tracking-wider text-accent uppercase">
              {"Uk\u00E1zky v\u00FDstup\u016F"}
            </h3>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted">
              <p>
                {"Reakce na v\u00FDrok CEO Nvidia, \u017Ee se d\u011Bti nebudou muset u\u010Dit programovat. Filip sv\u016Fj koment\u00E1\u0159 zakon\u010Dil v\u011Btou, kter\u00E1 se za\u00A0rok uk\u00E1zala jako prorock\u00E1. "}
                <a
                  href="https://archiv.hn.cz/c1-67303260-jak-uspet-ve-svete-umele-inteligence-naucte-sebe-i-deti-ctyri-klicove-schopnosti"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent hover:underline"
                >
                  {"\u{1F517} Hospod\u00E1\u0159sk\u00E9 noviny \u2192"}
                </a>
              </p>
              <p>
                {"Praktick\u00FD rozbor nov\u00E9ho modelu GPT\u00A05 \u2014 ne oslavy, ale konkr\u00E9tn\u00ED dopady na b\u011B\u017En\u00E9 u\u017Eivatele. "}
                <a
                  href="https://www.linkedin.com/posts/drimalka_n%C4%9Bkolik-pozn%C3%A1mek-k-nov%C3%A9mu-modelu-gpt-5-activity-7360948983382331394-YvvJ"
            target="_blank"
            rel="noopener noreferrer"
                  className="font-medium text-accent hover:underline"
                >
                  {"\u{1F517} LinkedIn \u2192"}
                </a>
              </p>
              <p>
                {"Pr\u016Fzkum AImpact pro WIRED.cz: jak AI ti\u0161e rozd\u011Bluje \u010Desk\u00FD pracovn\u00ED trh na dva paraleln\u00ED sv\u011Bty. "}
                <a
                  href="https://www.wired.cz/clanky/paralelni-svety-jak-ai-tise-rozdeluje-cesky-pracovni-trh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent hover:underline"
                >
                  {"\u{1F517} WIRED.cz \u2192"}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="divider-gradient mx-auto max-w-3xl" />

      {/* PRACTICAL INFO */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl font-bold md:text-3xl">
            {"\u{1F4CB} Praktick\u00E9 info pro moder\u00E1tory"}
          </h2>
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/5">
            {practicalInfo.map(([label, value], i) => (
              <div
                key={label}
                className={`flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:gap-6 ${
                  i % 2 === 0 ? "bg-surface" : "bg-surface-light"
                }`}
              >
                <span className="w-44 shrink-0 text-sm font-semibold text-accent">
                  {label}
                </span>
                <span className="text-sm text-foreground/80">{value}</span>
              </div>
            ))}
          </div>

          {/* Copyable bio */}
          <div className="mt-8 rounded-2xl border border-accent/20 bg-surface p-6">
            <h3 className="text-sm font-semibold tracking-wider text-accent uppercase">
              {"Bio ke zkop\u00EDrov\u00E1n\u00ED"}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-foreground/80">
              {"Filip D\u0159\u00EDmalka je expert na AI, autor bestselleru Budoucnost nepr\u00E1ce (25\u00A0000+ prodan\u00FDch v\u00FDtisk\u016F, vyd\u00E1no v\u00A0n\u011Bkolika zem\u00EDch) a\u00A0knihy HOT: Jak usp\u011Bt v\u00A0digit\u00E1ln\u00EDm sv\u011Bt\u011B. Zakladatel projekt\u016F Digiskills, Aibility a\u00A0nowork.ai. Pom\u00E1h\u00E1 firm\u00E1m i\u00A0jednotlivc\u016Fm pochopit, jak AI m\u011Bn\u00ED sv\u011Bt pr\u00E1ce."}
            </p>
          </div>
        </div>
      </section>

      <div className="divider-gradient mx-auto max-w-3xl" />

      {/* CTA / CONTACT */}
      <section id="kontakt" className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="glow rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/10 to-surface p-8 text-center md:p-12">
            <h2 className="text-2xl font-bold md:text-3xl">
              {"\u{1F4E9} Chcete Filipa pozvat do podcastu?"}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-muted">
              {"Ozv\u011Bte se n\u00E1m \u2014 obvykle odpov\u00EDd\u00E1me do 24 hodin. T\u011B\u0161\u00EDme se na spolupr\u00E1ci!"}
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="mailto:hana.fialkova@ef1.cz"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-dark hover:shadow-xl"
              >
                {"\u{1F4E7} Napsat email"}
          </a>
          <a
                href="https://www.linkedin.com/in/drimalka/"
            target="_blank"
            rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-8 py-3.5 text-sm font-semibold text-foreground transition-all hover:border-accent/30 hover:bg-surface"
              >
                {"LinkedIn profil \u2192"}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
              <span>{"\u{1F4E7} hana.fialkova@ef1.cz"}</span>
              <span>{"\u{1F310} drimalka.com"}</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-8 text-center text-xs text-muted">
        <p>
          {"\u00A9 "}
          {new Date().getFullYear()}
          {" Filip D\u0159\u00EDmalka \u00B7 Podcast Guest Kit"}
        </p>
      </footer>
    </div>
  );
}
