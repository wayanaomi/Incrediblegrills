import type { MenuItem } from "@/lib/types";

/** Menu names and prices transcribed from the client's supplied price list. */
export const menuItems: MenuItem[] = [
  { id: "guinea-fowl", name: "Guinea Fowl", description: "Smoky, fire-grilled guinea fowl seasoned and roasted until richly browned.", price: 12000, category: "Poultry", image: "/images/guinea-fowl.webp" },
  { id: "chicken-old-layers", name: "Chicken (Old Layers)", description: "Well-seasoned old-layer chicken, slowly grilled for a deep smoky flavour.", price: 12000, category: "Poultry", image: "/images/old-layers-chicken.webp" },
  { id: "fish-croaker-catfish", name: "Fish (Croaker/Catfish)", description: "Whole fish marinated with bold spices and grilled over open heat.", price: 10000, category: "Fish & Seafood", image: "/images/croaker-catfish.webp" },
  { id: "rabbit", name: "Rabbit", description: "Tender rabbit pieces seasoned and flame-grilled with a smoky finish.", price: 15000, category: "Specialty Grills", image: "/images/rabbit.webp" },
  { id: "duck", name: "Duck", description: "Rich, savoury duck roasted over the grill with a crisp, spiced exterior.", price: 25000, category: "Poultry", image: "/images/duck.webp" },
  { id: "broilers", name: "Broilers", description: "Juicy broiler chicken grilled with a bold house-style pepper marinade.", price: 30000, category: "Poultry", image: "/images/broilers.webp" },
  { id: "breeders", name: "Breeders", description: "Hearty breeder chicken, carefully seasoned and grilled until smoky and tender.", price: 35000, category: "Poultry", image: "/images/breeders.webp" },
  { id: "snail-10-pieces", name: "Snail (10 Pieces)", description: "Ten pieces of well-seasoned snail, grilled and served with pepper flavour.", price: 50000, category: "Fish & Seafood", image: "/images/snail.webp" },
  { id: "gizzards-5-sticks", name: "Gizzards (5 Sticks)", description: "Five sticks of spiced gizzards, grilled with a delicious charred finish.", price: 10000, category: "Grill Sticks", image: "/images/gizzards.webp" },
  { id: "turkey-wings-5-pieces", name: "Turkey Wings (5 Pieces)", description: "Five generously sized turkey wings coated in a smoky pepper marinade.", price: 25000, category: "Wings & Cuts", image: "/images/turkey-wings.webp" },
  { id: "chicken-wings-5-pieces", name: "Chicken Wings (5 Pieces)", description: "Five juicy chicken wings grilled until glossy, smoky and full of flavour.", price: 25000, category: "Wings & Cuts", image: "/images/chicken-wings.webp" },
  { id: "chicken-laps-5-pieces", name: "Chicken Laps (5 Pieces)", description: "Five grilled chicken leg quarters with a rich spice rub and crisp edges.", price: 25000, category: "Wings & Cuts", image: "/images/chicken-laps.webp" },
  { id: "whole-turkey", name: "Whole Turkey", description: "A whole turkey seasoned and roasted for sharing at celebrations and gatherings.", price: 150000, category: "Whole Grills", image: "/images/whole-turkey.webp" },
  { id: "whole-ram", name: "Whole Ram", description: "Whole ram prepared for a show-stopping open-fire grilled feast.", price: 250000, category: "Whole Grills", image: "/images/whole-ram.webp" },
  { id: "whole-goat", name: "Whole Goat", description: "Whole goat roasted over fire and finished with a bold smoky seasoning.", price: 200000, category: "Whole Grills", image: "/images/whole-goat.webp" },
  { id: "asun", name: "Asun", description: "Spicy Nigerian-style grilled goat meat tossed with peppers and onions.", price: 200000, category: "Signature Grills", image: "/images/client-grilled-meat-1.jpeg" },
];

export const categories = ["All", ...Array.from(new Set(menuItems.map((item) => item.category)))];
