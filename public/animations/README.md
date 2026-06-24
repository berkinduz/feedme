# Lottie animations

Put free LottieFiles `.lottie` or `.json` animation files here, then register them in:

`src/assets/animations.ts`

Example:

```ts
export const animations = {
  lunchbox: "/animations/lunchbox.lottie",
  drawing: "/animations/drawing.lottie",
} as const;
```

Remote LottieFiles URLs can also be used while prototyping.
