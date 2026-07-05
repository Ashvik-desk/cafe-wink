import type { Faq, GalleryItem, Review, TimelineStep } from "@/types";

export const REVIEWS: Review[] = [
  {
    name: "Ananya Mehra",
    role: "Regular since day one",
    stars: 5,
    text: "The emerald awnings pull you in and the hand-rolled gnocchi keeps you. It feels like a little corner of Europe hidden in Anand Vihar.",
  },
  {
    name: "Rohan Kapoor",
    role: "Weekend brunch club",
    stars: 5,
    text: "Those lantern-lit ceilings, the cane chairs, the cold coffee — every visit turns into a two-hour conversation we never planned.",
  },
  {
    name: "Priya Nair",
    role: "Food writer",
    stars: 5,
    text: "Pasta made fresh twice a day and never carried forward. You can taste that honesty in the Penne Pink. Quietly one of Delhi’s loveliest cafés.",
  },
  {
    name: "Aditya Sharma",
    role: "Anniversary dinner",
    stars: 5,
    text: "We booked the corner table under the string lights. Kashmiri Kahwa, tiramisu, warm light — an unforgettable evening.",
  },
  {
    name: "Sara Iqbal",
    role: "Instagram @sarasips",
    stars: 5,
    text: "Every frame is a postcard. The watermelon mojito against the green banquette is the most photographed drink on my feed.",
  },
  {
    name: "Vikram Singh",
    role: "Coffee purist",
    stars: 5,
    text: "A proper cappuccino with silky froth in a room that smells of saffron and sourdough. This is my new office.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    img: "/images/storefront-day.jpg",
    cat: "Outdoor",
    title: "Emerald Awnings",
    width: 1360,
    height: 1020,
  },
  {
    img: "/images/interior-lanterns.jpg",
    cat: "Interior",
    title: "The Lantern Room",
    width: 765,
    height: 1020,
  },
  {
    img: "/images/food-pizza.jpg",
    cat: "Food",
    title: "Wood-fired Pizza",
    width: 765,
    height: 1020,
  },
  {
    img: "/images/drink-watermelon.jpg",
    cat: "Drinks",
    title: "Watermelon Mojito",
    width: 574,
    height: 1020,
  },
  {
    img: "/images/interior-dining.jpg",
    cat: "Interior",
    title: "The Garden Salon",
    width: 1360,
    height: 765,
  },
  {
    img: "/images/food-pasta-pink.jpg",
    cat: "Food",
    title: "Penne Pink",
    width: 765,
    height: 1020,
  },
  {
    img: "/images/storefront-night.jpg",
    cat: "Outdoor",
    title: "Lanterns at Dusk",
    width: 1360,
    height: 1020,
  },
  {
    img: "/images/food-pasta-white.jpg",
    cat: "Food",
    title: "Cream Mushroom",
    width: 1360,
    height: 1020,
  },
  {
    img: "/images/wordmark-sign.jpg",
    cat: "Outdoor",
    title: "The Wink Wordmark",
    width: 765,
    height: 1020,
  },
];

export const GALLERY_CATEGORIES = ["All", "Interior", "Food", "Drinks", "Outdoor"] as const;

export const FAQS: Faq[] = [
  {
    q: "Do you take reservations?",
    a: "We do — and we recommend it for evenings and weekends. Book through this site for an instant confirmation. Walk-ins are always welcome too, subject to availability.",
  },
  {
    q: "What are your opening hours?",
    a: "We’re open every single day, 8:30 AM to 11:00 PM. Breakfast is served until 12:00 PM.",
  },
  {
    q: "Do you have vegetarian and vegan options?",
    a: "Absolutely. The majority of our menu is vegetarian, marked with a green dot. Many dishes can be made vegan — just ask your server.",
  },
  {
    q: "Is the pasta really made fresh every day?",
    a: "Yes. All our hand-rolled pastas are made fresh twice a day and never carried forward to the next day. It’s the heart of our kitchen.",
  },
  {
    q: "Can I host a private event or celebration?",
    a: "We’d love that. From intimate birthdays to anniversary dinners under the string lights, write to hello@cafewink.in and we’ll craft something special.",
  },
  {
    q: "Where exactly are you located?",
    a: "Sikka Galaxy, G-1, near DAV Public School, Shreshtha Vihar, Anand Vihar, New Delhi 110092 — just look for the green awnings.",
  },
];

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    step: "01",
    title: "The idea",
    text: "A simple wish — to build a room so warm and beautiful that people would linger, return, and bring the ones they love.",
  },
  {
    step: "02",
    title: "The green awnings",
    text: "We dressed our façade in emerald and cream, strung the lights, and hung the lanterns. The storefront became a landmark before the first cup was poured.",
  },
  {
    step: "03",
    title: "The kitchen",
    text: "We committed to a promise we still keep: pasta made fresh twice a day, never carried forward. Ingredients chosen with intention, plates finished with love.",
  },
  {
    step: "04",
    title: "Today",
    text: "Café Wink has become a living room for the neighbourhood — first dates, catch-ups, quiet mornings and celebratory evenings, all beneath the same warm glow.",
  },
];
