import { useState } from "react";
import { MultiplayerCursor, cursorCSS } from "./MultiplayerCursor";
import { CSS } from "./data/styles";
import { ReactCanvas } from "./utils/canvas";
import { Navbar, Footer } from "./components/common/Navigation";
import { ProgressBar } from "./components/common/Elements";
import { LoadingScreen } from "./components/common/LoadingScreen";
import { HeroSection, AboutSection } from "./components/sections/HeroAbout";
import { SkillsSection } from "./components/sections/SkillsCourses";
import { ProjectsSection, ConnectSection } from "./components/sections/ProjectsConnect";


// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [appLoaded, setAppLoaded] = useState(false);

  const handleLoadingComplete = () => {
    setAppLoaded(true);
  };

  return (
    <>
      {/* Custom cursor visible everywhere */}
      <style>{CSS + cursorCSS}</style>

      {/* Loading Screen */}
      {!appLoaded && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* Main Content */}
      <MultiplayerCursor />
      <ProgressBar />
      <ReactCanvas />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ConnectSection />
        </main>
        <Footer />
      </div>
    </>
  );
}