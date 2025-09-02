import { NavLink } from "react-router-dom";

export default function Navbar() {
  const link = "px-3 py-2 rounded hover:bg-gray-700";
  const active = "bg-gray-900";
  return (
    <nav className="bg-gray-800 text-white px-4 py-3 flex items-center justify-between">
      <div className="font-bold text-lg">⚽ Football Tactics</div>
      <div className="flex gap-2">
        <NavLink to="/" end className={({isActive}) => `${link} ${isActive ? active : ""}`}>Home</NavLink>
        <NavLink to="/formations" className={({isActive}) => `${link} ${isActive ? active : ""}`}>Formations</NavLink>
        <NavLink to="/drills" className={({isActive}) => `${link} ${isActive ? active : ""}`}>Drills</NavLink>
        <NavLink to="/players" className={({isActive}) => `${link} ${isActive ? active : ""}`}>Players</NavLink>
        <NavLink to="/tactics" className={({isActive}) => `${link} ${isActive ? active : ""}`}>Tactics Board</NavLink>
      </div>
    </nav>
  );
}