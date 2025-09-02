import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import LandingPage from "./components/LandingPage";
import FormationsPage from "./pages/FormationsPage";
import DrillsPage from "./pages/DrillsPage";
import PlayersPage from "./pages/PlayersPage";
import TacticsBoard from "./components/TacticsBoard";

function Navbar() {
  return (
    <nav className="bg-gray-800 text-white px-4 py-3 flex items-center justify-between">
      <div className="font-bold text-lg">⚽ Football Tactics</div>
      <div className="flex gap-3">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/formations" className="hover:underline">Formations</Link>
        <Link to="/drills" className="hover:underline">Drills</Link>
        <Link to="/players" className="hover:underline">Players</Link>
        <Link to="/tactics" className="hover:underline">Tactics Board</Link>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="max-w-5xl mx-auto">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/formations" element={<FormationsPage />} />
          <Route path="/drills" element={<DrillsPage />} />
          <Route path="/players" element={<PlayersPage />} />
          <Route path="/tactics" element={<TacticsBoard formation="4-3-3" />} />
        </Routes>
      </div>
    </Router>
  );
}