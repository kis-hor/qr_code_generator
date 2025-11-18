import QRCode from 'qrcode';

export const generateQRCode = async (text) => {
    try {
        const qrCodeDataUrl = await QRCode.toDataURL(text, { errorCorrectionLevel: 'H' });
        return qrCodeDataUrl;
    } catch (error) {
        console.error('Error generating QR code:', error);
        throw error;
    }
};