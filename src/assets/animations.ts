export const animations = {
  lunchbox: "https://lottie.host/b01fe078-54bc-4c7b-94bf-31394a1770a0/wsFAToh1aM.lottie",
  drawing: "https://lottie.host/68b8251f-aeab-42af-bfbf-c5a2b61ad8a6/3ENi87sGll.lottie",
  jackpotHome: "/animations/jackpot-cat.lottie",
} as const;

export type AnimationKey = keyof typeof animations;
