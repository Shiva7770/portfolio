import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About <span className="text-brand-400">Me</span></h2>
          <div className="w-20 h-1 bg-brand-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-gray-300 text-lg leading-relaxed"
          >
            <p>
              I'm currently pursuing my Bachelor of Engineering in Computer Science and Engineering.
            </p>
            <p>
              I enjoy learning new technologies and building practical applications that solve real-world problems. My interests include <span className="text-white font-medium">Java Development, Full Stack Web Development, Web Security, and Data Structures & Algorithms</span>.
            </p>
            <p>
              I constantly improve my coding skills by working on projects and learning modern technologies. I believe in writing clean code, continuous learning, and teamwork.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-white mb-6 flex items-center">
              <span className="bg-brand-500/20 text-brand-400 p-2 rounded-lg mr-3">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14v7" />
                </svg>
              </span>
              Education
            </h3>
            
            <div className="glass-card p-6 border-l-4 border-l-brand-500">
              <h4 className="text-xl font-bold text-white">Bachelor of Engineering (CSE)</h4>
              <p className="text-brand-300 font-medium my-1">Alva's Institute of Engineering and Technology</p>
              <div className="flex justify-between items-center text-sm text-gray-400 mt-3">
                <span>2023 &ndash; 2027</span>
                <span className="font-semibold text-white bg-white/10 px-3 py-1 rounded-full">CGPA: 7.06</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-5">
                <h4 className="text-lg font-bold text-white">PUC</h4>
                <p className="text-brand-300 text-sm my-1">Disha PU College</p>
                <div className="mt-2 text-sm text-gray-400">Percentage: <span className="text-white font-medium">86.16%</span></div>
              </div>
              <div className="glass-card p-5">
                <h4 className="text-lg font-bold text-white">SSLC</h4>
                <p className="text-brand-300 text-sm my-1">DDU International School</p>
                <div className="mt-2 text-sm text-gray-400">Percentage: <span className="text-white font-medium">69.12%</span></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
