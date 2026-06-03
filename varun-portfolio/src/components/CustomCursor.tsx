"use client";
import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => { pos.current = { x: e.clientX, y: e.clientY }; };
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    // hover detection
    const targets = "a,button,input,textarea,[data-hover]";
    const els = document.querySelectorAll(targets);
    const enter = () => setHovering(true);
    const leave = () => setHovering(false);
    const ob = new MutationObserver(() => {
      document.querySelectorAll(targets).forEach(el => {
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mouseleave", leave);
      });
    });
    ob.observe(document.body, { childList: true, subtree: true });
    els.forEach(el => { el.addEventListener("mouseenter", enter); el.addEventListener("mouseleave", leave); });

    let raf: number;
    const animate = () => {
      if (dotRef.current) {
        dotRef.current.style.left = pos.current.x + "px";
        dotRef.current.style.top = pos.current.y + "px";
      }
      ring.current.x += (pos.current.x - ring.current.x) * 0.13;
      ring.current.y += (pos.current.y - ring.current.y) * 0.13;
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + "px";
        ringRef.current.style.top = ring.current.y + "px";
      }
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(raf);
      ob.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background] duration-150"
        style={{
          width: clicking ? 8 : hovering ? 18 : 12,
          height: clicking ? 8 : hovering ? 18 : 12,
          background: hovering ? "#a78bfa" : "#7c3aed",
          boxShadow: "0 0 18px #7c3aed, 0 0 40px rgba(124,58,237,0.3)",
        }}
      />
      <div
        ref={ringRef}
        className="fixed pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,border-color] duration-300"
        style={{
          width: hovering ? 56 : 38,
          height: hovering ? 56 : 38,
          border: `1.5px solid ${hovering ? "#a78bfa" : "rgba(167,139,250,0.5)"}`,
        }}
      />
    </>
  );
}
