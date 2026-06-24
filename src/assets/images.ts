export const images = {
  burgerDrink: "/images/kawaii-burger-drink.png",
  sandwichBox: "/images/kawaii-sandwich-box.png",
  spaceBowl: "/images/kawaii-space-bowl.png",
  slothSandwich: "/images/kawaii-sloth-sandwich.png",
  penguinRamen: "/images/kawaii-penguin-ramen.png",
  plateDrink: "/images/kawaii-plate-drink.png",
} as const;

export const weekStickerImages = [
  images.sandwichBox,
  images.spaceBowl,
  images.plateDrink,
  images.penguinRamen,
] as const;
