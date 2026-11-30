export interface ShopCTAData {
  eyebrow: string;
  before: string;
  highlight: string;
  description: string;
  button: {
    label: string;
    href: string;
  };
}

export const shopCTAData: ShopCTAData = {
  eyebrow: "CONTINUE ON AURALYX.SKIN",
  before: "Shop The ",
  highlight: "AURALYX Collection",
  description:
    "Your AURALYX skincare journey continues at auralyx.skin, where you can explore the collection, place your order and find everything you need about delivery and returns. Enjoy 20% off your first order.",
  button: {
    label: "Visit Auralyx.Skin",
    href: "", // redirection disabled in this portfolio build
  },
};
