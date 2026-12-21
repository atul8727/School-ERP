'use client'

import React, { useState, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

// ─── Color tokens ─────────────────────────────────────────────────────────────
const C = {
  pageBg: "#F8F9FC",
  sectionDark: "#1E4E6D",
  orange: "#F0970A",
  orangeLight: "rgba(240,151,10,0.15)",
  white: "#ffffff",
  cardGlass: "rgba(255,255,255,0.07)",
  cardGlassBorder: "rgba(255,255,255,0.12)",
  textWhite: "#ffffff",
  textMuted: "rgba(255,255,255,0.5)",
  textBody: "rgba(255,255,255,0.88)",
};

// ─── Data ─────────────────────────────────────────────────────────────────────
// NOTE: Replace with real testimonials from actual customers before production
const testimonials = [
  { 
    id: 0,  
    name: "Mrs. Sharma",      
    role: "Principal, Delhi Public School",        
    img: "/assets/avtar/Mrs. Sharma-avtar.webp",  
    text: "ConnectSkool reduced our attendance management time by 70%. The biometric integration with parent notifications has been a game-changer.",
    feature: "Attendance Management"
  },
  { 
    id: 1,  
    name: "Mr. Patel",       
    role: "Administrator, St. Mary's School",       
    img: "/assets/avtar/Mr. Patel-avtar.webp",  
    text: "Fee collection used to take weeks. Now with ConnectSkool's online payment system, we collect 95% of fees within the first week.",
    feature: "Fee Management"
  },
  { 
    id: 2,  
    name: "Dr. Mehta", 
    role: "Director, Green Valley Academy",      
    img: "/assets/avtar/Dr. Mehta-avtar.webp",  
    text: "The exam management system has eliminated errors in report cards. We generate results for 2000+ students in minutes, not days.",
    feature: "Exam Management"
  },
  { 
    id: 3,  
    name: "Ms. Reddy",     
    role: "Parent Coordinator, Sunshine School",  
    img: "/assets/avtar/Ms. Reddy-avtar.webp",  
    text: "Parent communication has improved dramatically. Real-time updates on attendance, homework, and exam results keep parents engaged.",
    feature: "Parent Communication"
  },
  { 
    id: 4,  
    name: "Mr. Kumar",     
    role: "Head of IT, Modern School",       
    img: "/assets/avtar/Mr. Kumar-avtar.webp",  
    text: "As a technical person, I appreciate the security features. Role-based access and data encryption give us peace of mind.",
    feature: "Data Security"
  },
  { 
    id: 5,  
    name: "Mrs. Singh",    
    role: "Accountant, Cambridge School",      
    img: "/assets/avtar/Mrs. Singh-avtar.webp",  
    text: "ConnectSkool simplified our financial reconciliation. We now generate accurate expense reports in real-time.",
    feature: "Financial Management"
  },
  { 
    id: 6,  
    name: "Mr. Nair",       
    role: "Transport Coordinator, Global School",   
    img: "/assets/avtar/Mr. Nair-avtar.webp",  
    text: "GPS tracking and route optimization have reduced our transport costs by 25%. Parents love the real-time bus tracking.",
    feature: "Transport Management"
  },
  { 
    id: 7,  
    name: "Dr. Gupta",    
    role: "Director, Presidency School",       
    img: "/assets/avtar/Dr. Gupta-avtar.webp",  
    text: "We manage 5 campuses with ConnectSkool. Multi-campus reporting and centralized administration have streamlined our operations.",
    feature: "Multi-Campus Management"
  },
  { 
    id: 8,  
    name: "Mrs. Iyer",  
    role: "Head of Academics, Beacon School",          
    img: "/assets/avtar/Mrs. Iyer-avtar.webp",  
    text: "The academic dashboard gives me complete visibility into student performance across all subjects and classes.",
    feature: "Academic Analytics"
  },
];
 
// ─── 5-Star Row ───────────────────────────────────────────────────────────────
function Stars({ isActive }) {
  return (
    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars rating">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill={isActive ? C.orange : "rgba(240,151,10,0.75)"}
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

// ─── Single Card ──────────────────────────────────────────────────────────────
function Card({ item, position, onCardClick }) {
  const [hovered, setHovered] = useState(false);
  const isActive = position === 0;

  const bg = isActive ? C.white : hovered ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.06)";
  const bdr = isActive
    ? "1.5px solid rgba(240,151,10,0.65)"
    : hovered
      ? "1px solid rgba(240,151,10,0.45)"
      : "1px solid rgba(255,255,255,0.12)";
  const quoteColor = isActive ? "#1E4E6D" : "rgba(255,255,255,0.88)";
  const nameColor = isActive ? "#0F2D40" : "#ffffff";
  const roleColor = isActive ? "#64748B" : "rgba(255,255,255,0.6)";
  const opacity = Math.abs(position) > 1 ? 0 : Math.abs(position) === 1 ? 0.78 : 1;

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (position !== 0) onCardClick(position);
    }
  }, [position, onCardClick]);

  return (
    <motion.div
      onClick={() => onCardClick(position)}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={Math.abs(position) <= 1 ? 0 : -1}
      aria-label={`${item.name}'s testimonial about ${item.feature} - ${isActive ? 'Active' : 'Click to view'}`}
      aria-current={isActive ? 'true' : 'false'}
      animate={{
        x: `${position * 364}px`,
        y: isActive ? -6 : 0,
        scale: isActive ? 1.02 : Math.abs(position) === 1 ? 0.94 : 0.86,
        opacity,
        zIndex: isActive ? 10 : Math.abs(position) === 1 ? 5 : 1,
      }}
      transition={{ type: "spring", stiffness: 270, damping: 28 }}
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        translateX: "-50%",
        translateY: "-50%",
        width: "min(340px, calc(100vw - 88px))",
        height: 248,
        background: bg,
        border: bdr,
        borderRadius: 18,
        padding: "22px 22px 20px",
        cursor: isActive ? "default" : "pointer",
        boxShadow: isActive ? "0 20px 44px -16px rgba(10,30,45,0.45)" : "none",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        userSelect: "none",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Top: Feature Badge + Stars */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <Stars isActive={isActive} />
          <span
            className="text-[10px] font-semibold uppercase tracking-wide px-2.5 py-0.5 rounded-full whitespace-nowrap"
            style={{
              background: isActive ? C.orangeLight : "rgba(255,255,255,0.1)",
              color: isActive ? "#C97A04" : "rgba(255,255,255,0.7)",
            }}
          >
            {item.feature}
          </span>
        </div>

        {/* Quote */}
        <p
          className="text-[13.5px] leading-relaxed font-normal line-clamp-4"
          style={{ color: quoteColor }}
        >
          "{item.text}"
        </p>
      </div>

      {/* Bottom: Author */}
      <div
        className="flex items-center gap-3 pt-3.5 mt-3"
        style={{
          borderTop: isActive
            ? "1px solid rgba(30,78,109,0.08)"
            : "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div className="relative w-10 h-10 shrink-0">
          <Image
            src={item.img}
            alt={`${item.name} - ${item.role}`}
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-cover"
            style={{
              border: isActive ? `1.5px solid ${C.orange}` : "1.5px solid rgba(255,255,255,0.22)",
            }}
            unoptimized={item.img.startsWith('http')}
          />
        </div>
        <div className="min-w-0 text-left">
          <p className="text-[13px] font-semibold leading-tight truncate" style={{ color: nameColor }}>
            {item.name}
          </p>
          <p className="text-[11.5px] leading-tight mt-0.5 truncate" style={{ color: roleColor }}>
            {item.role}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Dot Indicators ──────────────────────────────────────────────────────────
function Dots({ total, current, onClick }) {
  return (
    <div className="flex items-center gap-1.5" role="tablist" aria-label="Testimonial navigation">
      {[...Array(total)].map((_, i) => (
        <button
          key={i}
          role="tab"
          aria-selected={i === current}
          aria-label={`Go to testimonial ${i + 1}`}
          onClick={() => onClick(i)}
          style={{
            width: i === current ? 20 : 6,
            height: 6,
            borderRadius: 4,
            background: i === current ? C.orange : "rgba(255,255,255,0.28)",
            transition: "all 0.25s ease",
            border: 'none',
            cursor: 'pointer',
          }}
          className="focus:outline-none focus:ring-2 focus:ring-[#F0970A] focus:ring-offset-2 focus:ring-offset-[#1E4E6D]"
        />
      ))}
    </div>
  );
}

// ─── Nav Button ───────────────────────────────────────────────────────────────
function NavBtn({ onClick, children, label }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      whileTap={{ scale: 0.92 }}
      onClick={onClick}
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 36,
        height: 36,
        borderRadius: "50%",
        border: hovered ? `1px solid ${C.orange}` : "1px solid rgba(255,255,255,0.22)",
        background: hovered ? C.orange : "rgba(255,255,255,0.06)",
        color: C.white,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all .18s",
        outline: "none",
      }}
      className="focus:ring-2 focus:ring-[#F0970A] focus:ring-offset-2 focus:ring-offset-[#1E4E6D]"
    >
      {children}
    </motion.button>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = testimonials.length;

  // Auto-rotate testimonials every 5 seconds
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % total);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, total]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % total);
  }, [total]);

  const goTo = useCallback((index) => {
    setCurrent(index);
  }, []);

  const handleCardClick = useCallback((position) => {
    if (position !== 0) {
      setCurrent((c) => (c + position + total) % total);
    }
  }, [total]);

  const allVisible = [-2, -1, 0, 1, 2].map((offset) => ({
    item: testimonials[(current + offset + total) % total],
    position: offset,
    key: (current + offset + total) % total,
  }));

  return (
    <section
      style={{ backgroundColor: C.pageBg }}
      className="w-full py-10 md:py-14 px-6"
      aria-labelledby="testimonials-heading"
    >
      {/* Dark section → #1E4E6D */}
      <div
        className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-3xl px-5 py-9 md:px-10 md:py-11 border border-white/10 shadow-[0_24px_60px_-20px_rgba(30,78,109,0.38)]"
        style={{ backgroundColor: C.sectionDark }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        {/* Subtle decorative glows */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#F0970A]/15 blur-[90px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-blue-400/10 blur-[90px]"
          aria-hidden="true"
        />

        <div className="relative z-10">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-center mb-7"
          >
            <span
              className="inline-block text-[11px] font-medium uppercase tracking-[0.16em] px-3.5 py-1 rounded-full mb-3 border border-[#F0970A]/25"
              style={{ background: C.orangeLight, color: C.orange }}
            >
              ★ Testimonials
            </span>
            <h2
              id="testimonials-heading"
              className="text-white text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight tracking-tight mb-2"
            >
              What <span style={{ color: C.orange }}>Schools Say</span> About ConnectSkool
            </h2>
            <p className="text-blue-100/70 text-sm md:text-base font-normal max-w-xl mx-auto">
              Real feedback from principals, administrators, and educators using ConnectSkool.
            </p>
          </motion.div>

          {/* Cards carousel */}
          <div
            className="relative overflow-hidden mx-auto"
            style={{ height: 276 }}
            role="region"
            aria-label="Testimonial carousel"
            aria-live="polite"
          >
            {allVisible.map(({ item, position, key }) => (
              <Card key={key} item={item} position={position} onCardClick={handleCardClick} />
            ))}
          </div>

          {/* Inline controls: Prev • Dots • Next */}
          <div className="flex items-center justify-center gap-4 mt-5">
            <NavBtn onClick={prev} label="Previous testimonial">
              <ChevronLeft size={18} aria-hidden="true" />
            </NavBtn>
            <Dots total={total} current={current} onClick={goTo} />
            <NavBtn onClick={next} label="Next testimonial">
              <ChevronRight size={18} aria-hidden="true" />
            </NavBtn>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center mt-6"
          >
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F0970A] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(240,151,10,0.45)] transition-all duration-200 hover:bg-white hover:text-[#1E4E6D] focus:outline-none focus:ring-2 focus:ring-[#F0970A] focus:ring-offset-2 focus:ring-offset-[#1E4E6D]"
              aria-label="Book a free demo to experience ConnectSkool"
            >
              Book Free Demo
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}