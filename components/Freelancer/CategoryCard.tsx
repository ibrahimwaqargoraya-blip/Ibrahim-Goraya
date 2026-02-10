
import React from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Palette,
  Megaphone,
  PenTool,
  Briefcase,
  Video,
  BarChart3,
  Headphones
} from 'lucide-react';
import { Category } from '../../types';

interface CategoryCardProps {
  category: Category;
}

const iconMap: Record<string, React.FC<any>> = {
  Code,
  Palette,
  Megaphone,
  PenTool,
  Briefcase,
  Video,
  BarChart3,
  Headphones
};

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const IconComponent = iconMap[category.iconName] || Briefcase;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all cursor-pointer group"
    >
      <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:bg-indigo-500 transition-colors">
        <IconComponent size={24} className="text-indigo-500 group-hover:text-white transition-colors" />
      </div>
      <h3 className="text-lg font-bold font-outfit text-white mb-1">{category.title}</h3>
      <p className="text-gray-500 text-sm">{category.jobCount.toLocaleString()} jobs</p>
    </motion.div>
  );
};

export default CategoryCard;
