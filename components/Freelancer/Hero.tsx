
import React from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles, TrendingUp, ShieldCheck } from 'lucide-react';
import { Button } from '../Shared';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-purple-600/10 blur-[100px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8"
        >
          <Sparkles size={16} />
          <span>The world's work marketplace</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-black font-outfit mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 leading-[1.1]"
        >
          Work with the best <br /> freelance talent.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12"
        >
          Connect with top-rated freelancers and agencies to tackle any project,
          from simple tasks to complex enterprise solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-[2rem] blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
            <div className="relative flex items-center bg-[#0d1117] border border-white/10 rounded-[1.8rem] p-2 pr-4 shadow-2xl">
              <div className="flex-1 flex items-center px-4">
                <Search className="text-gray-500 mr-3" size={20} />
                <input
                  type="text"
                  placeholder="Try 'Web Developer' or 'Logo Design'"
                  className="bg-transparent border-none focus:ring-0 text-white placeholder-gray-500 w-full h-12 outline-none"
                />
              </div>
              <Button className="!rounded-2xl !py-3">
                Search
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 flex flex-wrap justify-center gap-8 text-gray-500"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-indigo-500" />
            <span className="text-sm">Verified Talent</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp size={20} className="text-indigo-500" />
            <span className="text-sm">Top-Rated Professionals</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-indigo-500" />
            <span className="text-sm">Secure Payments</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
