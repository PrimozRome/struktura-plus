import { business } from "@/content/business";
import { TURNSTILE_SITE_KEY } from "@/lib/turnstile";

/**
 * CLOUDFLARE TURNSTILE — vmesni del v brskalniku
 *
 * Zakaj je skripta v korenski postavitvi in ne ob obrazcu: na /kontakt pride
 * obiskovalec tudi s klikom v meniju, pri taki navigaciji pa stran izriše
 * router v brskalniku in skripte, ki jih React ustvari med izrisom, se nikoli
 * ne izvedejo. Isto pravilo kot pri pasici za soglasje in pri dogodku o oddanem
 * povpraševanju: `<script>` sodi samo v korensko postavitev.
 *
 * Zakaj MutationObserver in ne poslušalec navigacije: obrazec se v DOM-u pojavi
 * šele, ko ga router izriše, torej nekaj trenutkov za spremembo naslova.
 * Opazovalec ujame natanko ta trenutek, ne glede na to, kako je obiskovalec
 * prišel na stran.
 *
 * Zakaj se Turnstile naloži šele, ko se pokaže obrazec: knjižnica je velika in
 * na drugih straneh je ne potrebujemo. Opazovalec jo naroči, ko prvič zagleda
 * mesto zanjo.
 *
 * Žeton je enkraten. Če strežnik oddajo zavrne, se vrnemo na /kontakt s
 * parametrom napaka in je treba pridobiti novega — zato ob spremembi naslova
 * pripravo ponovimo.
 */

const skripta = `(function () {
  var KLJUC = ${JSON.stringify(TURNSTILE_SITE_KEY)};
  if (!KLJUC) return;

  var API = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__spTurnstile";
  var nalagam = false;
  var pripravljen = false;
  var zadnjiNaslov = location.href;

  function nalozi() {
    if (nalagam) return;
    nalagam = true;
    window.__spTurnstile = function () { pripravljen = true; poglej(); };
    var s = document.createElement("script");
    s.src = API;
    s.async = true;
    s.defer = true;
    document.head.appendChild(s);
  }

  function poglej() {
    /* Sprememba naslova: po zavrnjeni oddaji je žeton porabljen. Naslov
       primerjamo sami, da zgodovine ni treba prestrezati še drugič — to že
       počne skripta za soglasje. */
    if (location.href !== zadnjiNaslov) {
      zadnjiNaslov = location.href;
      if (pripravljen && location.search.indexOf("napaka=") > -1) {
        var star = document.querySelector("[data-sp-turnstile][data-sp-id]");
        if (star) {
          try { window.turnstile.reset(star.getAttribute("data-sp-id")); } catch (e) {}
        }
      }
    }

    var el = document.querySelector("[data-sp-turnstile]:not([data-sp-id])");
    if (!el) return;
    if (!pripravljen) { nalozi(); return; }
    try {
      el.setAttribute("data-sp-id", window.turnstile.render(el, {
        sitekey: KLJUC,
        appearance: "always",
        language: "auto"
      }));
    } catch (e) {}
  }

  function zacni() {
    poglej();
    new MutationObserver(poglej).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", zacni);
  } else {
    zacni();
  }
})();`;

/** Skripta za pripravo gradnika. Sodi v korensko postavitev, nikamor drugam. */
export function TurnstileLoader() {
  if (!TURNSTILE_SITE_KEY) return null;
  return <script dangerouslySetInnerHTML={{ __html: skripta }} />;
}

/**
 * Mesto za gradnik v obrazcu. Višina je rezervirana vnaprej, da se ob prikazu
 * postavitev ne premakne.
 *
 * Brez JavaScripta gradnik ne more izdelati žetona in oddaja ne bo sprejeta.
 * Doslej je obrazec deloval tudi brez njega; ker je to po uvedbi Turnstila
 * izgubljeno, takemu obiskovalcu ponudimo telefon in e-naslov.
 */
export function TurnstilePolje() {
  if (!TURNSTILE_SITE_KEY) return null;
  return (
    <div className="flex flex-col gap-2">
      <div data-sp-turnstile className="min-h-[65px]" />
      <noscript>
        <p className="sp-hint">
          Za oddajo obrazca je potreben vklopljen JavaScript, ker zaščita pred
          neželeno pošto brez njega ne deluje. Brez njega nam pišite na{" "}
          <a href={`mailto:${business.email}`}>{business.email}</a> ali pokličite na{" "}
          <a href={business.phoneHref}>{business.phoneDisplay}</a>.
        </p>
      </noscript>
    </div>
  );
}
