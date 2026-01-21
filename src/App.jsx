import React, { useState, useEffect } from 'react';
import InputForm from './components/InputForm';
import BarcodeCard from './components/BarcodeCard';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const [inputValue, setInputValue] = useState('123456789');
  const [format, setFormat] = useState('CODE39');
  const [error, setError] = useState(null);

  useEffect(() => {
    validate(inputValue, format);
  }, [inputValue, format]);

  const validate = (value, currentFormat) => {
    if (!value) {
      setError(null); // Just hide everything if empty
      return;
    }

    if (currentFormat === 'EAN13') {
      if (!/^\d{12,13}$/.test(value)) {
        setError('EAN-13 requires 12 or 13 numeric digits.');
        return;
      }
    }

    if (currentFormat === 'UPC') {
      if (!/^\d{11,12}$/.test(value)) {
        setError('UPC requires 11 or 12 numeric digits.');
        return;
      }
    }

    if (currentFormat === 'CODE39') {
      // Code 39 supports: A-Z, 0-9, SPACE, -, ., $, /, +, %
      if (!/^[0-9A-Z\-\.\$\/\+\%\s]+$/.test(value)) {
        setError('CODE39 contains unsupported characters.');
        return;
      }
    }

    // Basic validity check for the specific format library
    // JsBarcode sometimes throws or silently fails for length issues in EAN/UPC or specific char rules
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex items-center justify-center p-6">
      <div className="w-full max-w-xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">CleanBar</h1>
          <p className="text-slate-500 font-medium">Minimalist Barcode Generator</p>
        </header>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12">
          <InputForm
            value={inputValue}
            setValue={setInputValue}
            format={format}
            setFormat={setFormat}
          />

          <ErrorMessage message={error} />

          <div className="mt-12 pt-12 border-t border-slate-50">
            <BarcodeCard
              value={inputValue}
              format={format}
              isValid={!error && inputValue.length > 0}
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-slate-400 text-xs">
          Built with React & Tailwind CSS
        </footer>
      </div>
    </div>
  );
}

export default App;
