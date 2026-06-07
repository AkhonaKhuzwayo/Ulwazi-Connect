export type UserRole = 'member' | 'elder' | 'artisan' | 'admin';

export interface LibraryItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  content: string;
  significance: string;
  regionalNotes?: string;
  relatedIds?: string[];
  guidelines?: string[];
  preparations?: string[];
  clothingItems?: { name: string; productId: string; imageUrl?: string; priceText?: string }[];
}

export interface Clan {
  id: string;
  name: string;
  praises: string[]; // Izithakazelo line by line
  history: string;
  origin: string;
  significance: string;
  relatedClans: string[];
}

export interface JourneyStep {
  id: string;
  title: string;
  description: string;
  culturalProtocol: string;
  completed: boolean;
  notes?: string;
}

export interface GuidedJourney {
  id: string;
  title: string;
  type: 'lobola' | 'funeral' | 'custom';
  description: string;
  currentStepIndex: number;
  steps: JourneyStep[];
  startedAt: string;
}

export interface Elder {
  id: string;
  name: string;
  title: string; // e.g., "Baba", "Gogo", "Traditional Specialist"
  location: string;
  expertise: string[];
  bio: string;
  rating: number;
  consultationCount: number;
  avatarUrl?: string;
}

export interface Consultation {
  id: string;
  elderId: string;
  elderName: string;
  userName: string;
  userEmail: string;
  topic: string;
  details: string;
  date: string;
  timeSlot: string;
  status: 'pending' | 'confirmed' | 'completed';
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'attire' | 'beadwork' | 'craft' | 'artwork' | 'service';
  price: number;
  currency: 'ZAR';
  artisanName: string;
  description: string;
  imageUrl: string;
  stock?: number;
  isService: boolean;
  location?: string;
  linkedTopicId?: string;
}

export interface Order {
  id: string;
  productId: string;
  productName: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  quantity: number;
  totalPrice: number;
  status: 'pending' | 'completed';
  shippingAddress?: string;
  createdAt: string;
}

export interface Story {
  id: string;
  title: string;
  category: string;
  content: string;
  authorName: string;
  authorClan?: string;
  authorLocation?: string;
  status: 'pending_review' | 'approved' | 'rejected';
  submittedAt: string;
  approvedBy?: string;
  likes: number;
}

export interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}
