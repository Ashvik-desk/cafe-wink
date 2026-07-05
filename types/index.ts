export type VegType = "veg" | "egg" | "nonveg";

export interface MenuItem {
  name: string;
  desc: string;
  price: number;
  veg: VegType;
}

export interface MenuSection {
  id: string;
  title: string;
  kicker: string;
  note: string;
  items: MenuItem[];
}

export interface FeaturedDish {
  name: string;
  section: string;
  desc: string;
  price: number;
  img: string;
  veg: VegType;
}

export interface MenuPreviewGroup {
  group: string;
  sub: string;
  items: [name: string, price: number][];
}

export interface Review {
  name: string;
  role: string;
  stars: number;
  text: string;
}

export type GalleryCategory = "Interior" | "Food" | "Drinks" | "Outdoor";

export interface GalleryItem {
  img: string;
  cat: GalleryCategory;
  title: string;
  width: number;
  height: number;
}

export interface Faq {
  q: string;
  a: string;
}

export interface TimelineStep {
  step: string;
  title: string;
  text: string;
}

export interface ActionState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
}

export const initialActionState: ActionState = { status: "idle" };
