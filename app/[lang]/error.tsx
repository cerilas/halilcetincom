"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    const msg = error?.message || "";
    const isChunkMismatch =
      /ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(
        msg
      );
    if (isChunkMismatch) {
      try {
        const key = `chunk_reload_${window.location.pathname}`;
        if (!sessionStorage.getItem(key)) {
          sessionStorage.setItem(key, "1");
          window.location.reload();
        }
      } catch {}
    }
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 py-24 text-center">
      <p className="text-xs tracking-[0.28em] text-gold uppercase">
        Halil Çetin Saç Ekim Merkezi
      </p>
      <h1 className="mt-4 font-display text-3xl sm:text-4xl text-foreground">
        Sayfa Yeniden Yükleniyor
      </h1>
      <p className="mt-3 text-sm leading-7 text-muted">
        Tarayıcı önbelleğinizdeki eski bir sürüm nedeniyle geçici bir bağlantı sorunu oluştu.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={() => {
            try {
              window.location.reload();
            } catch {
              reset();
            }
          }}
          className="rounded-full bg-gold px-7 py-3 text-xs font-bold tracking-wider text-white uppercase dark:text-black"
        >
          Sayfayı Yenile
        </button>
        <Link
          href="/"
          className="rounded-full border border-line bg-card px-7 py-3 text-xs font-medium tracking-wider text-foreground uppercase hover:border-gold/50"
        >
          Ana Sayfa
        </Link>
      </div>
    </div>
  );
}
