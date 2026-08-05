import { motion } from 'framer-motion';

const Certifications = () => {
  const certifications = [
    { title: "Scaler Python Course", issuer: "Scaler" },
    { title: "Associate in IT Foundation Skills in Java", issuer: "Infosys" },
    { title: "Data Structures & Algorithms using Java", issuer: "Infosys" },
    { title: "Introduction to Web Development with HTML, CSS & JavaScript", issuer: "Coursera" }
  ];

  return (
    <section id="certifications" className="py-24 relative bg-gray-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Certifications <span className="text-brand-400">&</span> Achievements</h2>
          <div className="w-20 h-1 bg-brand-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-card p-6 flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300 group"
            >
              <div className="bg-brand-500/20 text-brand-400 p-3 rounded-xl group-hover:bg-brand-500 group-hover:text-white transition-colors">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-lg font-bold text-white group-hover:text-brand-300 transition-colors">{cert.title}</h4>
                <p className="text-gray-400 text-sm mt-1">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
