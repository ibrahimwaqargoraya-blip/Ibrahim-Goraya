
import React from 'react';
import { Briefcase, Github, Twitter, Linkedin, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#030712] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                <Briefcase className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold font-outfit tracking-tight text-white">FreeLancely</span>
            </div>
            <p className="text-gray-500 max-w-sm mb-6">
              The world's largest workforce of freelancers. Find the best talent to grow your business or find the best work to grow your career.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white transition-colors">
                <Github size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">For Clients</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors">How to hire</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors">Talent Marketplace</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors">Project Catalog</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors">Enterprise</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">For Talent</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors">How to find work</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors">Direct Contracts</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors">Find Freelance Jobs</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors">Freelance Skills</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors">About us</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors">Leadership</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors">Press</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors">Contact us</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} FreeLancely Global Inc.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
