export interface ProfileData {
  id: string;
  name: string;
  jobTitle: string;
  bio: string;
  imageUrl: string;
  skills: string[];
  theme: 'modern-slate' | 'emerald-glow' | 'cyber-neon' | 'amber-retro' | 'royal-viol' | 'sunset-blaze' | 'vibrant-neo';
  layout: 'standard' | 'bento' | 'compact' | 'tech';
  socials: {
    github?: string;
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
  aiEnhanced?: boolean;
  aiSlogan?: string;
  aiSkillsSuggested?: string[];
  aiBadge?: string;
  aiVibeDescription?: string;
  createdAt: string;
}

export interface ProfileInput {
  name: string;
  jobTitle: string;
  bio: string;
  imageUrl: string;
  skills: string[];
  theme: string;
  layout: string;
  socials: {
    github?: string;
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
  enhanceWithAI?: boolean;
}
