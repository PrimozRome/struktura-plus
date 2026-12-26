/**
 * CLOUDFLARE TURNSTILE — zaščita obrazca pred boti
 *
 * Zakaj okoljski spremenljivki in ne zapis v kodi: skrivni ključ v repozitorij
 * ne sodi, javni site key pa stoji ob njem, da sta oba na istem mestu in ju je
 * mogoče zamenjati brez nove objave. (Merilni ID za Analytics je v `analitika.ts`
 * zapisan v kodi iz nasprotnega razloga — tam ni skrivnosti in ne sme tiho
 * ostati prazen. Tu prazen ključ ne more biti tih, glej spodaj.)
 *
 * Nastavi ju na Vercelu pod Settings → Environment Variables, za krajevni
 * razvoj pa v .env.local:
 *   TURNSTILE_SITE_KEY    — javni, pride v HTML strani
 *   TURNSTILE_SECRET_KEY  — skrivni, ostane na strežniku
 *
 * Kadar ni nastavljen noben, je preverjanje izklopljeno in obrazec deluje kot
 * prej — tako `next dev` teče brez ključev. Kadar je nastavljen samo eden, je
 * nastavitev pomanjkljiva in obrazec oddajo zavrne. To je namerno glasno:
 * tiho prepuščanje botov je slabše od vidne napake, ki jo opaziš ob prvem
 * preizkusu.
 *
 * Skrivnega ključa ne beremo v modulu, ampak šele v funkciji, da ga ni v
 * nobenem izvozu in ga noben uvoz ne more po nesreči odnesti v brskalnik.
 */

export const TURNSTILE_SITE_KEY = process.env.TURNSTILE_SITE_KEY ?? "";

/** Preverjanje teče, kadar je nastavljen vsaj eden od ključev. */
export const turnstileVklopljen = Boolean(
  TURNSTILE_SITE_KEY || process.env.TURNSTILE_SECRET_KEY,
);

const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/**
 * Preveri žeton pri Cloudflaru. Vrne true samo, kadar je preverjanje uspelo
 * ali kadar Turnstile sploh ni nastavljen.
 *
 * Ob napaki omrežja zavrnemo. Razlog: obrazec je zaradi botov dobil več kot sto
 * neželenih oddaj na dan, tiho prepuščanje ob vsakem izpadu pa bi to luknjo
 * pustilo odprto. Sporočilo o napaki zato vsebuje telefonsko številko, da
 * povpraševanje ne obvisi.
 *
 * V dnevnik ne gre nič — ne žeton, ne naslov IP, ne vsebina obrazca.
 */
export async function preveriTurnstile(zeton: string, ip?: string): Promise<boolean> {
  if (!turnstileVklopljen) return true;

  const skrivnost = process.env.TURNSTILE_SECRET_KEY ?? "";
  if (!skrivnost || !zeton) return false;

  const telo = new URLSearchParams({ secret: skrivnost, response: zeton });
  if (ip) telo.set("remoteip", ip);

  try {
    const odgovor = await fetch(SITEVERIFY, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: telo,
      cache: "no-store",
    });
    if (!odgovor.ok) return false;
    const izid = (await odgovor.json()) as { success?: boolean };
    return izid.success === true;
  } catch {
    return false;
  }
}
