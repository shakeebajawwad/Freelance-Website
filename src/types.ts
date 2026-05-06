export interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  image: string;
  category: string;
}

export interface Freelancer {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  rating: number;
  reviewsCount: number;
  startingPrice: number;
  skills: string[];
  portfolio: PortfolioItem[];
  services: Service[];
  location: string;
}
