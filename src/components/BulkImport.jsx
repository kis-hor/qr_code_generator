import React, { useState } from 'react';
import PropTypes from 'prop-types';

/**
 * BulkImport Component
 * Allows users to paste multiple product entries in a textarea
 * Format: ProductName | URL (one per line)
 * Example:
 *   Cat House | https://example.com/cat-house
 *   Dog Bed | https://example.com/dog-bed
 */
const BulkImport = ({ onBulkAdd }) => {
  const [bulkText, setBulkText] = useState('');
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);

  // Validate URL format
  const isValidUrl = (string) => {
    const pattern = new RegExp('^(https?:\\/\\/)?' +
      '((([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)\\.)+[a-z]{2,6}|localhost|' +
      '((\\d{1,3}\\.){3}\\d{1,3}))' +
      '(\\:\\d+)?(\\/[-a-z0-9+&@#\\/%?=~_|!:,.;]*)*$', 'i');
    return !!pattern.test(string);
  };

  // Parse bulk text and add entries
  const handleBulkImport = () => {
    setError('');
    
    if (!bulkText.trim()) {
      setError('Please enter at least one product entry');
      return;
    }

    // Split by new lines
    const lines = bulkText.split('\n').filter(line => line.trim());
    const entries = [];
    const errors = [];

    lines.forEach((line, index) => {
      // Split by pipe | or tab
      const parts = line.split(/\||[\t]/).map(p => p.trim());
      
      if (parts.length < 2) {
        errors.push(`Line ${index + 1}: Invalid format (use ProductName | URL)`);
        return;
      }

      const [productName, url] = parts;

      if (!productName) {
        errors.push(`Line ${index + 1}: Missing product name`);
        return;
      }

      if (!url || !isValidUrl(url)) {
        errors.push(`Line ${index + 1}: Invalid URL for "${productName}"`);
        return;
      }

      entries.push({ productName, url });
    });

    if (errors.length > 0) {
      setError(errors.join('\n'));
      return;
    }

    // Add all valid entries
    onBulkAdd(entries);
    
    // Reset and close modal
    setBulkText('');
    setShowModal(false);
    setError('');
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setShowModal(true)}
        style={{
          background: '#6c757d',
          color: 'white',
          padding: '0.75rem 2rem',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: '600',
          marginBottom: '1rem'
        }}
      >
        📋 Bulk Import
      </button>

      {/* Modal */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '8px',
            maxWidth: '600px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <h2>Bulk Import Products</h2>
            <p style={{ color: '#666', marginBottom: '1rem' }}>
              Paste your products below. Format: <strong>ProductName | URL</strong> (one per line)
            </p>
            
            {/* Example */}
            <div style={{
              background: '#f8f9fa',
              padding: '1rem',
              borderRadius: '4px',
              marginBottom: '1rem',
              fontSize: '0.9rem'
            }}>
              <strong>Example:</strong>
              <pre style={{ margin: '0.5rem 0 0 0', whiteSpace: 'pre-wrap' }}>
{`Cat House | https://example.com/cat-house
Dog Bed | https://example.com/dog-bed
Pet Toy | https://example.com/pet-toy`}
              </pre>
            </div>

            {/* Textarea */}
            <textarea
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
              placeholder="Cat House | https://example.com/cat-house&#10;Dog Bed | https://example.com/dog-bed"
              rows={10}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '1rem',
                fontFamily: 'monospace',
                marginBottom: '1rem'
              }}
            />

            {/* Error Message */}
            {error && (
              <div style={{
                background: '#f8d7da',
                color: '#721c24',
                padding: '0.75rem',
                borderRadius: '4px',
                marginBottom: '1rem',
                whiteSpace: 'pre-wrap',
                fontSize: '0.9rem'
              }}>
                {error}
              </div>
            )}

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                onClick={handleBulkImport}
                style={{
                  flex: 1,
                  background: '#28a745',
                  color: 'white',
                  padding: '0.75rem',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: '600'
                }}
              >
                Import {bulkText.split('\n').filter(l => l.trim()).length} Items
              </button>
              <button
                onClick={() => {
                  setShowModal(false);
                  setBulkText('');
                  setError('');
                }}
                style={{
                  flex: 1,
                  background: '#6c757d',
                  color: 'white',
                  padding: '0.75rem',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '1rem'
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

BulkImport.propTypes = {
  onBulkAdd: PropTypes.func.isRequired,
};

export default BulkImport;