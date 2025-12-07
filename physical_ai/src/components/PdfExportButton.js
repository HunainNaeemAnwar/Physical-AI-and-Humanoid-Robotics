// physical_ai/src/components/PdfExportButton.js
import React from 'react';
import { useLocation } from '@docusaurus/router';
import html2pdf from 'html2pdf.js';

function PdfExportButton() {
  const location = useLocation();

  const handleExport = async () => {
    // Target the main content area of Docusaurus docs
    // Adjust this selector if your main content area has a different ID or class
    const element = document.querySelector('.main-wrapper'); // Common class for Docusaurus content

    if (element) {
      const opt = {
        margin: 0.5, // Adjust margins as needed
        filename: `${location.pathname.replace(/\//g, '_') || 'document'}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
      };
      // Clone the element to avoid modifying the live DOM, and remove interactive elements
      const clonedElement = element.cloneNode(true);
      // Remove elements not desired in PDF (e.g., sidebars, navbars, footers, export buttons themselves)
      clonedElement.querySelectorAll('nav, footer, .sidebar, .navbar, .theme-edit-this-page, .PdfExportButtonContainer').forEach(el => el.remove());
      // Re-add ids to the cloned content if needed for styling within html2pdf
      clonedElement.id = 'clonedPdfContent';


      html2pdf().from(clonedElement).set(opt).save();
    } else {
      alert('Could not find content to export.');
    }
  };

  return (
    <div className="PdfExportButtonContainer" style={{ marginLeft: '10px' }}>
      <button onClick={handleExport} className="button button--secondary">
        Export to PDF
      </button>
    </div>
  );
}

export default PdfExportButton;
