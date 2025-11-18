import React from 'react';
import PropTypes from 'prop-types';
import { QRCodeCanvas } from 'qrcode.react';
import { downloadCanvasPng } from '../utils/download';

const QRCodeList = ({ qrCodes, removeQRCode, qrRefs }) => {
  if (qrCodes.length === 0) {
    return <p style={{ textAlign: 'center', color: '#666', margin: '2rem 0' }}>
      No QR codes added yet. Add one above!
    </p>;
  }

  // Handle individual QR download
  const handleDownloadSingle = (index, productName) => {
    const canvas = qrRefs.current[index]?.querySelector('canvas');
    if (canvas) {
      const filename = `${productName.replace(/[^a-z0-9]/gi, '_')}.png`;
      downloadCanvasPng(canvas, filename);
    }
  };

  return (
    <div style={{ marginBottom: '2rem' }}>
      <h2>Generated QR Codes ({qrCodes.length})</h2>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginTop: '1rem'
      }}>
        {qrCodes.map((qr, index) => (
          <div 
            key={qr.id}
            ref={(el) => (qrRefs.current[index] = el)}
            style={{ 
              background: '#fff', 
              padding: '1.5rem', 
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem'
            }}
          >
            {/* QR Code Canvas */}
            <QRCodeCanvas 
              value={qr.url} 
              size={200}
              level="H"
              includeMargin={true}
            />
            
            {/* Product Name */}
            <strong style={{ textAlign: 'center', wordBreak: 'break-word' }}>
              {qr.productName}
            </strong>
            
            {/* URL */}
            <small style={{ 
              color: '#666', 
              textAlign: 'center',
              wordBreak: 'break-all',
              fontSize: '0.8rem'
            }}>
              {qr.url}
            </small>
            
            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
              <button 
                onClick={() => handleDownloadSingle(index, qr.productName)}
                style={{
                  flex: 1,
                  background: '#007bff',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '0.9rem'
                }}
              >
                Download
              </button>
              <button 
                onClick={() => removeQRCode(index)}
                style={{
                  flex: 1,
                  background: '#dc3545',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '0.9rem'
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

QRCodeList.propTypes = {
  qrCodes: PropTypes.array.isRequired,
  removeQRCode: PropTypes.func.isRequired,
  qrRefs: PropTypes.object.isRequired,
};

export default QRCodeList;