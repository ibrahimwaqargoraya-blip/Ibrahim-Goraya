
import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Search, Menu, User } from 'lucide-react';
import { Button } from '../Shared';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-[#030712]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Briefcase className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold font-outfit tracking-tight">FreeLancely</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Find Talent</a>
            <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Find Work</a>
            <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Categories</a>
            <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Enterprise</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-white md:hidden">
              <Search size={20} />
            </button>
            <button className="hidden sm:block text-sm font-medium text-gray-400 hover:text-white transition-colors mr-2">
              Log In
            </button>
            <Button variant="primary" className="!px-5 !py-2.5 text-sm">
              Sign Up
            </Button>
            <button className="p-2 text-gray-400 hover:text-white md:hidden">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
