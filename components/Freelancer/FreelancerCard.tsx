
import React from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle, ArrowUpRight } from 'lucide-react';
import { Freelancer } from '../../types';
import { Card } from '../Shared';

interface FreelancerCardProps {
  freelancer: Freelancer;
}

const FreelancerCard: React.FC<FreelancerCardProps> = ({ freelancer }) => {
  return (
    <Card className="group hover:bg-white/5 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="relative">
          <img
            src={freelancer.avatar}
            alt={freelancer.name}
            className="w-16 h-16 rounded-2xl object-cover"
          />
          {freelancer.verified && (
            <div className="absolute -bottom-1 -right-1 bg-[#030712] p-0.5 rounded-full">
              <CheckCircle size={16} className="text-indigo-500 fill-indigo-500/10" />
            </div>
          )}
        </div>
        <button className="p-2 rounded-xl bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
          <ArrowUpRight size={20} className="text-gray-400" />
        </button>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-bold font-outfit text-white group-hover:text-indigo-400 transition-colors">
          {freelancer.name}
        </h3>
        <p className="text-gray-400 text-sm">{freelancer.role}</p>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-1">
          <Star size={16} className="text-yellow-500 fill-yellow-500" />
          <span className="text-sm font-bold text-white">{freelancer.rating}</span>
          <span className="text-sm text-gray-500">({freelancer.reviews})</span>
        </div>
        <div className="w-1 h-1 bg-gray-700 rounded-full" />
        <div className="text-sm font-bold text-white">
          ${freelancer.hourlyRate}<span className="text-gray-500 font-normal">/hr</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-auto">
        {freelancer.skills.slice(0, 3).map((skill, index) => (
          <span
            key={index}
            className="px-3 py-1 rounded-lg bg-white/5 text-gray-400 text-xs font-medium"
          >
            {skill}
          </span>
        ))}
        {freelancer.skills.length > 3 && (
          <span className="px-3 py-1 rounded-lg bg-white/5 text-gray-400 text-xs font-medium">
            +{freelancer.skills.length - 3}
          </span>
        )}
      </div>
    </Card>
  );
};

export default FreelancerCard;
