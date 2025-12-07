// physical_ai/src/theme/DocItemFooter/index.js
import React from 'react';
import DocItemFooter from '@theme-original/DocItemFooter';
import PdfExportButton from '@site/src/components/PdfExportButton';

export default function DocItemFooterWrapper(props) {
  return (
    <>
      <DocItemFooter {...props} />
      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end' }}>
        <PdfExportButton />
      </div>
    </>
  );
}
