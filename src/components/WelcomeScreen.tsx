import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface WelcomeScreenProps {
  onEnter: () => void;
}

const WelcomeScreen = ({ onEnter }: WelcomeScreenProps) => {
  return (
    <div className="min-h-screen curtain-bg flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Stage lights */}
      <div className="absolute top-0 left-1/4 w-40 h-60 bg-gradient-to-b from-gold/20 to-transparent rounded-full blur-3xl spotlight" />
      <div className="absolute top-0 right-1/4 w-40 h-60 bg-gradient-to-b from-gold/20 to-transparent rounded-full blur-3xl spotlight" style={{ animationDelay: "1s" }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-60 h-80 bg-gradient-to-b from-gold-bright/15 to-transparent rounded-full blur-3xl spotlight" style={{ animationDelay: "0.5s" }} />

      {/* Gold border frame */}
      <div className="absolute inset-4 sm:inset-8 border-2 border-gold/30 rounded-lg pointer-events-none" />
      <div className="absolute inset-6 sm:inset-10 border border-gold/15 rounded-lg pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center max-w-lg z-10"
      >
        {/* TV Show badge */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          className="inline-flex items-center gap-2 bg-gold/20 border border-gold/40 rounded-full px-4 py-1.5 mb-6"
        >
          <Sparkles className="w-4 h-4 text-gold" />
          <span className="font-heading text-gold text-sm tracking-widest">EN VIVO</span>
          <Sparkles className="w-4 h-4 text-gold" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="font-display text-4xl sm:text-6xl text-gold-bright leading-tight mb-4"
        >
          ¡El Show de las
          <br />
          <span className="text-foreground">3 Puertas!</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mb-8"
        >
          {/* Host speech bubble */}
          <div className="bg-muted/80 backdrop-blur border border-gold/20 rounded-2xl p-5 text-left relative">
            <div className="absolute -top-3 left-6 w-6 h-6 bg-muted/80 border-l border-t border-gold/20 rotate-45" />
            <p className="text-lg sm:text-xl font-semibold text-foreground mb-2">
              🎩 Don Panchito dice:
            </p>
            <p className="text-muted-foreground leading-relaxed">
              "¡Queridísimos amigos de <span className="text-gold font-semibold">Quentli</span>! 
              Los founders de <span className="text-gold font-semibold">Woku</span> les tienen preparado 
              un panorama increíble en Santiago de Chile. 
              ¡Detrás de cada puerta hay una aventura esperándolos!"
            </p>
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onEnter}
          className="bg-gradient-to-r from-gold to-gold-bright text-primary-foreground font-heading text-2xl sm:text-3xl tracking-wider px-10 py-4 rounded-xl shadow-[0_0_30px_hsl(45_80%_55%/0.4)] hover:shadow-[0_0_50px_hsl(45_80%_55%/0.6)] transition-shadow duration-300"
        >
          🎬 ¡ENTRAR AL SHOW!
        </motion.button>
      </motion.div>

      {/* Bottom stage floor gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-20 stage-floor" />
    </div>
  );
};

export default WelcomeScreen;
