"use client";

import { useState} from "react";
const circles = [
  { id: 0, pos: "left-[200px] top-0" },
  { id: 1, pos: "left-[130px] top-[130px]" },
  { id: 2, pos: "left-[270px] top-[130px]" },
  { id: 3, pos: "left-0 top-[200px]" },
  { id: 4, pos: "left-[200px] top-[200px]" },
  { id: 5, pos: "left-[400px] top-[200px]" },
  { id: 6, pos: "left-[130px] top-[270px]" },
  { id: 7, pos: "left-[270px] top-[270px]" },
  { id: 8, pos: "left-[200px] top-[400px]" },
];

const colors = [
  "#ff0019ff",
  "#0991f8ff",
  "#55f067ff",
  "#ffd500ff",
  "#ff8c00ff",
  "#6200ffff",
  "#fc2d7cff",
  "#314428",
  "#0acad8"
]

export default function Animation() {
  // order stores the IDs of circles in the order they were clicked
  const [order, setOrder] = useState<number[]>([]);
  const [isClearing, setIsClearing] = useState(false);
  const handleClick = (id: number) => {
    if (order.includes(id) || isClearing) return;

    const newOrder = [...order, id];
    setOrder(newOrder);

    // If it's the last circle then start clearing the sequence
    if (newOrder.length === circles.length) {
      startClearing(newOrder);
    }
  };

  const startClearing = (currentOrder: number[]) => {
    setIsClearing(true);
    
    // reversing the order array 
    const reversed = [...currentOrder].reverse();

    reversed.forEach((id, index) => {
      setTimeout(() => {
        setOrder((prev) => prev.filter((item) => item !== id));
        
        // If it's the very last one to be removed, reset the lock
        if (index === reversed.length - 1) {
          setIsClearing(false);
        }
      }, (index + 1) * 500);
    });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black font-sans">
      <div className="relative h-[520px] w-[520px]">
        {circles.map((circle) => {
          const isClicked = order.includes(circle.id);
          // color time 
          const color = colors[circle.id % colors.length];
          return (
            <div
              key={circle.id}
              onClick={() => handleClick(circle.id)}
              className={`absolute h-[120px] w-[120px] cursor-pointer rounded-full border border-white/40 transition-colors duration-300 ${circle.pos}`}
              style={{
                backgroundColor: isClicked ? color : "transparent",
                // Disable clicking if already clicked or if we are auto-clearing
                pointerEvents: isClicked || isClearing ? "none" : "auto",
              }}
            />
          );
        })}
      </div>
      <p className="mt-8 text-sm text-white/40 uppercase">
        {isClearing ? "Clearing..." : `${order.length} / ${circles.length} clicked`}
      </p>
    </div>
  );
}