import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      title: "Large File Transfer System",
      description: "Developed a Peer-to-Peer file transfer application using WebRTC that allows users to securely transfer large files directly between browsers without relying on a central server.",
      features: [
        "Peer-to-peer communication",
        "Secure file transfer",
        "QR Code sharing",
        "Shareable links",
        "Chunk-based transfer",
        "Responsive UI"
      ],
      technologies: ["HTML", "CSS", "JavaScript", "WebRTC"],
      link: "#",
      image: "/file-transfer.png"
    },
    {
      title: "Integrated Vulnerability Scanning System",
      description: "Developed a web-based vulnerability scanning platform that automates security assessments of web applications.",
      features: [
        "Automated scanning",
        "Security report generation",
        "Severity classification",
        "Remediation recommendations",
        "Secure token-based access",
        "Scalable architecture"
      ],
      technologies: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Redis", "BullMQ", "OWASP ZAP", "Nmap", "Nikto"],
      link: "#",
      image: "/vulnerability-scan.png"
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="text-brand-400">Projects</span></h2>
          <div className="w-20 h-1 bg-brand-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col lg:flex-row gap-8 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Project Visual Placeholder */}
              <div className="w-full lg:w-1/2">
                <div className="glass-card aspect-video relative overflow-hidden group flex items-center justify-center bg-gray-900">
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-900/40 to-gray-900/80 group-hover:opacity-75 transition-opacity duration-300 z-10"></div>
                  {project.image ? (
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  ) : (
                    <h3 className="text-3xl font-bold text-white/20 uppercase tracking-widest absolute">Project Demo</h3>
                  )}
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-4 left-4 flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="w-full lg:w-1/2 space-y-6">
                <h3 className="text-3xl font-bold text-white">{project.title}</h3>
                <p className="text-gray-300 text-lg leading-relaxed">{project.description}</p>
                
                <div>
                  <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    Key Features
                  </h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {project.features.map((feature, i) => (
                      <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                        <span className="text-brand-500 mt-1">•</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-800">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="text-xs font-medium text-brand-300 bg-brand-900/30 px-3 py-1 rounded-full border border-brand-800/50">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
