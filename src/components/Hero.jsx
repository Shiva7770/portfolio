import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-brand-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-emerald-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-teal-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-12">

        <div className="lg:w-1/2 flex flex-col items-center lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-6 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-300 text-sm font-semibold tracking-wide"
          >
            Welcome to my portfolio
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl lg:text-4xl font-extrabold mb-4"
          >
            Hi, I'm <span className="text-gradient">SHIVALINGAPPA</span>
            <br />
            <span className="text-2xl lg:text-2xl text-gray-300 mt-2 block">Software Developer</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-gray-400 mb-8 max-w-2xl leading-relaxed"
          >
            A Computer Science and Engineering student passionate about software development, Java, Data Structures & Algorithms, and Full Stack Web Development. I enjoy building scalable applications and solving real-world problems through clean and efficient code.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8"
          >
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#projects" className="px-8 py-3 rounded-xl border border-gray-700 text-gray-300 hover:text-white hover:border-gray-500 hover:bg-gray-800/50 font-medium transition-all">
              View Projects
            </motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#contact" className="px-8 py-3 rounded-xl glass text-white font-medium hover:bg-white/5 transition-all">
              Contact Me
            </motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="/resume.pdf" target="_blank" rel="noreferrer" className="px-8 py-3 rounded-xl border border-gray-700 text-gray-300 hover:text-white hover:border-gray-500 font-medium transition-all">
              My Resume
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex items-center gap-6 text-gray-400"
          >
            <a href="https://github.com/Shiva7770" target="_blank" rel="noreferrer" className="hover:text-brand-400 transition-colors text-2xl"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/shiva-biradar/" target="_blank" rel="noreferrer" className="hover:text-brand-400 transition-colors text-2xl"><FaLinkedin /></a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=shivabiradar7770@gmail.com" target="_blank" rel="noreferrer" className="hover:text-brand-400 transition-colors text-2xl"><FaEnvelope /></a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:w-5/12 hidden md:block"
        >
          <div className="relative w-full aspect-square rounded-3xl overflow-hidden glass border-white/10 p-2">
            <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-gray-900 to-gray-800 flex items-center justify-center relative overflow-hidden">
              <img src="/avatar.png" alt="Shivalingappa Avatar" className="w-full h-full object-cover rounded-xl" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
