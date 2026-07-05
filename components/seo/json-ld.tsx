import { SITE } from "@/constants/site";

export function RestaurantJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.email,
    servesCuisine: ["Italian", "Cafe", "Continental", "Coffee"],
    priceRange: "₹₹",
    image: [`${SITE.url}/images/storefront-day.jpg`, `${SITE.url}/images/interior-dining.jpg`],
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: `${SITE.address.locality}, ${SITE.address.city}`,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: SITE.hours.opens,
      closes: SITE.hours.closes,
    },
    acceptsReservations: `${SITE.url}/reservations`,
    hasMenu: `${SITE.url}/menu`,
    sameAs: [SITE.social.instagram, SITE.social.pinterest, SITE.social.linkedin],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
