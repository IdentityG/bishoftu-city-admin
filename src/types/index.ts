// Locale Types
export type Locale = 'en' | 'am' | 'om';

// Common Types
export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

// News & Events
export interface News extends BaseEntity {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  category: NewsCategory;
  author: Author;
  tags: string[];
  published: boolean;
  publishedAt: string;
  views: number;
}

export type NewsCategory = 
  | 'announcement'
  | 'development'
  | 'culture'
  | 'tourism'
  | 'emergency'
  | 'general';

export interface Event extends BaseEntity {
  title: string;
  slug: string;
  description: string;
  image: string;
  startDate: string;
  endDate: string;
  location: string;
  organizer: string;
  category: EventCategory;
  registrationRequired: boolean;
  registrationLink?: string;
  maxParticipants?: number;
  currentParticipants?: number;
}

export type EventCategory =
  | 'cultural'
  | 'sports'
  | 'education'
  | 'health'
  | 'community'
  | 'conference';

// Services
export interface Service extends BaseEntity {
  title: string;
  slug: string;
  description: string;
  icon: string;
  category: ServiceCategory;
  department: string;
  requirements: string[];
  processingTime: string;
  fee?: string;
  onlineAvailable: boolean;
  formLink?: string;
  contactPerson?: ContactPerson;
}

export type ServiceCategory =
  | 'documentation'
  | 'licensing'
  | 'permits'
  | 'taxation'
  | 'health'
  | 'education'
  | 'utilities'
  | 'transport';

// Departments
export interface Department extends BaseEntity {
  name: string;
  slug: string;
  description: string;
  icon: string;
  head: Person;
  contactInfo: ContactInfo;
  services: string[]; // Service IDs
  staff: Person[];
  officeLocation: string;
  workingHours: WorkingHours;
}

export interface Person {
  name: string;
  position: string;
  image?: string;
  email?: string;
  phone?: string;
  bio?: string;
}

export interface ContactPerson {
  name: string;
  position: string;
  phone: string;
  email: string;
}

export interface ContactInfo {
  phone: string[];
  email: string[];
  fax?: string;
  address: string;
}

export interface WorkingHours {
  weekdays: string;
  weekend?: string;
  holidays?: string;
}

// Complaints & Feedback
export interface Complaint extends BaseEntity {
  ticketId: string;
  category: ComplaintCategory;
  subject: string;
  description: string;
  status: ComplaintStatus;
  priority: Priority;
  submitter: Submitter;
  assignedTo?: string;
  attachments?: string[];
  responses?: Response[];
  resolvedAt?: string;
}

export type ComplaintCategory =
  | 'infrastructure'
  | 'utilities'
  | 'sanitation'
  | 'transportation'
  | 'health'
  | 'security'
  | 'corruption'
  | 'other';

export type ComplaintStatus =
  | 'submitted'
  | 'acknowledged'
  | 'in-progress'
  | 'resolved'
  | 'closed'
  | 'rejected';

export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface Submitter {
  name: string;
  email: string;
  phone: string;
  address?: string;
}

export interface Response {
  id: string;
  message: string;
  createdAt: string;
  createdBy: string;
}

// Resources
export interface Resource extends BaseEntity {
  title: string;
  description: string;
  type: ResourceType;
  fileUrl: string;
  fileSize: string;
  category: string;
  downloads: number;
  language: Locale;
}

export type ResourceType = 'pdf' | 'doc' | 'excel' | 'image' | 'video' | 'other';

export interface GalleryItem extends BaseEntity {
  title: string;
  description?: string;
  imageUrl: string;
  thumbnailUrl?: string;
  category: GalleryCategory;
  tags: string[];
}

export type GalleryCategory = 'events' | 'infrastructure' | 'culture' | 'tourism' | 'nature';

// Author
export interface Author {
  name: string;
  avatar?: string;
  position?: string;
}

// SEO Metadata
export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
}

// API Response
export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  meta?: {
    page?: number;
    perPage?: number;
    total?: number;
    totalPages?: number;
  };
}

// Navigation
export interface NavLink {
  key: string;
  href: string;
  children?: NavLink[];
}

// Translation
export interface TranslationData {
  [key: string]: string | TranslationData;
}