'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export const AnimatedSection: React.FC<{ children: React.ReactNode; className?: string; staggerIdx?: number; blurIn?: boolean; }> = ({ children, className = '', staggerIdx = 0, blurIn = false }) => {
  const container = useRef<HTMLDivElement>(null);
  const delayMs = staggerIdx * 0.08; // 80ms to seconds for GSAP

  useGSAP(() => {
    if (!container.current) return;

    // Smooth GSAP animations
    if (blurIn) {
      gsap.fromTo(container.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: delayMs,
          ease: "power2.out",
          scrollTrigger: {
            trigger: container.current,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    } else {
      gsap.fromTo(container.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: delayMs,
          ease: "power2.out",
          scrollTrigger: {
            trigger: container.current,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    }
  }, { scope: container });

  return (
    <div
      ref={container}
      className={`${className}`}
    >
      {children}
    </div>
  );
}
