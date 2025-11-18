const downloadQRCode = (canvas, filename) => {
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

const downloadAllQRCodes = (qrCodes) => {
    const zip = new JSZip();
    const folder = zip.folder("qrcodes");

    qrCodes.forEach((qrCode, index) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();
        img.src = qrCode.dataUrl;

        img.onload = () => {
            ctx.drawImage(img, 0, 0);
            folder.file(`QRCode_${index + 1}.png`, canvas.toDataURL('image/png').split(',')[1], { base64: true });
        };
    });

    zip.generateAsync({ type: "blob" }).then((content) => {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(content);
        link.download = 'qrcodes.zip';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
};

export { downloadQRCode, downloadAllQRCodes };