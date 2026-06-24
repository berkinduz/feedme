import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { images } from "../assets/images";

const reelItems = [
  { image: images.plateDrink, name: "Tavuklu bowl" },
  { image: images.burgerDrink, name: "Mini sandviç" },
  { image: images.sandwichBox, name: "Fajita bowl" },
  { image: images.spaceBowl, name: "Köfte bowl" },
  { image: images.penguinRamen, name: "Noodle" },
  { image: images.slothSandwich, name: "Sebzeli wrap" },
];

const slots = [
  { idle: reelItems[0], items: reelItems },
  { idle: reelItems[1], items: [...reelItems].reverse() },
];

export function JackpotMachine({
  spinning,
  onPull,
}: {
  spinning: boolean;
  onPull: () => void;
}) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!spinning) {
      setTick(0);
      return;
    }

    const interval = window.setInterval(() => setTick((current) => current + 1), 75);
    return () => window.clearInterval(interval);
  }, [spinning]);

  return (
    <div className={`jackpot ${spinning ? "spinning" : ""}`}>
      <div className="jackpot-lights" aria-hidden="true">
        {Array.from({ length: 7 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>
      <div className="jackpot-body">
        <div className="jackpot-window">
          {slots.map((slot, slotIndex) => {
            const activeItem = spinning ? slot.items[(tick + slotIndex * 2) % slot.items.length] : slot.idle;

            return (
              <div className="jackpot-reel" key={slot.idle.name}>
                <motion.div
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="reel-item reel-result"
                  initial={spinning ? { opacity: 0.55, scale: 0.92, y: -12 } : false}
                  key={`${slotIndex}-${activeItem.name}-${tick}`}
                  transition={{ duration: 0.075, ease: "linear" }}
                >
                  <img src={activeItem.image} alt="" />
                  <span>{activeItem.name}</span>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
      <motion.button
        aria-label="Çekilişi başlat"
        className="jackpot-lever"
        disabled={spinning}
        onClick={onPull}
        type="button"
      >
        <motion.span
          animate={spinning ? { rotate: [0, -18, -12, -18, 0], y: [0, 48, 38, 48, 0] } : { rotate: 0, y: 0 }}
          className="lever-arm"
          transition={{ duration: 0.72, ease: [0.2, 0.82, 0.22, 1] }}
        >
          <span className="lever-knob" />
        </motion.span>
      </motion.button>
    </div>
  );
}
