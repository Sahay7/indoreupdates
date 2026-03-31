export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  image: string;
  publishedAt: string;
  updatedAt: string;
  tags: string[];
  featured: boolean;
}

export interface Category {
  name: string;
  slug: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  { name: "City News", slug: "city-news", description: "Latest news and happenings from Indore" },
  { name: "Events", slug: "events", description: "Upcoming events and festivals in Indore" },
  { name: "Food & Culture", slug: "food-culture", description: "Indore's famous food scene and cultural highlights" },
  { name: "Development", slug: "development", description: "Infrastructure and development updates" },
  { name: "Sports", slug: "sports", description: "Sports news from Indore" },
  { name: "Education", slug: "education", description: "Education and university news" },
];
