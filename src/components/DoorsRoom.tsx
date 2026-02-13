import { motion } from "framer-motion";
import { Building2, Beer, Wine, Sparkles } from "lucide-react";

interface DoorsRoomProps {
  onSelectDoor: (door: number) => void;
}

const doors = [
  {
    letter: "S",
    name: "Sky",
    color: "from-door-sky to-blue-700",
    borderColor: "border-door-sky",
    glowColor: "hsl(200 70% 50% / 0.4)",
    icon: Building2,
    hint: "Alturas y vistas",
  },
  {
    letter: "P",
    name: "Popular",
    color: "from-door-popular to-red-800",
    borderColor: "border-door-popular",
    glowColor: "hsl(0 75% 45% / 0.4)",
    icon: Beer,
    hint: "Bohemia chilena",
  },
  {
    letter: "V",
    name: "Viña",
    color: "from-door-vina to-purple-900",
    borderColor: "border-door-vina",
    glowColor: "hsl(280 50% 40% / 0.4)",
    icon: Wine,
    hint: "Experiencia vinícola",
  },
];

const DoorsRoom = ({ onSelectDoor }: DoorsRoomProps) => {
  return (
    <div className="min-h-screen curtain-bg flex flex-col items-center justify-center relative overflow-hidden px-4 py-8">
      {/* Stage lights */}
      <div className="absolute top-0 left-1/4 w-32 h-48 bg-gradient-to-b from-gold/15 to-transparent rounded-full blur-3xl spotlight" />
      <div className="absolute top-0 right-1/4 w-32 h-48 bg-gradient-to-b from-gold/15 to-transparent rounded-full blur-3xl spotlight" style={{ animationDelay: "1.5s" }} />

      {/* Gold frame */}
      <div className="absolute inset-3 sm:inset-6 border border-gold/20 rounded-lg pointer-events-none" />

      {/* Host */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8 z-10 max-w-xl"
      >
        <div className="inline-flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-gold gold-shimmer" />
          <span className="font-heading text-gold text-sm tracking-widest">LA SALA DE LAS PUERTAS</span>
          <Sparkles className="w-5 h-5 text-gold gold-shimmer" />
        </div>
        <div className="bg-muted/60 backdrop-blur border border-gold/20 rounded-xl p-4 mb-2">
          <p className="text-base sm:text-lg text-foreground">
            🎩 <span className="font-semibold">"¡Passsseeen a ver las puertas!</span> 
            <span className="text-muted-foreground"> Cada una esconde un panorama único en Santiago. ¡Elijan la que más les llame!"</span>
          </p>
        </div>
      </motion.div>

      {/* Doors */}
      <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 z-10 w-full max-w-3xl justify-center items-center">
        {doors.map((door, index) => {
          const Icon = door.icon;
          return (
            <motion.button
              key={door.letter}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.2, type: "spring", stiffness: 150 }}
              whileHover={{ scale: 1.06, y: -8 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectDoor(index)}
              className={`group relative w-full sm:w-52 cursor-pointer`}
            >
              {/* Door frame */}
              <div className={`relative bg-gradient-to-b ${door.color} rounded-t-[2rem] rounded-b-lg p-1 transition-shadow duration-500`}
                style={{ boxShadow: `0 0 25px ${door.glowColor}` }}
              >
                <div className="bg-background/10 backdrop-blur-sm rounded-t-[1.8rem] rounded-b-md py-10 sm:py-14 px-6 flex flex-col items-center gap-4 border border-white/10">
                  {/* Door letter */}
                  <span className="font-display text-6xl sm:text-7xl text-white drop-shadow-lg">
                    {door.letter}
                  </span>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center border border-white/20 group-hover:bg-white/25 transition-colors">
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Door name */}
                  <span className="font-heading text-xl tracking-widest text-white/90">
                    {door.name}
                  </span>

                  {/* Hint */}
                  <span className="text-xs text-white/50 font-medium">
                    {door.hint}
                  </span>

                  {/* Door knob */}
                  <div className="absolute right-4 top-1/2 w-4 h-4 rounded-full bg-gold/80 shadow-lg group-hover:bg-gold transition-colors" />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Bottom stage */}
      <div className="absolute bottom-0 left-0 right-0 h-16 stage-floor" />
    </div>
  );
};

export default DoorsRoom;
