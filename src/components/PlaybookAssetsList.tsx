import React from 'react';
import { useApp } from '../context/AppContext';
import { resourceTypes } from '../data';

export function PlaybookAssetsList() {
  const { state, toggleSaveAsset, setViewMode, getFilteredAssets } = useApp();
  const filteredAssets = getFilteredAssets();

  const getResourceTypeInfo = (resourceTypeId: string) => {
    return resourceTypes.find(rt => rt.id === resourceTypeId) || resourceTypes[0];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (filteredAssets.length === 0 && (state.selectedTopics.length > 0 || state.customTopic.trim())) {
    return (
      <section className="playbook-assets-section" aria-label="Playbook Assets">
        <h2>Playbook Resources</h2>
        <div className="no-results">
          <p>No resources found matching your criteria.</p>
          <p>Try adjusting your topic selections or custom topic.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="playbook-assets-section" aria-label="Playbook Assets">
      <div className="section-header">
        <h2>Playbook Resources</h2>
        <div className="view-controls">
          <span className="view-label">View:</span>
          <button
            className={`view-toggle ${state.viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            aria-pressed={state.viewMode === 'grid'}
            aria-label="Switch to grid view"
          >
            ⊞ Grid
          </button>
          <button
            className={`view-toggle ${state.viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
            aria-pressed={state.viewMode === 'list'}
            aria-label="Switch to list view"
          >
            ☰ List
          </button>
        </div>
      </div>

      <div className={`assets-container ${state.viewMode}`}>
        {filteredAssets.map((asset) => {
          const resourceType = getResourceTypeInfo(asset.resourceType);
          const isSaved = state.savedAssets.includes(asset.id);
          
          return (
            <article
              key={asset.id}
              className="playbook-asset"
              data-testid={`asset-${asset.id}`}
            >
              <div className="asset-header">
                <div className="asset-type-indicator">
                  <span 
                    className="resource-type-icon"
                    style={{ color: resourceType.color }}
                    aria-hidden="true"
                  >
                    {resourceType.icon}
                  </span>
                  <span className="resource-type-name">{resourceType.name}</span>
                </div>
                <button
                  className={`save-toggle ${isSaved ? 'saved' : ''}`}
                  onClick={() => toggleSaveAsset(asset.id)}
                  aria-label={`${isSaved ? 'Remove from' : 'Add to'} saved resources`}
                  aria-pressed={isSaved}
                >
                  {isSaved ? '★' : '☆'}
                  <span className="save-text">
                    {isSaved ? 'Saved' : 'Save'}
                  </span>
                </button>
              </div>
              
              <h3 className="asset-title">{asset.title}</h3>
              <p className="asset-description">{asset.description}</p>
              
              <div className="asset-meta">
                <div className="asset-topics">
                  <span className="topics-label">Topics:</span>
                  <div className="topics-tags">
                    {asset.topics.map((topicId) => (
                      <span key={topicId} className="topic-tag">
                        {topicId.replace(/-/g, ' ')}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="asset-date">
                  Updated: {formatDate(asset.lastUpdated)}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
