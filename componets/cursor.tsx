"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const innerRef = useRef(null);
  const outerRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const inner = innerRef.current;
    const outer = outerRef.current;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    const moveMouse = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", moveMouse);

    gsap.ticker.add(() => {
      gsap.to(inner, { x: mouseX, y: mouseY, ease: "none" });
      gsap.to(outer, { x: mouseX, y: mouseY, ease: "none" });
    });

    return () => {
      window.removeEventListener("mousemove", moveMouse);
    };
  }, []);

  return (
    <>
      {/* Cursor Markup */}
      <div ref={cursorRef} className="custom-cursor">
        <div ref={innerRef} className="cursor-inner"></div>
        <div ref={outerRef} className="cursor-outer"></div>
      </div>

      {/* Styles */}
      <style jsx>{`
        body {
          cursor: none;
        }

        .custom-cursor {
          position: fixed;
          top: 0;
          left: 0;
          pointer-events: none;
          z-index: 9999;
          width: 0;
          height: 0;
        }

        .cursor-inner,
        .cursor-outer {
          position: absolute;
          width: 7px;
          height: 7px;
          background-color: rgba(10, 209, 116, 0.932);
          border-radius: 60% 40% 60% 40% / 40% 60% 40% 60%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }

        .cursor-inner {
          box-shadow: 0 0 15px rgb(25, 0, 255);
          mix-blend-mode: difference;
        }
      `}</style>
    </>
  );
}
