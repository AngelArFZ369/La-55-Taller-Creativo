"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./OpeningLoading.css";
import ShinyText from "./ShinyText";

export const OpeningLoading = () => {
  const [isVisible, setIsVisible] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const forceLoading = params.get("force_loading") === "1" || params.get("clear_storage") === "1";
    const hasLoaded = sessionStorage.getItem("la55_initial_load");

    if (forceLoading) {
      sessionStorage.removeItem("la55_initial_load");
    }

    if (!hasLoaded || forceLoading) {
      setIsVisible(true);
      document.body.style.overflow = "hidden";
    }
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("la55_initial_load", "true");
          document.documentElement.classList.remove("loading-active");
          setIsVisible(false);
          document.body.style.overflow = "auto";
        }
      });

      // 1. Looping 3D Animation for Logo (Floating + Tilt)
      gsap.set(logoRef.current, { transformPerspective: 1200 });
      gsap.to(logoRef.current, {
        y: -25,
        rotateY: 25,
        rotateX: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // 2. Initial brand reveal
      tl.to(contentRef.current, {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power3.out",
        delay: 0.5
      });

      // 3. The 3.5-second brand hold
      tl.to({}, { duration: 3.5 }); 

      // 4. Logo fade out
      tl.to(contentRef.current, {
        opacity: 0,
        y: -40,
        duration: 0.8,
        ease: "power2.in"
      });

      // 5. Suspension pause
      tl.to({}, { duration: 0.5 });

      // 6. Iris Grow Reveal (Using hardware-accelerated SVG radius)
      tl.to(circleRef.current, {
        attr: { r: "150%" }, // Using percentage r for SVG responsiveness
        duration: 3, // Very cinematic reveal
        ease: "power2.inOut",
        onStart: () => {
          // REMOVE anti-flicker class exactly when the iris starts opening
          document.documentElement.classList.remove("loading-active");
          // Dispatched event to synchronize all internal page animations
          window.dispatchEvent(new CustomEvent("iris-reveal-start"));
        }
      });
    });

    return () => ctx.revert();
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="opening-loader-container">
      <svg 
        className="iris-svg-overlay" 
        width="100%" 
        height="100%" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <mask id="openingIrisMask">
            {/* White covers the screen with black background */}
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            {/* Black creates the hole through which the site is seen */}
            <circle ref={circleRef} cx="50%" cy="50%" r="0" fill="black" />
          </mask>
        </defs>
        {/* This rect is the solid cover, masked to reveal what's behind */}
        <rect x="0" y="0" width="100%" height="100%" fill="#060010" mask="url(#openingIrisMask)" />
      </svg>

      <div className="opening-content" ref={contentRef} style={{ opacity: 0, transform: "scale(0.9)" }}>
        <div className="branding-wrapper">
          <img 
            ref={logoRef}
            src="/logo-la55.png" 
            alt="Logo" 
            className="opening-logo" 
          />
          <ShinyText
            text="LA 55 TALLER CREATIVO"
            disabled={false}
            speed={3}
            className="opening-shiny-text"
            color="rgba(255,255,255,0.7)"
            shineColor="#3b82f6"
            spread={150}
          />
        </div>
      </div>
    </div>
  );
};
