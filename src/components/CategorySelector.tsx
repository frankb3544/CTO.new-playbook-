import React from 'react';
import { useApp } from '../context/AppContext';
import { categories } from '../data';

export function CategorySelector() {
  const { state, selectTopic, deselectTopic, setSelectedCategory } = useApp();

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId === state.selectedCategory ? null : categoryId);
  };

  const handleTopicToggle = (topicId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    if (state.selectedTopics.includes(topicId)) {
      deselectTopic(topicId);
    } else {
      selectTopic(topicId);
    }
  };

  return (
    <section className="category-selector" aria-label="Category and Topic Selection">
      <h2>Choose a Category</h2>
      <div className="category-grid" role="list" aria-label="Categories">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`category-card ${state.selectedCategory === category.id ? 'selected' : ''}`}
            onClick={() => handleCategoryChange(category.id)}
            role="listitem"
            aria-pressed={state.selectedCategory === category.id}
            aria-label={`Select ${category.name} category`}
          >
            <h3>{category.name}</h3>
            <span className="topic-count">{category.topics.length} topics</span>
          </button>
        ))}
      </div>

      {state.selectedCategory && (
        <div className="topics-section" role="region" aria-label="Topic Selection">
          <h3>Select Topics</h3>
          <div className="topics-container">
            {categories
              .find(cat => cat.id === state.selectedCategory)
              ?.topics.map((topic) => (
                <button
                  key={topic.id}
                  className={`topic-pill ${state.selectedTopics.includes(topic.id) ? 'selected' : ''}`}
                  onClick={(e) => handleTopicToggle(topic.id, e)}
                  role="button"
                  aria-pressed={state.selectedTopics.includes(topic.id)}
                  aria-label={`${state.selectedTopics.includes(topic.id) ? 'Remove' : 'Add'} ${topic.name} topic`}
                >
                  {topic.name}
                </button>
              ))}
          </div>
        </div>
      )}
    </section>
  );
}
