import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { animations, type AnimationKey } from "../assets/animations";

export function LottieAnimation({
  animation,
  ariaLabel,
  className,
  loop = true,
}: {
  animation: AnimationKey;
  ariaLabel?: string;
  className?: string;
  loop?: boolean;
}) {
  const src = animations[animation];

  if (!src) return null;

  return <DotLottieReact aria-label={ariaLabel} autoplay className={className} loop={loop} src={src} />;
}
