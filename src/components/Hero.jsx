import { motion } from "framer-motion";

const Hero = () => (
  <section className="min-h-screen flex flex-col md:flex-row items-center justify-between gap-12 pt-28 px-6 lg:px-12">
    <motion.div
      className="flex-1"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-3xl md:text-5xl font-bold mb-4">
        Quality you can sense. A guarantee you can trust.
      </h2>
      <p className="text-slate-400 mb-6">
        We provide disciplined, reliable and comprehensive security solutions
        tailored to your organization's needs.
      </p>
      <div className="flex gap-4">
        <a
          href="#contact"
          className="px-6 py-3 rounded-lg font-semibold bg-teal-500 text-slate-900 shadow-lg hover:opacity-90 transition"
        >
          Request a Proposal
        </a>
        <a
          href="#clients"
          className="px-6 py-3 rounded-lg border border-slate-700 hover:bg-white/5 transition"
        >
          Our Clients
        </a>
      </div>
    </motion.div>

    <motion.div
      className="flex-1 relative h-80 w-full"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500 to-teal-500 shadow-inner clip-shield" />
      <div className="absolute inset-6 border-2 border-dashed border-slate-700 rounded-xl animate-spin-slow" />
    </motion.div>
  </section>
);

export default Hero;
