import { LottieLight } from "lottie-react";

import animationUrl from "./Lonely 404.json?url";

export function UniversalErrorAnimation({
  className,
  onError,
}: {
  className?: string;
  onError: () => void;
}) {
  return (
    <LottieLight
      src={animationUrl}
      className={className}
      autoplay
      loop
      aria-hidden="true"
      subscriptions={{ error: onError }}
    />
  );
}
