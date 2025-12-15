export interface Topic {
  id: string;
  name: string;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  topics: Topic[];
}

export interface ResourceType {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface PlaybookAsset {
  id: string;
  title: string;
  description: string;
  resourceType: string;
  category: string;
  topics: string[];
  isSaved: boolean;
  lastUpdated: string;
}

export interface AppState {
  selectedTopics: string[];
  customTopic: string;
  savedAssets: string[];
  viewMode: 'grid' | 'list';
  selectedCategory: string | null;
}

export interface FormValidation {
  isValid: boolean;
  error: string | null;
}
