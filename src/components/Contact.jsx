import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Get In <span className="text-brand-400">Touch</span></h2>
          <div className="w-20 h-1 bg-brand-500 mx-auto rounded-full mb-8"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Whether you have a question or just want to say Hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-8 mb-12"
        >
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=shivabiradar7770@gmail.com" target="_blank" rel="noreferrer" className="glass-card flex flex-col items-center p-8 w-64 hover:-translate-y-2 transition-transform group">
            <div className="w-16 h-16 bg-brand-500/10 rounded-full flex items-center justify-center text-brand-400 text-2xl mb-4 group-hover:bg-brand-500 group-hover:text-white transition-colors">
              <FaEnvelope />
            </div>
            <h3 className="text-white font-bold mb-2">Email</h3>
            <p className="text-gray-400 text-sm">shivabiradar7770@gmail.com</p>
          </a>

          <a href="https://www.linkedin.com/in/shiva-biradar/" target="_blank" rel="noreferrer" className="glass-card flex flex-col items-center p-8 w-64 hover:-translate-y-2 transition-transform group">
            <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-400 text-2xl mb-4 group-hover:bg-blue-500 group-hover:text-white transition-colors">
              <FaLinkedin />
            </div>
            <h3 className="text-white font-bold mb-2">LinkedIn</h3>
            <p className="text-gray-400 text-sm">Let's connect</p>
          </a>

          <a href="https://github.com/Shiva7770" target="_blank" rel="noreferrer" className="glass-card flex flex-col items-center p-8 w-64 hover:-translate-y-2 transition-transform group">
            <div className="w-16 h-16 bg-gray-500/10 rounded-full flex items-center justify-center text-gray-300 text-2xl mb-4 group-hover:bg-gray-100 group-hover:text-gray-900 transition-colors">
              <FaGithub />
            </div>
            <h3 className="text-white font-bold mb-2">GitHub</h3>
            <p className="text-gray-400 text-sm">Check my repos</p>
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
