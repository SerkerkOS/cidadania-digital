import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Questionnaire } from "./components/Questionnaire";
import { Dashboard } from "./components/Dashboard";
import { CearaMap } from "./components/CearaMap";
import { ScreenTimeSimulator } from "./components/ScreenTimeSimulator";
import { MathSection } from "./components/MathSection";
import { Gamification } from "./components/Gamification";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-white">
      <Navigation />
      <Hero />
      <About />
      <Questionnaire />
      <Dashboard />
      <CearaMap />
      <ScreenTimeSimulator />
      <MathSection />
      <Gamification />
      <Footer />
    </div>
  );
}