import React from 'react';
import PropTypes from 'prop-types';
import { downloadAllAsZip } from '../utils/download';

const DownloadButton = ({ qrCodes, qrRefs }) => {
  const handleDownloadAll = async () => {
    if (!qrRefs || qrCodes.length === 0) {
      console.warn('No QR codes to download');
      return;
    }

    // Convert canvas refs to data URLs
    const items = qrCodes.map((qr, index) => {
      const canvas = qrRefs.current[index]?.querySelector('canvas');
      if (!canvas) {
        console.error(`Canvas not found for ${qr.productName}`);
        return null;
      }
      
      // Get data URL from canvas
      const dataUrl = canvas.toDataURL('image/png');
      // Sanitize filename (remove special chars)
      const filename = `${qr.productName.replace(/[^a-z0-9]/gi, '_')}.png`;
      
      return { name: filename, dataUrl };
    }).filter(Boolean); // remove null entries

    // Trigger ZIP download using utility function
    await downloadAllAsZip(items, 'qr-codes.zip');
  };

  return (
    <button 
      onClick={handleDownloadAll}
      disabled={qrCodes.length === 0}
      style={{
        background: qrCodes.length === 0 ? '#ccc' : '#28a745',
        color: 'white',
        padding: '1rem 2rem',
        border: 'none',
        borderRadius: '4px',
        cursor: qrCodes.length === 0 ? 'not-allowed' : 'pointer',
        fontSize: '1rem',
        fontWeight: '600',
        width: '100%'
      }}
    >
      Download All QR Codes ({qrCodes.length})
    </button>
  );
};

DownloadButton.propTypes = {
  qrCodes: PropTypes.array.isRequired,
  qrRefs: PropTypes.object.isRequired, // ref to access canvas elements
};

export default DownloadButton;