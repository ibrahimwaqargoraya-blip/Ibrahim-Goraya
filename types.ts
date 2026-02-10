
export interface Freelancer {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  reviews: number;
  hourlyRate: number;
  skills: string[];
  verified: boolean;
}

export interface Category {
  id: string;
  title: string;
  iconName: string;
  jobCount: number;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  type: 'Full-time' | 'Contract' | 'Part-time';
  location: string;
  salary: string;
  postedAt: string;
}
