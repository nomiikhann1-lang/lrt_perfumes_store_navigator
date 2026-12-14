// =============================================================
//  STORES & COUNTRIES — edit everything in this file
// -------------------------------------------------------------
//  1. To add a NEW COUNTRY: add an entry to COUNTRIES below
//     (code = short id, name = display name, flag = emoji).
//  2. To add a NEW STORE: copy any block inside STORES, paste
//     it, and change the values. `country` must match a code
//     from COUNTRIES (e.g. "qa", "ae").
//  3. To change a STORE IMAGE: drop a new file in src/assets/
//     and import it at the top of this file, then set `image`.
//  4. Save the file. The site updates automatically.
// =============================================================

// import imgSouqWaqif from "@/assets/store-souq-waqif.jpg";
// import imgAlWakrah from "@/assets/store-al-wakrah.jpg";
// import imgAlKhor from "@/assets/store-al-khor.jpg";
// import imgKarama from "@/assets/karama.jpg";
    import imgdoha from "@/assets/store-souq-waqif.jpeg"
    import imgwakrah from "@/assets/store-al-wakrah.jpeg"
    import imgalkhor from "@/assets/store-al-khor.jpg"
    import imgdubai from "@/assets/Karama.jpg"
    import imgmansoura from "@/assets/Mansoura.jpeg"


export type Store = {
  id: string;
  country: string; // country code: qa, ae
  name: string;
  city: string;
  description: string;
  image?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  mapsUrl?: string;
  mapEmbed?: string; // full <iframe src=...> URL
  website?: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  snapchat?: string;
  youtube?: string;
  linkedin?: string;
  hours?: string;
  manager?: string;
  services?: string[];
};

export type Country = {
  code: string;
  name: string;
  flag: string;
};

export const COUNTRIES: Country[] = [
  { code: "qa", name: "Qatar", flag: "🇶🇦" },
  { code: "ae", name: "United Arab Emirates", flag: "🇦🇪" },
];

// Shared brand contact (from lrtperfumes.com)
const TIMING = "Sat–Thu 10:00 AM – 12:00 AM & Friday 02:00 PM – 12:00 AM";
const EMAIL = "info@lrtperfumes.com";
const WEBSITE = "https://lrtperfumes.com";
const INSTAGRAM = "https://www.instagram.com/lrtperfumes/";
const FACEBOOK = "https://www.facebook.com/lrtperfumes";
const TIKTOK = "https://www.tiktok.com/@lrt_perfume";
const YOUTUBE = "https://www.youtube.com/channel/UCtf0B7PcDTCs1s0qtHFCCrg";


//Contacts for Stores
const PHONE_QA_DOHA = "+974 30100850";
const WA_QA_DOHA = "+97430100850";
const PHONE_AE_DUBAI = "+971 58 965 1244";
const WA_AE_DUBAI = "+971589651244";
const PHONE_QA_ALWAKRAH = "+974 77773518";
const WA_QA_ALWAKRAH = "+97477773518";
const PHONE_QA_ALKHOR = "+974 30602323";
const WA_QA_ALKHOR = "+974 30602323";


