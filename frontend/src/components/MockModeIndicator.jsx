import React from 'react';
import { isMockMode } from '../services/api';

/**
 * Debug component to show if mock mode is active
 * Remove this in production
 */
const MockModeIndicator = () => {
  const mockMode = isMockMode();
  
  if (!mockMode) return null;
  
  return (
    <div style={{
      position: 'fixed',
      bottom: '10px',
      right: '10px',
      backgroundColor: '#4CAF50',
      color: 'white',
      padding: '8px 16px',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: 'bold',
      zIndex: 9999,
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
    }}>
      🟢 MOCK MODE ACTIVE
    </div>
  );
};

export default MockModeIndicator;
