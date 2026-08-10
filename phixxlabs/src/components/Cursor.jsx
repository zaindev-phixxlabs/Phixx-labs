import { useEffect, useState } from "react";

export default function Cursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
//   const [, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e) => {
      const cursor = document.getElementById("tech-cursor");
      const trail = document.getElementById("cursor-trail");
      const glow = document.getElementById("cursor-glow");
      
      if (cursor) {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
      }
      if (trail) {
        setTimeout(() => {
          trail.style.left = e.clientX + "px";
          trail.style.top = e.clientY + "px";
        }, 50);
      }
      if (glow) {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    
    const handleHoverStart = (e) => {
      const interactive = e.target.matches('button, a, input, textarea, select, [role="button"], .btn, .link, .card, .project');
      if (interactive) setIsHovering(true);
    };

    const handleHoverEnd = () => setIsHovering(false);

    document.addEventListener("mousemove", moveCursor);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseover", handleHoverStart);
    document.addEventListener("mouseout", handleHoverEnd);

    return () => {
      document.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseover", handleHoverStart);
      document.removeEventListener("mouseout", handleHoverEnd);
    };
  }, []);

  return (
    <>
      {/* Main cursor */}
      <div 
        id="tech-cursor"
        className={`tech-cursor ${isHovering ? 'hover' : ''} ${isClicking ? 'click' : ''}`}
      />
      
      {/* Glow effect */}
      <div 
        id="cursor-glow"
        className={`cursor-glow ${isHovering ? 'hover' : ''}`}
      />
      
      {/* Trail effect */}
      <div 
        id="cursor-trail"
        className={`cursor-trail ${isHovering ? 'hover' : ''}`}
      />
      
      {/* Data particles */}
      <div className="cursor-particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>
    </>
  );
}