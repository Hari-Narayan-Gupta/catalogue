export interface Speaker {
  _id: string;
  name: string;
}

export interface Topic {
  _id: string;
  name: string;
}

export interface Course {
  _id: string;
  name: string;
  price: number;
  createdOn: string;
  topic: Topic;
  speakers: Speaker[];
}

export interface CoursesResponse {
  data: Course[];
  total: number;
  page: number;
  pages: number;
}


// FilterSidebar.tsx
export interface FilterSidebarProps {
  availableTopics: { id: string; name: string }[];
  selectedTopics: string[];
  onTopicChange: (topics: string[]) => void;
  priceRange: { min: number; max: number };
  onPriceChange: (range: { min: number; max: number }) => void;
  sortOrder: string;
  onSortChange: (order: string) => void;
}


