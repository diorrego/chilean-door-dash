import { useEffect } from "react";
import { motion } from "framer-motion";
import { Building2, Beer, Wine, Mountain, Clock, MapPin, ArrowLeft, ChevronRight, ChevronLeft, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

interface DoorRevealProps {
  doorIndex: number;
  onBack: () => void;
  onNavigate: (door: number) => void;
}

const doorData = [
  {
    letter: "S",
    name: "Sky — Alturas de Santiago",
    color: "from-door-sky to-blue-700",
    textColor: "text-door-sky",
    icon: Building2,
    hostQuote: "¡Eeeeeso! ¡Van a ver Santiago desde las nubes, compadres! 🏙️",
    activities: [
      {
        time: "13:00",
        title: "Mirador Sky Costanera",
        description: "El mirador más alto de Latinoamérica. Santiago a sus pies desde 300 metros de altura.",
        icon: Building2,
      },
      {
        time: "13:30",
        title: "Almuerzo en Sky 300 Bar & Coffee",
        description: "Comida con la mejor vista panorámica de la ciudad. ¡Una experiencia inolvidable!",
        icon: MapPin,
      },
      {
        time: "16:00",
        title: "Caminata por el Cerro Santa Lucía",
        description: "Paseo por el cerro histórico más emblemático de Santiago. Jardines, fuentes y mirador colonial.",
        icon: Mountain,
      },
    ],
  },
  {
    letter: "P",
    name: "Popular — Bohemia Chilena",
    color: "from-door-popular to-red-800",
    textColor: "text-door-popular",
    icon: Beer,
    hostQuote: "¡Aquí se viene con hambre y con sed, poh! ¡La auténtica experiencia chilena! 🍺",
    activities: [
      {
        time: "13:00",
        title: "Almuerzo en La Piojera",
        description: "El bar más icónico y popular de Santiago. Terremotos, arrollados y la verdadera vida chilena.",
        icon: Beer,
      },
      {
        time: "16:00",
        title: "Cerro San Cristóbal en Teleférico",
        description: "Subida en teleférico al punto más alto de Santiago. Vista 360° y la Virgen del cerro.",
        icon: Mountain,
      },
    ],
  },
  {
    letter: "V",
    name: "Viña — Experiencia Vinícola",
    color: "from-door-vina to-purple-900",
    textColor: "text-door-vina",
    icon: Wine,
    hostQuote: "¡Para los de paladar fino! ¡Vinos premium y buena mesa, señoras y señores! 🍷",
    activities: [
      {
        time: "11:00",
        title: "Visita a Viña Concha y Toro",
        description: "Tour por una de las viñas más famosas del mundo. Degustación de vinos premium y la legendaria Casillero del Diablo.",
        icon: Wine,
      },
      {
        time: "14:00",
        title: "Almuerzo en Bar Liguria",
        description: "Restaurante clásico santiaguino. Cocina chilena de autor en un ambiente con mucha onda.",
        icon: MapPin,
      },
    ],
  },
];

const DoorReveal = ({ doorIndex, onBack, onNavigate }: DoorRevealProps) => {
  const door = doorData[doorIndex];
  const Icon = door.icon;

  useEffect(() => {
    // Fire confetti on reveal
    const timer = setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#d4a017", "#c0392b", "#8e44ad", "#2980b9"],
      });
    }, 400);
    return () => clearTimeout(timer);
  }, [doorIndex]);

  const prevDoor = (doorIndex - 1 + 3) % 3;
  const nextDoor = (doorIndex + 1) % 3;

  return (
    <div className="min-h-screen curtain-bg flex flex-col items-center relative overflow-hidden px-4 py-6">
      {/* Stage lights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-60 bg-gradient-to-b from-gold/15 to-transparent rounded-full blur-3xl spotlight" />

      {/* Gold frame */}
      <div className="absolute inset-3 sm:inset-6 border border-gold/20 rounded-lg pointer-events-none" />

      <div className="max-w-lg w-full z-10 flex flex-col items-center">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="self-start flex items-center gap-2 text-gold/70 hover:text-gold transition-colors mb-4 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a las puertas
        </motion.button>

        {/* Door header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="text-center mb-6"
        >
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-b ${door.color} mb-3 shadow-lg`}>
            <span className="font-display text-4xl text-white">{door.letter}</span>
          </div>
          <h2 className={`font-display text-2xl sm:text-3xl ${door.textColor}`}>
            Puerta {door.letter}
          </h2>
          <p className="font-heading text-lg tracking-wider text-foreground/80 mt-1">{door.name}</p>
        </motion.div>

        {/* Host comment */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-muted/60 backdrop-blur border border-gold/20 rounded-xl p-4 mb-6 w-full"
        >
          <p className="text-foreground">
            🎩 <span className="font-semibold">Don Francisco:</span>{" "}
            <span className="text-muted-foreground italic">"{door.hostQuote}"</span>
          </p>
        </motion.div>

        {/* Itinerary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full space-y-4 mb-8"
        >
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="font-heading text-sm tracking-widest text-gold">ITINERARIO</span>
          </div>

          {door.activities.map((activity, i) => {
            const ActivityIcon = activity.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.15 }}
                className="bg-muted/40 border border-border rounded-xl p-4 flex gap-4"
              >
                <div className={`flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-b ${door.color} flex items-center justify-center`}>
                  <ActivityIcon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-3.5 h-3.5 text-gold" />
                    <span className="font-heading text-sm tracking-wider text-gold">{activity.time}</span>
                  </div>
                  <h3 className="font-semibold text-foreground text-sm sm:text-base">{activity.title}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm mt-1 leading-relaxed">{activity.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Navigation between doors */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex items-center gap-4 w-full justify-between"
        >
          <button
            onClick={() => onNavigate(prevDoor)}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors bg-muted/40 border border-border rounded-lg px-4 py-2.5"
          >
            <ChevronLeft className="w-4 h-4" />
            Puerta {doorData[prevDoor].letter}
          </button>
          <button
            onClick={() => onNavigate(nextDoor)}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors bg-muted/40 border border-border rounded-lg px-4 py-2.5"
          >
            Puerta {doorData[nextDoor].letter}
            <ChevronRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>

      {/* Bottom stage */}
      <div className="absolute bottom-0 left-0 right-0 h-16 stage-floor" />
    </div>
  );
};

export default DoorReveal;
