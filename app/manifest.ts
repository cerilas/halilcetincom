import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Halil Çetin Saç Ekim Merkezi | Gaziantep Saç Ekimi",
    short_name: "Halil Çetin",
    description:
      "Gaziantep ve Güneydoğu Anadolu'nun öncü VIP saç ekimi kliniği. Safir FUE, DHI, Gold ve Tıraşsız Saç Ekimi.",
    start_url: "/",
    display: "standalone",
    background_color: "#07080b",
    theme_color: "#c4a46a",
    lang: "tr",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
