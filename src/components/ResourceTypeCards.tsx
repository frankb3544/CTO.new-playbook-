import React from 'react';
import { useApp } from '../context/AppContext';
import { resourceTypes } from '../data';

export function ResourceTypeCards() {
  const { state } = useApp();
  const hasSelections = state.selectedTopics.length > 0 || state.customTopic.trim().length > 0;

  if (!hasSelections) {
    return null;
  }

  return (
    <section className="resource-types-section" aria-label="Resource Type Selection">
      <h2>Choose Resource Type</h2>
      <p className="section-description">
        Select from our available resource types to find the most relevant content.
      </p>
      <div className="resource-type-grid" role="list" aria-label="Resource Types">
        {resourceTypes.map((resourceType) => (
          <article
            key={resourceType.id}
            className="resource-type-card"
            style={{ borderLeftColor: resourceType.color }}
            role="listitem"
          >
            <div className="resource-type-header">
              <span className="resource-type-icon" aria-hidden="true">
                {resourceType.icon}
              </span>
              <h3>{resourceType.name}</h3>
            </div>
            <p className="resource-type-description">
              {resourceType.description}
            </p>
            <div className="resource-type-features">
              <ul>
                <li>Expert-curated content</li>
                <li>Ready-to-use templates</li>
                <li>Updated regularly</li>
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
