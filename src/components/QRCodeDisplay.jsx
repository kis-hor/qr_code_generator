import React from 'react';
import QRCode from 'qrcode.react';
import { downloadQRCode } from '../utils/downloadHelper';

const QRCodeDisplay = ({ productName, url }) => {
    const handleDownload = () => {
        downloadQRCode(productName, url);
    };

    return (
        <div className="qr-code-display">
            <h3>{productName}</h3>
            <QRCode value={url} size={256} />
            <button onClick={handleDownload}>Download QR Code</button>
        </div>
    );
};

export default QRCodeDisplay;