import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import WelcomeScreen from "@/components/WelcomeScreen";
import DoorsRoom from "@/components/DoorsRoom";
import DoorReveal from "@/components/DoorReveal";

type Screen = "welcome" | "doors" | "reveal";

const Index = () => {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [selectedDoor, setSelectedDoor] = useState<number>(0);

  const handleEnter = () => setScreen("doors");

  const handleSelectDoor = (door: number) => {
    setSelectedDoor(door);
    setScreen("reveal");
  };

  const handleBack = () => setScreen("doors");

  const handleNavigate = (door: number) => {
    setSelectedDoor(door);
  };

  return (
    <AnimatePresence mode="wait">
      {screen === "welcome" && (
        <motion.div key="welcome" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <WelcomeScreen onEnter={handleEnter} />
        </motion.div>
      )}
      {screen === "doors" && (
        <motion.div key="doors" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <DoorsRoom onSelectDoor={handleSelectDoor} />
        </motion.div>
      )}
      {screen === "reveal" && (
        <motion.div key={`reveal-${selectedDoor}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <DoorReveal doorIndex={selectedDoor} onBack={handleBack} onNavigate={handleNavigate} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Index;
