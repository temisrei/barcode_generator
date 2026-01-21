import React from 'react';

const formats = [
  { label: 'Code 39', value: 'CODE39' },
  { label: 'Code 128', value: 'CODE128' },
  { label: 'EAN-13', value: 'EAN13' },
  { label: 'UPC', value: 'UPC' },
];

const InputForm = ({ value, setValue, format, setFormat }) => {
  const handleInputChange = (e) => {
    let newValue = e.target.value;

    // Auto-uppercase for CODE39
    if (format === 'CODE39') {
      newValue = newValue.toUpperCase();
    }

    // Numeric only for EAN13 and UPC
    if (format === 'EAN13' || format === 'UPC') {
      newValue = newValue.replace(/\D/g, '');
    }

    setValue(newValue);
  };

  return (
    <div className="space-y-6">
      {/* Format Selector */}
      <div>
        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Barcode Format
        </label>
        <div className="flex flex-wrap gap-2 p-1 bg-slate-100 rounded-xl">
          {formats.map((f) => (
            <button
              key={f.value}
              onClick={() => setFormat(f.value)}
              className={`flex-1 py-1.5 px-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                format === f.value
                  ? 'bg-white text-slate-800 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Field */}
      <div>
        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Value to Encode
        </label>
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          placeholder="Enter value..."
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-200 focus:border-slate-300 transition-all font-mono text-slate-700 placeholder:text-slate-300"
        />
        <p className="mt-2 text-[10px] text-slate-400">
          {format === 'CODE39' && 'Supports uppercase A-Z, 0-9, and symbols - . $ / + % SPACE'}
          {(format === 'EAN13' || format === 'UPC') && 'Numeric digits only'}
          {format === 'CODE128' && 'Supports all ASCII characters'}
        </p>
      </div>
    </div>
  );
};

export default InputForm;