export const STORES: Store[] = [
  {
    id: "souq-waqif",
    country: "qa",
    name: "Souq Waqif",
    city: "Doha",
    description:
      "Our flagship fragrance store in the heart of Doha’s iconic Souq Waqif, bringing together Arabian heritage and the art of modern perfumery.",
    image: imgdoha,
    phone: PHONE_QA_DOHA,
    whatsapp: WA_QA_DOHA,
    email: EMAIL,
    address: "Souq Waqif, Doha, Qatar",
    mapsUrl: "https://maps.app.goo.gl/xYuzua3m9sj6LSzUA",
    mapEmbed: "https://www.google.com/maps?q=Souq+Waqif+Doha&output=embed",
    website: WEBSITE,
    instagram: INSTAGRAM,
    facebook: FACEBOOK,
    tiktok: TIKTOK,
    youtube: YOUTUBE,
    hours: "Sat–Thu 09:00 AM – 12:00 AM & Friday 02:00 PM – 12:00 AM",
    services: ["Signature Fragrances", "Inspired Editions", "Custom Mixing", "Gift Boxes"],
  },
  {
    id: "al-wakrah",
    country: "qa",
    name: "Old Souq",
    city: "Al Wakrah",
    description:
      "Visit our fragrance store in Al Wakrah’s charming Old Souq, where the city’s coastal charm meets a unique fragrance experience.",
    image: imgwakrah,
    phone: PHONE_QA_ALWAKRAH,
    whatsapp: WA_QA_ALWAKRAH,
    email: EMAIL,
    address: "Al Wakrah Old Souq, Al Wakrah, Qatar",
    mapsUrl: "https://maps.app.goo.gl/zw8vP8sUGZ2vvm3v5",
    mapEmbed: "https://www.google.com/maps?q=Old+Souk+Al+Wakra&output=embed",
    website: WEBSITE,
    instagram: INSTAGRAM,
    facebook: FACEBOOK,
    tiktok: TIKTOK,
    youtube: YOUTUBE,
    hours: TIMING,
    services: ["Signature Fragrances", "Inspired Editions", "Gift Boxes"],
  },
    {
      id: "alkhor-qatar",
      country: "qa",
      name: "Downtown Souq",
      city: "Al Khor",
      description:
        "Find us at Al Khor’s marina promenade, offering a relaxing fragrance destination with a touch of the city’s seaside atmosphere.",
      image: imgalkhor,
      phone: PHONE_QA_ALKHOR,
      whatsapp: WA_QA_ALKHOR,
      email: EMAIL,
      address: "Downtown Souq, Al Khor Coastal Rd, Al Khor, Qatar",
      mapsUrl: "https://maps.app.goo.gl/dTaV2964FEVRGmEG7",
      mapEmbed: "https://www.google.com/maps?q=Lrt+Perfumes+Al+Khor&output=embed",
      website: WEBSITE,
      instagram: INSTAGRAM,
      facebook: FACEBOOK,
      tiktok: TIKTOK,
      youtube: YOUTUBE,
      hours: TIMING,
      services: ["Signature Fragrances", "Custom Blending", "Gift Boxes"],
    },

  {
    id: "mansoura-qatar",
    country: "qa",
    name: "Mansoura",
    city: "Doha",
    description:
      "LRT Perfumes at Al Meera, Mansoura, Doha, conveniently located in one of the city's established residential and shopping neighborhoods. Explore our signature fragrances, personalized blends, and exclusive gift collections in a welcoming local shopping destination.",
    image: imgmansoura,
    phone: "+974 3060 5511",
    whatsapp: "+97430605511",
    email: EMAIL,
    address: "Al Meera, Mansoura-Doha",
    mapsUrl: "https://maps.app.goo.gl/ChWmmxEMppYWg53eA",
    mapEmbed: "https://www.google.com/maps?q=LRT+Perfumes+Mansoura&output=embed",
    website: WEBSITE,
    instagram: INSTAGRAM,
    facebook: FACEBOOK,
    tiktok: TIKTOK,
    youtube: YOUTUBE,
    hours: TIMING,
    services: ["Signature Fragrances", "Custom Blending", "Gift Boxes"],
  },


  {
    id: "karama-dubai",
    country: "ae",
    name: "LRT Perfumes Al Karama",
    city: "Dubai",
    description:
      "Our Dubai fragrance store in the vibrant Al Karama district, bringing together timeless scents and a welcoming shopping experience in the heart of the city.",
    image: imgdubai,
    phone: PHONE_AE_DUBAI,
    whatsapp: WA_AE_DUBAI,
    email: EMAIL,
    address: "Al Karama, Dubai, United Arab Emirates",
    mapsUrl: "https://maps.app.goo.gl/3rLownc6qp4CAs2y9",
    mapEmbed: "https://www.google.com/maps?q=LRT+Perfumes+Karama&output=embed",
    website: WEBSITE,
    instagram: "https://www.instagram.com/lrtperfumes_uae/",
    facebook: FACEBOOK,
    tiktok: TIKTOK,
    youtube: YOUTUBE,
    hours: "Mon–Sun: 9:00 AM – 12:00 AM",
    services: ["Signature Fragrances", "Inspired Editions", "Gift Wrapping"],
  },
];
