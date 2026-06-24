import { motion } from "framer-motion";
import { JackpotMachine } from "./JackpotMachine";
import { LottieAnimation } from "./LottieAnimation";

export function DrawScreen({
  isDrawing,
  isSettling,
  onDraw,
}: {
  isDrawing: boolean;
  isSettling: boolean;
  onDraw: () => void;
}) {
  return (
    <main className="draw-screen">
      <motion.section
        animate={isSettling ? { scale: 1.22, opacity: 0, y: -20 } : { scale: 1, opacity: 1, y: 0 }}
        className="draw-card"
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={`draw-sparkles ${isDrawing ? "active" : ""}`} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <LottieAnimation animation="jackpotHome" ariaLabel="Yemek animasyonu" className="draw-lottie" />
        <JackpotMachine spinning={isDrawing} onPull={onDraw} />
        <div>
          <h1 className="draw-title">Jackpot</h1>
        </div>
        {isDrawing ? (
          <motion.div className="draw-animation" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {[0, 1, 2].map((item) => (
              <motion.span
                animate={{ y: [0, -12, 0], opacity: [0.45, 1, 0.45] }}
                key={item}
                transition={{ duration: 0.72, repeat: Infinity, delay: item * 0.12 }}
              />
            ))}
          </motion.div>
        ) : null}
      </motion.section>
    </main>
  );
}
