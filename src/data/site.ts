const CDN = "https://irp.cdn-website.com/3a6a0e4d/dms3rep/multi/opt";
export const img = (name: string, w: 800 | 1200 | 1920 = 1200) => `${CDN}/${name}-${w}w.jpg`;

export const site = {
  name: "Behind the Coffin Tattoos",
  artist: "Trent Stone",
  phone: "661-349-5440",
  tel: "tel:+16613495440",
  sms: "sms:+16613495440",
  email: "trentstonetattoos@gmail.com",
  hours: "Monday–Sunday, 12pm–8pm",
  street: "21021 Soledad Canyon Rd Ste 104B",
  city: "Santa Clarita",
  region: "CA",
  zip: "91351",
  maps: "https://www.google.com/maps/search/?api=1&query=21021+Soledad+Canyon+Rd+Ste+104B+Santa+Clarita+CA+91351",
  instagram: "https://www.instagram.com/behindthecoffintattoos/",
  handle: "@behindthecoffintattoos",
  reviews: "https://www.google.com/search?q=Behind+the+Coffin+Tattoos+Santa+Clarita+reviews",
  rating: "5.0",
  reviewCount: 33,
  guidePdf: "https://irp.cdn-website.com/3a6a0e4d/files/uploaded/the-stone-guide-to-your-tattoo.pdf",
  logo: `${CDN}/logo-200w.jpg`,
  hero: `${CDN}/8806f195-6e1b-4421-b58e-2016d5d5cf20_behind-the-coffin-hero.v2.0000000`,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/studio", label: "Studio" },
  { href: "/planning", label: "Planning" },
  { href: "/faq", label: "FAQ" },
];

export type GalleryStyle = "Traditional" | "Black & Gray" | "Blackwork" | "Custom";
export const gallery: { file: string; alt: string; style: GalleryStyle }[] = [
  { file: "black-gray-winged-cross", alt: "Black and gray winged cross tattoo", style: "Black & Gray" },
  { file: "custom-fire-goddess", alt: "Custom fire goddess tattoo in color", style: "Custom" },
  { file: "blackwork-9", alt: "Blackwork tattoo with bold solid shading", style: "Blackwork" },
  { file: "black-gray-cowboy-skull", alt: "Black and gray cowboy skull tattoo", style: "Black & Gray" },
  { file: "custom-floral-dagger", alt: "Custom floral dagger tattoo", style: "Custom" },
  { file: "blackwork-10", alt: "Blackwork tattoo with heavy black ink", style: "Blackwork" },
  { file: "black-gray-butterfly-stars", alt: "Black and gray butterfly and stars tattoo", style: "Black & Gray" },
  { file: "custom-flaming-eye", alt: "Custom flaming eye tattoo", style: "Custom" },
  { file: "black-gray-dagger-chain", alt: "Black and gray dagger and chain tattoo", style: "Black & Gray" },
  { file: "custom-kitty-floral", alt: "Custom floral cat tattoo", style: "Custom" },
  { file: "blackwork-11", alt: "Blackwork tattoo with intricate dark linework", style: "Blackwork" },
  { file: "custom-1", alt: "Custom original tattoo by Trent Stone", style: "Custom" },
  { file: "blackwork-12", alt: "Blackwork tattoo with dense black shading", style: "Blackwork" },
  { file: "blackwork-13", alt: "Blackwork tattoo with bold black linework", style: "Blackwork" },
  { file: "custom-5", alt: "Custom original tattoo by Trent Stone", style: "Custom" },
  { file: "custom-6", alt: "Custom original tattoo by Trent Stone", style: "Custom" },
  { file: "trad-01", alt: "American traditional tattoo by Trent Stone", style: "Traditional" },
  { file: "trad-02", alt: "American traditional tattoo by Trent Stone", style: "Traditional" },
  { file: "trad-03", alt: "American traditional tattoo by Trent Stone", style: "Traditional" },
  { file: "trad-04", alt: "American traditional tattoo by Trent Stone", style: "Traditional" },
  { file: "trad-05", alt: "American traditional tattoo by Trent Stone", style: "Traditional" },
];

export const styleDoors = [
  { label: "Traditional", href: "/work?style=Traditional", img: "trad-01" },
  { label: "Neo-Trad", href: "/work?style=Custom", img: "custom-floral-dagger" },
  { label: "Color", href: "/work?style=Custom", img: "custom-fire-goddess" },
  { label: "Black & Gray", href: "/work?style=Black%20%26%20Gray", img: "black-gray-winged-cross" },
  { label: "Blackwork", href: "/work?style=Blackwork", img: "blackwork-9" },
  { label: "Fine Line", href: "/book", img: "black-gray-butterfly-stars" },
  { label: "Script", href: "/book", img: "black-gray-dagger-chain" },
  { label: "Cover-ups", href: "/book", img: "custom-flaming-eye" },
];
