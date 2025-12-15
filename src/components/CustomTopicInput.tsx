import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { FormValidation } from '../types';

export function CustomTopicInput() {
  const { state, setCustomTopic } = useApp();
  const [validation, setValidation] = useState<FormValidation>({
    isValid: true,
    error: null
  });

  const validateCustomTopic = (value: string): FormValidation => {
    const trimmed = value.trim();
    
    if (trimmed.length === 0) {
      return { isValid: true, error: null };
    }
    
    if (trimmed.length < 3) {
      return {
        isValid: false,
        error: 'Topic name must be at least 3 characters long'
      };
    }
    
    if (trimmed.length > 50) {
      return {
        isValid: false,
        error: 'Topic name must be less than 50 characters'
      };
    }
    
    const invalidChars = /^[a-zA-Z0-9\s\-_.,!?]$/;
    if (!invalidChars.test(trimmed)) {
      return {
        isValid: false,
        error: 'Topic name contains invalid characters'
      };
    }
    
    return { isValid: true, error: null };
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setCustomTopic(value);
    setValidation(validateCustomTopic(value));
  };

  const handleBlur = () => {
    setValidation(validateCustomTopic(state.customTopic));
  };

  useEffect(() => {
    setValidation(validateCustomTopic(state.customTopic));
  }, [state.customTopic]);

  return (
    <div className="custom-topic-input">
      <h3>Add Custom Topic</h3>
      <div className="input-container">
        <label htmlFor="custom-topic" className="sr-only">
          Enter custom topic name
        </label>
        <input
          id="custom-topic"
          type="text"
          value={state.customTopic}
          onChange={handleInputChange}
          onBlur={handleBlur}
          placeholder="Enter a custom topic (optional)"
          className={`custom-topic-field ${!validation.isValid ? 'error' : ''}`}
          aria-describedby={!validation.isValid ? 'custom-topic-error' : undefined}
          aria-invalid={!validation.isValid}
        />
        {validation.error && (
          <span 
            id="custom-topic-error"
            className="error-message"
            role="alert"
            aria-live="polite"
          >
            {validation.error}
          </span>
        )}
        <div className="helper-text">
          Enter a custom topic to search for resources. Minimum 3 characters.
        </div>
      </div>
    </div>
  );
}
