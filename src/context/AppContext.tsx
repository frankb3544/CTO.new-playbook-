import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, Topic, PlaybookAsset } from '../types';
import { playbookAssets } from '../data';

interface AppContextType {
  state: AppState;
  selectTopic: (topicId: string) => void;
  deselectTopic: (topicId: string) => void;
  setCustomTopic: (customTopic: string) => void;
  toggleSaveAsset: (assetId: string) => void;
  setViewMode: (mode: 'grid' | 'list') => void;
  setSelectedCategory: (categoryId: string | null) => void;
  clearTopics: () => void;
  getFilteredAssets: () => PlaybookAsset[];
}

type AppAction = 
  | { type: 'SELECT_TOPIC'; payload: string }
  | { type: 'DESELECT_TOPIC'; payload: string }
  | { type: 'SET_CUSTOM_TOPIC'; payload: string }
  | { type: 'TOGGLE_SAVE_ASSET'; payload: string }
  | { type: 'SET_VIEW_MODE'; payload: 'grid' | 'list' }
  | { type: 'SET_SELECTED_CATEGORY'; payload: string | null }
  | { type: 'CLEAR_TOPICS' };

const initialState: AppState = {
  selectedTopics: [],
  customTopic: '',
  savedAssets: JSON.parse(localStorage.getItem('savedAssets') || '[]'),
  viewMode: 'grid',
  selectedCategory: null
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SELECT_TOPIC':
      return {
        ...state,
        selectedTopics: [...state.selectedTopics, action.payload]
      };
    
    case 'DESELECT_TOPIC':
      return {
        ...state,
        selectedTopics: state.selectedTopics.filter(id => id !== action.payload)
      };
    
    case 'SET_CUSTOM_TOPIC':
      return {
        ...state,
        customTopic: action.payload
      };
    
    case 'TOGGLE_SAVE_ASSET': {
      const newSavedAssets = state.savedAssets.includes(action.payload)
        ? state.savedAssets.filter(id => id !== action.payload)
        : [...state.savedAssets, action.payload];
      
      localStorage.setItem('savedAssets', JSON.stringify(newSavedAssets));
      
      return {
        ...state,
        savedAssets: newSavedAssets
      };
    }
    
    case 'SET_VIEW_MODE':
      return {
        ...state,
        viewMode: action.payload
      };
    
    case 'SET_SELECTED_CATEGORY':
      return {
        ...state,
        selectedCategory: action.payload
      };
    
    case 'CLEAR_TOPICS':
      return {
        ...state,
        selectedTopics: [],
        customTopic: ''
      };
    
    default:
      return state;
  }
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const selectTopic = (topicId: string) => {
    dispatch({ type: 'SELECT_TOPIC', payload: topicId });
  };

  const deselectTopic = (topicId: string) => {
    dispatch({ type: 'DESELECT_TOPIC', payload: topicId });
  };

  const setCustomTopic = (customTopic: string) => {
    dispatch({ type: 'SET_CUSTOM_TOPIC', payload: customTopic });
  };

  const toggleSaveAsset = (assetId: string) => {
    dispatch({ type: 'TOGGLE_SAVE_ASSET', payload: assetId });
  };

  const setViewMode = (mode: 'grid' | 'list') => {
    dispatch({ type: 'SET_VIEW_MODE', payload: mode });
  };

  const setSelectedCategory = (categoryId: string | null) => {
    dispatch({ type: 'SET_SELECTED_CATEGORY', payload: categoryId });
    dispatch({ type: 'CLEAR_TOPICS' });
  };

  const clearTopics = () => {
    dispatch({ type: 'CLEAR_TOPICS' });
  };

  const getFilteredAssets = (): PlaybookAsset[] => {
    let filtered = playbookAssets;
    
    if (state.selectedCategory) {
      filtered = filtered.filter(asset => asset.category === state.selectedCategory);
    }
    
    if (state.selectedTopics.length > 0 || state.customTopic.trim()) {
      const searchTopics = [
        ...state.selectedTopics,
        ...(state.customTopic.trim() ? [state.customTopic.trim().toLowerCase().replace(/\s+/g, '-')] : [])
      ];
      
      filtered = filtered.filter(asset =>
        asset.topics.some(topicId => searchTopics.includes(topicId)) ||
        asset.title.toLowerCase().includes(state.customTopic.toLowerCase()) ||
        asset.description.toLowerCase().includes(state.customTopic.toLowerCase())
      );
    }
    
    return filtered;
  };

  const value: AppContextType = {
    state,
    selectTopic,
    deselectTopic,
    setCustomTopic,
    toggleSaveAsset,
    setViewMode,
    setSelectedCategory,
    clearTopics,
    getFilteredAssets
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
