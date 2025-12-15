import React from 'react';
import { AppProvider } from './context/AppContext';
import { CategorySelector } from './components/CategorySelector';
import { CustomTopicInput } from './components/CustomTopicInput';
import { ResourceTypeCards } from './components/ResourceTypeCards';
import { PlaybookAssetsList } from './components/PlaybookAssetsList';

function AppContent() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Category Playbook Flow</h1>
        <p className="app-description">
          Select categories and topics to discover relevant playbook resources
        </p>
      </header>
      
      <main className="app-main">
        <CategorySelector />
        <CustomTopicInput />
        <ResourceTypeCards />
        <PlaybookAssetsList />
      </main>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
