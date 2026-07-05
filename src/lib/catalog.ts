import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";
import p4 from "@/assets/product-4.jpg";

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  colors: string[];
  img: string;
  alt: string;
};

export const products: Product[] = [
  { slug: "atelier-hoodie-ivory",  name: "Atelier Hoodie",       category: "Knitwear",  price: 340,  colors: ["Ivory", "Sand", "Stone"], img: p1, alt: "Ivory oversized hoodie" },
  { slug: "monolith-overcoat",     name: "Monolith Overcoat",    category: "Outerwear", price: 1290, colors: ["Stone", "Charcoal"],      img: p2, alt: "Stone grey wool overcoat" },
  { slug: "column-trouser-cream",  name: "Column Trouser",       category: "Trousers",  price: 420,  colors: ["Cream", "Bone"],          img: p3, alt: "Cream pleated trousers" },
  { slug: "brume-cashmere-knit",   name: "Brume Cashmere Knit",  category: "Knitwear",  price: 560,  colors: ["Sand", "Ivory", "Stone"], img: p4, alt: "Sand cashmere knit" },
  { slug: "atelier-hoodie-sand",   name: "Atelier Hoodie",       category: "Knitwear",  price: 340,  colors: ["Sand"],                   img: p1, alt: "Ivory hoodie sand tone" },
  { slug: "monolith-overcoat-ii",  name: "Monolith Overcoat II", category: "Outerwear", price: 1450, colors: ["Bone"],                   img: p2, alt: "Overcoat second view" },
  { slug: "column-trouser-bone",   name: "Column Trouser Bone",  category: "Trousers",  price: 420,  colors: ["Bone"],                   img: p3, alt: "Bone trousers" },
  { slug: "brume-cashmere-ivory",  name: "Brume Cashmere Ivory", category: "Knitwear",  price: 560,  colors: ["Ivory"],                  img: p4, alt: "Ivory cashmere" },
];

export const findProduct = (slug: string) => products.find(p => p.slug === slug);
