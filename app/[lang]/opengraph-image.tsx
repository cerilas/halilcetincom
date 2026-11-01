import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Gaziantep Saç Ekimi | Uzman Halil Çetin VIP Saç Ekim Merkezi";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const portraitPromise = readFile(
  join(process.cwd(), "public/sac-ekim-uzmani-halil-cetin-portre.jpg"),
  "base64"
).catch(() => null);

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const portraitBase64 = await portraitPromise;
  const portraitSrc = portraitBase64
    ? `data:image/jpeg;base64,${portraitBase64}`
    : null;

  const badge =
    lang === "en"
      ? "GAZIANTEP · VIP HAIR TRANSPLANT CLINIC"
      : lang === "ar"
      ? "غازي عنتاب · مركز زراعة الشعر المتخصص"
      : "GAZİANTEP · VIP SAÇ EKİM MERKEZİ";

  const headline =
    lang === "en"
      ? "Sapphire FUE, DHI & Gold Hair Transplant"
      : lang === "ar"
      ? "زراعة الشعر بتقنيات السفير FUE و DHI والذهبية"
      : "Gaziantep Saç Ekimi & Doğal Saç Çizgisi";

  const subline =
    lang === "en"
      ? "Specialist Halil Çetin · 24+ Years Experience · 21,000+ Operations"
      : lang === "ar"
      ? "الأخصائي خليل جتين · +24 عاماً من الخبرة · +21,000 عملية ناجحة"
      : "Saç Ekim Uzmanı Halil Çetin · 24+ Yıl Deneyim · 21.000+ Operasyon";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #07080b 0%, #12151c 55%, #1d1912 100%)",
          color: "#f3eee4",
          padding: "56px 64px",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            maxWidth: portraitSrc ? "720px" : "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              color: "#e8d5a3",
              fontSize: 20,
              letterSpacing: "4px",
              textTransform: "uppercase",
              border: "1px solid rgba(196, 164, 106, 0.4)",
              borderRadius: "999px",
              padding: "10px 22px",
              alignSelf: "flex-start",
              background: "rgba(196, 164, 106, 0.1)",
            }}
          >
            {badge}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                fontSize: 58,
                fontWeight: 700,
                lineHeight: 1.12,
                color: "#f3eee4",
              }}
            >
              {headline}
            </div>
            <div
              style={{
                fontSize: 26,
                color: "#c4a46a",
                lineHeight: 1.4,
              }}
            >
              {subline}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "28px",
              fontSize: 20,
              color: "#9a9386",
            }}
          >
            <span>halilcetinsacekimi.com</span>
            <span>•</span>
            <span>Şehitkamil / Gaziantep</span>
            <span>•</span>
            <span>+90 532 161 60 90</span>
          </div>
        </div>

        {portraitSrc && (
          <div
            style={{
              display: "flex",
              width: "320px",
              height: "440px",
              borderRadius: "28px",
              overflow: "hidden",
              border: "2px solid rgba(196, 164, 106, 0.55)",
              boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
            }}
          >
            <img
              src={portraitSrc}
              alt="Halil Çetin"
              width={320}
              height={440}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        )}
      </div>
    ),
    {
      ...size,
    }
  );
}
