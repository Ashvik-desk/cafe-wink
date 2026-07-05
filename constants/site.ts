export const SITE = {
  name: "Café Wink",
  tagline: "A story in every bite",
  description:
    "Café Wink — handcrafted coffee, hand-rolled pasta and slow evenings beneath emerald awnings in Anand Vihar, New Delhi. A story in every bite.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://cafewink.in",
  address: {
    street: "Sikka Galaxy, G-1, near DAV Public School, Shreshtha Vihar",
    locality: "Anand Vihar",
    city: "New Delhi",
    postalCode: "110092",
    country: "IN",
    full: "Sikka Galaxy, G-1, near DAV Public School, Shreshtha Vihar, Anand Vihar, New Delhi 110092",
  },
  phone: "+919289300949",
  phoneDisplay: "092893 00949",
  email: "hello@cafewink.in",
  hours: {
    opens: "08:30",
    closes: "23:00",
    label: "8:30 AM – 11:00 PM",
    note: "Breakfast served till 12 PM",
  },
  social: {
    instagram: "https://www.instagram.com/cafewink",
    pinterest: "https://in.pinterest.com/winkcafe/",
    linkedin: "https://www.linkedin.com/company/cafe-wink/",
    facebook: "#",
  },
  mapsUrl: "https://maps.google.com/?q=Cafe+Wink+Anand+Vihar+New+Delhi",
  geo: {
    latitude: 28.642,
    longitude: 77.3025,
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
] as const;

export const RESERVATION_TIMES = [
  "09:00",
  "10:30",
  "12:00",
  "13:30",
  "15:00",
  "17:00",
  "18:30",
  "20:00",
  "21:30",
] as const;

export const OCCASIONS = [
  "Casual visit",
  "Birthday",
  "Anniversary",
  "Date night",
  "Business meet",
  "Family gathering",
  "Other",
] as const;

export const MAX_GUESTS = 20;
export const MIN_GUESTS = 1;
