// @ts-nocheck - to avoid TypeScript errors for jsPDF from CDN
export const createPdf = async (images: string[], fileName: string): Promise<void> => {
    const { jsPDF } = window.jspdf;
    // Default is portrait, A4 paper size
    const doc = new jsPDF();

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 10; // 10mm margin

    const addImageToPage = (imgData: string) => {
        const img = new Image();
        img.src = imgData;
        
        return new Promise<void>((resolve, reject) => {
            img.onload = () => {
                const imgWidth = img.width;
                const imgHeight = img.height;
                const aspectRatio = imgWidth / imgHeight;

                let newWidth = pageWidth - margin * 2;
                let newHeight = newWidth / aspectRatio;

                if (newHeight > pageHeight - margin * 2) {
                    newHeight = pageHeight - margin * 2;
                    newWidth = newHeight * aspectRatio;
                }

                const x = (pageWidth - newWidth) / 2;
                const y = (pageHeight - newHeight) / 2;

                doc.addImage(imgData, 'JPEG', x, y, newWidth, newHeight);
                resolve();
            };
            img.onerror = (err) => {
                console.error("Failed to load image for PDF", err);
                reject(new Error("Image could not be loaded for PDF generation."));
            };
        });
    };

    for (let i = 0; i < images.length; i++) {
        await addImageToPage(images[i]);
        if (i < images.length - 1) {
            doc.addPage();
        }
    }

    doc.save(`${fileName}.pdf`);
};
