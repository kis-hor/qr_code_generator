import React, { useState } from 'react';
import PropTypes from 'prop-types';

const QRCodeEntry = ({ onAddEntry }) => {
    const [productName, setProductName] = useState('');
    const [url, setUrl] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!isValidUrl(url)) {
            setError('Please enter a valid URL.');
            return;
        }
        onAddEntry({ productName, url });
        setProductName('');
        setUrl('');
        setError('');
    };

    const isValidUrl = (string) => {
        const pattern = new RegExp('^(https?:\\/\\/)?' + // protocol
            '((([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)\\.)+[a-z]{2,6}|localhost|' + // domain name
            '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
            '(\\:\\d+)?(\\/[-a-z0-9+&@#\\/%?=~_|!:,.;]*)*$', 'i'); // port and path
        return !!pattern.test(string);
    };

    return (
        <form onSubmit={handleSubmit} className="qr-code-entry">
            <div>
                <label htmlFor="productName">Product Name:</label>
                <input
                    type="text"
                    id="productName"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="url">URL:</label>
                <input
                    type="text"
                    id="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    required
                />
            </div>
            {error && <p className="error">{error}</p>}
            <button type="submit">Add QR Code</button>
        </form>
    );
};

QRCodeEntry.propTypes = {
    onAddEntry: PropTypes.func.isRequired,
};

export default QRCodeEntry;