import React, { useState, useRef } from 'react';
import QRCodeEntry from './components/QRCodeEntry';
import QRCodeList from './components/QRCodeList';
import DownloadButton from './components/DownloadButton';
import BulkImport from './components/BulkImport';
import './App.css';

const App = () => {
  // app-level state: array of { productName, url, id }
  const [qrCodes, setQrCodes] = useState([]);
  
  // refs to access QR canvas elements for download
  const qrRefs = useRef([]);

  // addQRCode: add a single entry to state (keeps immutability)
  const addQRCode = (newQRCode) => {
    setQrCodes((prev) => [...prev, { ...newQRCode, id: Date.now() }]);
  };

  // addBulkQRCodes: add multiple entries at once
  const addBulkQRCodes = (entries) => {
    const newEntries = entries.map((entry, index) => ({
      ...entry,
      id: Date.now() + index // unique ID for each
    }));
    setQrCodes((prev) => [...prev, ...newEntries]);
  };

  // removeQRCode: remove entry by index
  const removeQRCode = (index) => {
    setQrCodes((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="app-container">
      <h1>QR Code Generator</h1>

      {/* Bulk Import Button */}
      <BulkImport onBulkAdd={addBulkQRCodes} />

      {/* Single Entry Form */}
      <QRCodeEntry onAddEntry={addQRCode} />

      {/* Generated QR Codes Grid */}
      <QRCodeList qrCodes={qrCodes} removeQRCode={removeQRCode} qrRefs={qrRefs} />

      {/* Download All Button */}
      <DownloadButton qrCodes={qrCodes} qrRefs={qrRefs} />
    </div>
  );
};

export default App;