import { ReactLenis } from "lenis/react";
import { useTransform, motion, useScroll } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    title: "Atmospheric Water Generator (FYP)",
    description: "Solar-powered water generation system using condensation technology.",
    src: "/images/projects/Solar-Powered-AWG.png",
    link: "",
    color: "#5196fd",
    githubLink: "",
    liveLink: "",
  },
  {
    title: "Military Self-Stabilizing Platform (ICAT 2024-25)",
    description: "Embedded stabilization platform for dynamic environments — 1st Place ICAT 2024.",
    src: "/images/projects/Self Stabilizing Platefrom.png",
    link: "",
    color: "#f58b57",
    githubLink: "",
    liveLink: "",
  },
  {
    title: "Smart Shoe for the Visually Impaired",
    description: "Obstacle detection and alert system using sensors and embedded control.",
    src: "/images/projects/Smart Shoe.png",
    link: "",
    color: "#9b59b6",
    githubLink: "",
    liveLink: "",
  },
  {
    title: "Autonomous UGV",
    description: "Embedded monitoring and autonomous control system for rescue operations.",
    src: "/images/projects/UGV.png",
    link: "",
    color: "#50bfa0",
    githubLink: "",
    liveLink: "",
  },
  {
    title: "Line Following Robot",
    description: "High-speed sensor-based autonomous line follower on a custom PCB.",
    src: "/images/projects/Line Follower.png",
    link: "",
    color: "#e74c3c",
    githubLink: "",
    liveLink: "",
  },
  {
    title: "ESP32-Based Drone",
    description: "Wireless drone with embedded communication and motor control integration, using ESP32 and custom built ESC on PCB.",
    src: "/images/projects/Drone.png",
    link: "",
    color: "#3498db",
    githubLink: "",
    liveLink: "",
  },
  {
    title: "IoT Weather Station",
    description: "Wireless environmental monitoring and data acquisition system.",
    src: "/images/projects/Weather_station.png",
    link: "",
    color: "#2ecc71",
    githubLink: "",
    liveLink: "",
  },
  {
    title: "Power Electronics & Automation Projects",
    description: "Pure Sine Wave Inverter, Buck Converter, and other power conversion systems on a custom PCB board.",
    src: "/images/projects/Inverter.png",
    link: "",
    color: "#f1c40f",
    githubLink: "",
    liveLink: "",
  },
  {
    title: "PCB & Hardware Development",
    description: "Custom PIC18F Development Board PCB, Component Tester, Audio Amplifier, Emergency Light.",
    src: "/images/projects/PIC18F Custom Board Home Automation.png",
    link: "",
    color: "#8e44ad",
    githubLink: "",
    liveLink: "",
  },
];

export default function Projects1() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <ReactLenis root>
      <main className="bg-black" ref={container}>
        <ScrollIndicator />
        <section className="text-white w-full bg-slate-950">
          {projects.map((project, i) => {
            const targetScale = 1 - (projects.length - i) * 0.05;
            return (
              <Card
                key={`p_${i}`}
                i={i}
                url={project.link}
                src={project.src}
                title={project.title}
                color={project.color}
                description={project.description}
                progress={scrollYProgress}
                range={[i / projects.length, 1]}
                targetScale={targetScale}
              />
            );
          })}
        </section>
      </main>
    </ReactLenis>
  );
}

// Scroll indicator fixed at bottom center to hint more content
const ScrollIndicator = () => (
  <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
    <div className="flex flex-col items-center text-white/80 space-y-2">
      <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
      <div className="text-xs uppercase tracking-widest">Scroll</div>
    </div>
  </div>
);

export { ScrollIndicator };

function Card({
  i,
  title,
  description,
  src,
  url,
  color,
  progress,
  range,
  targetScale,
}) {
  const container = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="h-screen flex items-center justify-center sticky top-0"
    >
      <motion.div
        style={{
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
        }}
        className="relative -top-[25%] h-auto w-[90%] md:w-[85%] lg:w-[75%] xl:w-[65%] origin-top"
        whileHover={{
          y: -8,
          transition: { duration: 0.3 },
        }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        {/* Modern split card design */}
        <div className="w-full flex flex-col md:flex-row bg-zinc-900 rounded-2xl overflow-hidden shadow-xl">
          {/* Image section - full width on mobile, 55% on desktop */}
          <div className="w-full md:w-[55%] h-[250px] md:h-[400px] lg:h-[450px] relative overflow-hidden">
            <motion.img
              src={src}
              alt={title}
              className="w-full h-full object-cover"
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            />

            {/* Colored overlay on hover */}
            <motion.div
              className="absolute inset-0"
              style={{ backgroundColor: color, mixBlendMode: "overlay" }}
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 0.3 }}
              transition={{ duration: 0.3 }}
            />

            {/* Project number removed as requested */}
          </div>

          {/* Content section - full width on mobile, 45% on desktop */}
          <div className="w-full md:w-[45%] p-6 md:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <div
                  className="w-2 h-2 md:w-3 md:h-3 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <div className="h-[1px] w-12 md:w-20 bg-gray-600" />
              </div>

              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-2 md:mb-4">
                {title}
              </h2>
              <p className="text-sm md:text-base text-gray-400 leading-relaxed line-clamp-3 md:line-clamp-none max-w-md">
                {description}
              </p>
            </div>

            <div className="mt-4 md:mt-auto pt-4">
              <div className="w-full h-[1px] bg-gray-800 mb-4 md:mb-6" />

              {/* Removed Code/Live links per request */}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
