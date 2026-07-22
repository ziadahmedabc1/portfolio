import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, CheckCircle } from "lucide-react";

const Certifications = () => {
  // (Specializations removed per request)

  // Achievements (formerly Certificates & Courses)
  const achievements = [
    {
      id: 1,
      title: "ICAT 2024 - 1st Place (Self-Stabilizing Platform)",
      organization: "ICAT",
      image: "/images/certificates/ICAT-1st.png",
      verifyUrl: "",
    },
    {
      id: 2,
      title: "NERC 2024 - Semi-finalist (Ready-to-Race)",
      organization: "NERC",
      image: "/images/certificates/NERC-semi.png",
      verifyUrl: "",
    },
    {
      id: 3,
      title: "Safety Training",
      organization: "Attock Refinery Limited (2025)",
      image: "/images/certificates/ARL-safety.png",
      verifyUrl: "",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const CertificationCard = ({ cert, isSpecialization = false }) => (
    <motion.div
      variants={cardVariants}
      className="group relative bg-gray-900/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-800 hover:border-blue-500/50 transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-blue-500/20"
    >
      {/* Images removed for Achievements display */}

      {/* Certificate Info */}
      <div className="p-3 lg:p-6">
        <h3 className="text-sm lg:text-lg font-bold text-white mb-1 lg:mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
          {cert.title}
        </h3>
        <p className="text-xs lg:text-sm text-gray-400 mb-2 lg:mb-4">{cert.organization}</p>

        
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:to-transparent pointer-events-none transition-all duration-300" />
    </motion.div>
  );

  return (
    <section className="min-h-screen bg-gradient-to-br from-[#04081A] via-[#0a1128] to-[#04081A] text-white relative overflow-hidden py-32 lg:py-24">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Specializations removed */}

          {/* Achievements Section */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-1 w-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
              <h2 className="text-3xl font-bold text-white">Achievements</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((cert) => (
                <CertificationCard key={cert.id} cert={cert} />
              ))}
            </div>
          </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
