import React, { useRef } from 'react';
import Barcode from 'react-barcode';
import { Download } from 'lucide-react';

const BarcodeCard = ({ value, format, isValid }) => {
  const containerRef = useRef(null);

  const handleDownload = () => {
    const svg = containerRef.current.querySelector('svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    // Scale up for better quality
    const scale = 2;
    const svgSize = svg.getBoundingClientRect();
    canvas.width = svgSize.width * scale;
    canvas.height = svgSize.height * scale;

    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      ctx.fillStyle = 'white'; // Background color
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const pngUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngUrl;
      downloadLink.download = `barcode-${value || 'empty'}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(url);
    };

    img.src = url;
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={containerRef}
        className={`bg-white dark:bg-white/95 p-8 rounded-2xl flex items-center justify-center min-h-[220px] transition-all duration-500 shadow-inner ${
          isValid ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        {isValid && (
          <Barcode
            value={value}
            format={format}
            background="transparent"
            lineColor="#0f172a" /* Slate 900 for high contrast */
            width={2}
            height={100}
            displayValue={true}
            font="monospace"
            fontSize={14}
            margin={0}
          />
        )}
      </div>

      <button
        onClick={handleDownload}
        disabled={!isValid}
        className="mt-8 flex items-center gap-2 px-6 py-2.5 bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 rounded-full font-medium shadow-lg hover:bg-slate-700 dark:hover:bg-white active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all duration-200"
      >
        <Download size={18} />
        Download PNG
      </button>
    </div>
  );
};

export default BarcodeCard;
