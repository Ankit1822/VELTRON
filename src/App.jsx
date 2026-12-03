
import { useState } from "react";
import { AnimatePresence } from "motion/react";

import Loader from "./components/Loader";
import Intro from "./sections/Intro";

import Hero from "./sections/Hero";
import Collection from "./sections/Collection";
import Featured from "./sections/Featured";
import Footer from "./sections/Footer";
import CarShowcase from "./sections/CarShowcase";
import Performance from "./sections/Performance";

function App() {
  const [stage, setStage] = useState("loader");
  const [selectedCar, setSelectedCar] = useState(null);

  return (
    <main className="min-h-screen bg-black text-white">

      {/* LOADER */}
      <AnimatePresence mode="wait">
        {stage === "loader" && (
          <Loader
            key="loader"
            onComplete={() => setStage("intro")}
          />
        )}
      </AnimatePresence>

      {/* INTRO */}
      <AnimatePresence mode="wait">
        {stage === "intro" && (
          <Intro
            key="intro"
            onComplete={() => setStage("home")}
          />
        )}
      </AnimatePresence>

      {/* MAIN WEBSITE */}
      {stage === "home" && (
        <AnimatePresence mode="wait">

          {selectedCar ? (
            <CarShowcase
              key={selectedCar.id}
              car={selectedCar}
              onBack={() => setSelectedCar(null)}
            />
          ) : (
            <div key="home">

              <Hero />

              <Collection
                onSelect={setSelectedCar}
              />

              <Featured
                onSelect={setSelectedCar}
              />

              <Performance />

              <Footer />

            </div>
          )}

        </AnimatePresence>
      )}

    </main>
  );
}

export default App;
