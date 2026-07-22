import React from "react";
import { Code2, Activity, Cpu, Layers, Network, Binary, MapPin, Calendar } from "lucide-react";

const ExperienceCard = ({
  title,
  company,
  period,
  description,
  icon: Icon,
  logo,
  index,
  isLast,
}) => {
  const isEven = index % 2 === 0;

  return (
    <div className="relative flex items-center group">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-1/2 top-32 w-0.5 h-full bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500 opacity-40 transform -translate-x-1/2 hidden md:block" />
      )}

      {/* Content container */}
      <div className={`w-full md:w-5/12 ${isEven ? 'md:ml-auto md:pl-16' : 'md:mr-auto md:pr-16'} mb-20`}>
        <div className="relative">
          {/* Connector line to timeline */}
          <div className={`hidden md:block absolute top-16 ${isEven ? 'left-0 -ml-16' : 'right-0 -mr-16'} w-16 h-0.5 bg-gradient-to-r ${isEven ? 'from-cyan-400 via-blue-500 to-transparent' : 'from-transparent via-blue-500 to-cyan-400'}`} />
          
          {/* Card */}
          <div className="relative bg-gradient-to-br from-gray-900/95 via-gray-800/95 to-gray-900/95 backdrop-blur-sm rounded-3xl p-8 border border-cyan-500/30 shadow-2xl overflow-hidden hover:border-cyan-400/60 transition-all duration-500 hover:scale-[1.03] hover:shadow-cyan-500/30">
            {/* Background gradient effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Animated gradient border effect */}
            <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 blur-xl" />
            </div>
            
            {/* Decorative corner */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-transparent rounded-bl-full opacity-50" />
            
            <div className="relative z-10">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5 md:gap-6 mb-8">
                <div className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-3 md:gap-4 min-w-0 w-full md:w-auto">
                  <div className="relative group/logo shrink-0 mt-0.5 md:mt-2">
                    {/* Glow effect behind logo */}
                    <div className="absolute -inset-3 bg-gradient-to-r from-cyan-500/30 via-blue-500/30 to-purple-500/30 rounded-2xl blur-xl opacity-0 group-hover/logo:opacity-100 transition-opacity duration-500" />
                    {logo ? (
                      <div className="relative transform transition-transform duration-300 group-hover/logo:scale-110">
                        <img 
                          src={logo} 
                          alt={`${company} logo`} 
                          className="w-14 h-14 sm:w-16 sm:h-16 md:w-24 md:h-24 object-contain drop-shadow-2xl"
                        />
                      </div>
                    ) : (
                      <Icon className="w-14 h-14 sm:w-16 sm:h-16 md:w-24 md:h-24 text-cyan-400" />
                    )}
                  </div>

                  <div className="min-w-0 w-full md:w-auto">
                    {/* Title */}
                    <h3 className="text-xl md:text-3xl font-extrabold mb-3 md:mb-4 text-white leading-tight drop-shadow-[0_1px_8px_rgba(34,211,238,0.25)]">
                      {title}
                    </h3>

                    {/* Company */}
                    <div className="flex items-center justify-center md:justify-start gap-2">
                      <MapPin className="w-4 h-4 md:w-5 md:h-5 text-cyan-300" />
                      <span className="text-sm md:text-lg font-semibold text-cyan-100">{company}</span>
                    </div>
                  </div>
                </div>

                {/* Period badge */}
                <div className="flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full bg-gradient-to-r from-cyan-500/15 to-blue-500/15 border border-cyan-500/40 backdrop-blur-sm shrink-0 self-start md:self-auto">
                  <Calendar className="w-4 h-4 text-cyan-300" />
                  <span className="text-xs sm:text-sm font-semibold text-cyan-200">{period}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 leading-relaxed text-base mb-6">
                {description}
              </p>

              {/* Bottom accent line */}
              <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Timeline node (center circle) */}
      <div className="hidden md:block absolute left-1/2 top-16 transform -translate-x-1/2 z-20">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 rounded-full blur-lg animate-pulse" />
          <div className="relative w-8 h-8 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full border-4 border-gray-900 shadow-xl" />
        </div>
      </div>
    </div>
  );
};

const ExperienceSection = () => {
  const experiences = [
    {
      icon: Code2,
      title: "Power & Instrumentation Intern",
      company: "Attock Refinery Limited (ARL)",
      period: "Jul 2025 — Sep 2025",
      logo: "/images/ARL_logo.png",
      description:
        "Observed industrial power and instrumentation operations, learned safety procedures, sensor and control system workflows, and supported maintenance tasks.",
    },
    {
      icon: Layers,
      title: "Project-Based Engineer",
      company: "ZyninLabs (Pvt) Ltd",
      period: "Jan 2025 — Jul 2026",
      logo: "/images/zynin.png",
      description:
        "Worked on embedded systems development including firmware integration, prototyping, and system-level troubleshooting for hardware projects.",
    },
  ];

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b relative overflow-hidden pt-32 pb-20">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-[#04081A]" />

        {/* Grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(50,50,70,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(50,50,70,0.15)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)]" />

        {/* Animated particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-blue-500/20 rounded-full animate-float"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        {/* Content container */}
        <div className="relative container mx-auto px-6 mt-10">
          {/* Section header with enhanced effects */}
          <div className="flex flex-col items-center space-y-8 mb-24">
            <div className="relative">
              <h2 className="text-5xl md:text-7xl font-black text-transparent bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-center">
                Career Journey
              </h2>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-3xl rounded-full" />
            </div>
            <p className="text-lg md:text-xl text-gray-400 font-medium tracking-wide text-center max-w-3xl">
              Electrical engineering graduate building embedded systems, firmware, PCB designs, and IoT solutions, with hands-on experience in power systems, robotics, and hardware integration.
            </p>
          </div>

          {/* Experience roadmap/timeline */}
          <div className="relative max-w-7xl mx-auto">
            {experiences.map((exp, index) => (
              <ExperienceCard 
                key={index} 
                {...exp} 
                index={index}
                isLast={index === experiences.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Enhanced background effects */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl" />
      </div>
    </>
  );
};

export default ExperienceSection;
