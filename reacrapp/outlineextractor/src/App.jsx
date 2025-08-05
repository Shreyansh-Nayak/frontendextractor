import React, { useState } from 'react';

export default function PDFOutlineExtractor() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [outline, setOutline] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setOutline(null);
  };

  const handleExtract = async () => {
    if (!file) return;
    setLoading(true);

    // Simulate extraction process
    setTimeout(() => {
      setOutline(["Introduction", "Chapter 1", "Chapter 2", "Conclusion"]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a] text-white px-4">
      <div className="max-w-xl w-full bg-[#1e1e1e] rounded-2xl shadow-2xl p-8">
        <h1 className="text-4xl font-bold mb-2 text-center text-white">PDF Outline Extractor</h1>
        <p className="text-center text-gray-400 mb-6">Quickly extract structured outlines from any PDF file</p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
          <input
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="w-full sm:w-auto px-4 py-2 rounded bg-white text-black file:mr-4 file:py-2 file:px-4 file:rounded file:border-0"
          />
          <button
            onClick={handleExtract}
            disabled={!file || loading}
            className="bg-indigo-600 hover:bg-indigo-700 transition-all duration-200 text-white px-6 py-2 rounded-lg disabled:opacity-50"
          >
            {loading ? 'Extracting...' : 'Extract Outline'}
          </button>
        </div>

        {outline && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-2">Extracted Outline:</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-200">
              {outline.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
