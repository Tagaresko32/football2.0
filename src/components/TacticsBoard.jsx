import { useEffect, useRef, useState } from "react";
import Pitch from "./Pitch";
import { FORMATIONS } from "../data/formations";

export default function TacticsBoard({ formation = "4-3-3" }) {
  // Load initial positions from the formation map
  const [players, setPlayers] = useState(FORMATIONS[formation] || []);
  const [ball, setBall] = useState({ x: 50, y: 50 });

  // Reset positions when formation changes
  useEffect(() => {
    setPlayers(FORMATIONS[formation] || []);
  }, [formation]);

  // Pointer drag state
  const containerRef = useRef(null);
  const dragRef = useRef({ type: null, index: null, active: false });

  const pct = (clientX, clientY) => {
    const rect = containerRef.current.getBoundingClientRect();
    // Clamp within container bounds
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    return { x, y };
  };

  const onPointerDownPlayer = (i, e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = { type: "player", index: i, active: true };
  };

  const onPointerDownBall = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = { type: "ball", index: null, active: true };
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active || !containerRef.current) return;
    const { x, y } = pct(e.clientX, e.clientY);

    if (dragRef.current.type === "player") {
      const i = dragRef.current.index;
      setPlayers((prev) => {
        const next = [...prev];
        next[i] = { ...next[i], x, y };
        return next;
      });
    } else if (dragRef.current.type === "ball") {
      setBall({ x, y });
    }
  };

  const onPointerUp = (e) => {
    dragRef.current = { type: null, index: null, active: false };
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div
        ref={containerRef}
        className="relative rounded-xl overflow-hidden select-none"
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {/* Background pitch (SVG) */}
        <Pitch className="pointer-events-none" />

        {/* Overlay (same aspect ratio area, absolute children) */}
        <div className="absolute inset-0">
          {/* Draggable ball */}
          <div
            role="button"
            aria-label="Ball"
            onPointerDown={onPointerDownBall}
            style={{
              left: `${ball.x}%`,
              top: `${ball.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            className="absolute w-4 h-4 bg-white rounded-full shadow shadow-black/50 cursor-grab active:cursor-grabbing border border-black/40"
          />

          {/* Players */}
          {players.map((p, i) => (
            <div
              key={i}
              role="button"
              aria-label={`Player ${p.role || i + 1}`}
              onPointerDown={(e) => onPointerDownPlayer(i, e)}
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                transform: "translate(-50%, -50%)",
              }}
              className="absolute w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-bold
                         flex items-center justify-center shadow shadow-black/40 cursor-grab active:cursor-grabbing"
            >
              {p.role ? p.role[0] : "P"}
            </div>
          ))}
        </div>
      </div>

      {/* Small legend / controls */}
      <div className="mt-3 flex items-center justify-between text-sm text-gray-600">
        <div>
          Formation: <span className="font-medium">{formation}</span>
        </div>
        <div className="flex gap-2">
          <button
            className="px-3 py-1 rounded border hover:bg-gray-50"
            onClick={() => setPlayers(FORMATIONS[formation] || [])}
            title="Reset players to default spots"
          >
            Reset Players
          </button>
          <button
            className="px-3 py-1 rounded border hover:bg-gray-50"
            onClick={() => setBall({ x: 50, y: 50 })}
            title="Center the ball"
          >
            Center Ball
          </button>
        </div>
      </div>
    </div>
  );
}
