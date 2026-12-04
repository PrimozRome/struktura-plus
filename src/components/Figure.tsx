import type { Foto } from "@/content/images";
import { clsx } from "@/lib/clsx";

const ratios: Record<string, string> = {
  "4/3": "aspect-[4/3]",
  "3/4": "aspect-[3/4]",
  "2/3": "aspect-[2/3]",
  "3/2": "aspect-[3/2]",
  "16/9": "aspect-[16/9]",
  "21/9": "aspect-[21/9]",
  "1/1": "aspect-square",
};

/**
 * Ključ za React, izpeljan iz imena datoteke.
 *
 * Zakaj ne kar `foto.base`: ključi se serializirajo v tovor RSC, ki ga Next
 * vdela v HTML kot navadno skripto. Google iz skript pobira nize, ki so videti
 * kot naslovi, in jih da v vrsto za obisk — `base` pa je pot brez širine in
 * končnice, za katero datoteke ni. V Search Console se je tako nabralo 180
 * naslovov s stanjem 404. Samo ime datoteke ni videti kot naslov, znotraj ene
 * galerije pa je enolično, ker so imena v cevovodu enolična po celi strani.
 */
export function fotoKljuc(foto: Foto) {
  return foto.base.slice(foto.base.lastIndexOf("/") + 1);
}

/**
 * Slika v fiksnem razmerju stranic.
 *
 * Namerno brez next/image: ta doda odjemalski JS in med gradnjo optimizira
 * sliko znova. Različice so že pripravljene v public/slike (glej
 * scripts/slike.py), zato je dovolj navaden <picture> z AVIF in WebP.
 * Razmerje okvirja je fiksno, zato slika ne premakne postavitve (CLS = 0),
 * tudi če je izvirnik drugačnih proporcev — obreže ga object-fit: cover.
 *
 * Brez `foto` se izriše nevtralen lesen blok istih mer, da je stran
 * uporabna tudi tam, kjer fotografije še ni.
 */
export function Figure({
  foto,
  alt,
  ratio = "4/3",
  priority = false,
  /* Privzetek ustreza trostolpčni mreži v polnem vsebniku. Odstotek širine
     okna nad --container (1240 px) pretirava, ker je vsebnik tam že omejen,
     zato je zadnja vrednost fiksna. Klicatelj naj jo prepiše, če je stolpec
     drugačen — glej meritev v scripts/ oziroma komentarje ob klicih. */
  sizes = "(max-width: 639px) 92vw, (max-width: 1023px) calc(46vw - 20px), (max-width: 1240px) 30vw, 352px",
  className,
  rounded = true,
}: {
  foto?: Foto;
  alt: string;
  ratio?: keyof typeof ratios;
  priority?: boolean;
  sizes?: string;
  className?: string;
  rounded?: boolean;
}) {
  const box = clsx(
    "relative w-full max-w-full overflow-hidden bg-[var(--bg-muted)]",
    ratios[ratio],
    rounded && "rounded-[var(--radius-md)]",
    className,
  );

  if (!foto) {
    return (
      <div className={box}>
        <div
          role="img"
          aria-label={alt}
          className="h-full w-full bg-[linear-gradient(135deg,var(--les-400),var(--les-700))]"
        />
      </div>
    );
  }

  const srcset = (ext: "avif" | "webp") =>
    foto.widths.map((w) => `${foto.base}-${w}.${ext} ${w}w`).join(", ");
  const largest = foto.widths[foto.widths.length - 1];

  return (
    <div className={box}>
      <picture>
        <source type="image/avif" srcSet={srcset("avif")} sizes={sizes} />
        <img
          src={`${foto.base}-${largest}.webp`}
          srcSet={srcset("webp")}
          sizes={sizes}
          width={foto.w}
          height={foto.h}
          alt={alt || foto.alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : undefined}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
    </div>
  );
}
