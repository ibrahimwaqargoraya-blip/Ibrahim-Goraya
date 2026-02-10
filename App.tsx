
import React from 'react';
import Navbar from './components/Freelancer/Navbar';
import Hero from './components/Freelancer/Hero';
import FreelancerCard from './components/Freelancer/FreelancerCard';
import CategoryCard from './components/Freelancer/CategoryCard';
import Footer from './components/Freelancer/Footer';
import { Freelancer, Category } from './types';
import { Button } from './components/Shared';
import { ArrowRight } from 'lucide-react';

const MOCK_FREELANCERS: Freelancer[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    role: 'Senior Full-stack Developer',
    avatar: 'https://i.pravatar.cc/150?u=1',
    rating: 4.9,
    reviews: 124,
    hourlyRate: 85,
    skills: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    verified: true
  },
  {
    id: '2',
    name: 'Sarah Chen',
    role: 'UI/UX Designer',
    avatar: 'https://i.pravatar.cc/150?u=2',
    rating: 5.0,
    reviews: 89,
    hourlyRate: 75,
    skills: ['Figma', 'Prototyping', 'User Research'],
    verified: true
  },
  {
    id: '3',
    name: 'Marcus Thorne',
    role: 'Brand Identity Specialist',
    avatar: 'https://i.pravatar.cc/150?u=3',
    rating: 4.8,
    reviews: 56,
    hourlyRate: 60,
    skills: ['Logo Design', 'Typography', 'Illustrator'],
    verified: false
  },
  {
    id: '4',
    name: 'Elena Gilbert',
    role: 'Content Strategist',
    avatar: 'https://i.pravatar.cc/150?u=4',
    rating: 4.9,
    reviews: 210,
    hourlyRate: 50,
    skills: ['SEO', 'Copywriting', 'Marketing'],
    verified: true
  }
];

const MOCK_CATEGORIES: Category[] = [
  { id: 'c1', title: 'Development', iconName: 'Code', jobCount: 1240 },
  { id: 'c2', title: 'Design', iconName: 'Palette', jobCount: 850 },
  { id: 'c3', title: 'Marketing', iconName: 'Megaphone', jobCount: 620 },
  { id: 'c4', title: 'Writing', iconName: 'PenTool', jobCount: 430 },
  { id: 'c5', title: 'Business', iconName: 'Briefcase', jobCount: 310 },
  { id: 'c6', title: 'Video', iconName: 'Video', jobCount: 215 },
  { id: 'c7', title: 'Finance', iconName: 'BarChart3', jobCount: 180 },
  { id: 'c8', title: 'Support', iconName: 'Headphones', jobCount: 540 }
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#030712] text-white selection:bg-indigo-500/30">
      <Navbar />

      <main>
        <Hero />

        {/* Categories Section */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold font-outfit mb-4">Browse by category</h2>
              <p className="text-gray-500">Looking for work? <a href="#" className="text-indigo-400 hover:underline">Browse jobs</a></p>
            </div>
            <button className="hidden sm:flex items-center gap-2 text-indigo-400 font-bold hover:gap-3 transition-all">
              View all <ArrowRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_CATEGORIES.map(category => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>

        {/* Featured Freelancers */}
        <section className="py-20 bg-white/[0.02] border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold font-outfit mb-4">Find top-rated talent</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">
                Discover exceptional freelancers from around the globe who are ready to help you achieve your goals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {MOCK_FREELANCERS.map(freelancer => (
                <FreelancerCard key={freelancer.id} freelancer={freelancer} />
              ))}
            </div>

            <div className="flex justify-center">
              <Button variant="secondary" className="!px-8">
                Explore All Talent
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 blur-[120px] rounded-full -z-10" />

          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-black font-outfit mb-8 leading-tight">
              Ready to get your <br /> next project started?
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button className="!px-10 !py-4 text-lg w-full sm:w-auto">
                Post a Job
              </Button>
              <Button variant="secondary" className="!px-10 !py-4 text-lg w-full sm:w-auto">
                Find Work
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
