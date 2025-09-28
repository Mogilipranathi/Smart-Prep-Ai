import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SummaryComponent = () => {
  const [papers, setPapers] = useState([]);
  const [selectedPaper, setSelectedPaper] = useState(null);
  const [summary, setSummary] = useState('');
  const [metadata, setMetadata] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPapers = async () => {
      try {
        const res = await axios.get('http://localhost:8000/api/papers');
        setPapers(res.data.papers);
      } catch (err) {
        setError('Failed to load papers. Please try again later.');
      }
    };
    fetchPapers();
  }, []);

  const handleSummarize = async () => {
    if (!selectedPaper) {
      setError('Please select a paper first');
      return;
    }

    setLoading(true);
    setError('');
    setSummary('');
    setMetadata(null);

    try {
      const res = await axios.post('http://localhost:8000/api/summarize', {
        paper_id: selectedPaper.public_id,
        paper_url: selectedPaper.url
      });

      setSummary(res.data.summary);
      setMetadata(res.data.metadata);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to generate summary');
    } finally {
      setLoading(false);
    }
  };

  const formatPaperName = (paper) => {
    const filename = paper.filename.replace(/_/g, ' ');
    return filename.length > 40 
      ? `${filename.substring(0, 40)}...` 
      : filename;
  };

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-2xl font-bold mb-6 text-blue-800">Question Paper Analyzer</h1>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select a question paper
        </label>
        <select
          className="w-full p-2 border rounded-lg shadow-sm"
          onChange={(e) => setSelectedPaper(papers.find(p => p.public_id === e.target.value))}
          disabled={loading}
        >
          <option value="">-- Select paper --</option>
          {papers.map((paper) => (
            <option key={paper.public_id} value={paper.public_id}>
              {formatPaperName(paper)}
            </option>
          ))}
        </select>
      </div>

      {selectedPaper && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-700">Selected Paper:</h3>
          <p className="truncate">{selectedPaper.filename.replace(/_/g, ' ')}</p>
          <a 
            href={selectedPaper.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline text-sm"
          >
            View original PDF
          </a>
        </div>
      )}

      <button
        onClick={handleSummarize}
        disabled={!selectedPaper || loading}
        className={`px-4 py-2 rounded-lg text-white font-medium ${
          !selectedPaper || loading 
            ? 'bg-gray-400 cursor-not-allowed' 
            : 'bg-blue-600 hover:bg-blue-700'
        }`}
      >
        {loading ? (
          <span className="flex items-center">
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analyzing...
          </span>
        ) : 'Analyze Paper'}
      </button>

      {error && (
        <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {metadata && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>📄 Pages: <span className="font-medium">{metadata.page_count}</span></div>
            <div>✍️ Words: <span className="font-medium">{metadata.word_count.toLocaleString()}</span></div>
          </div>
        </div>
      )}

      {summary && (
        <div className="mt-6 p-4 bg-white border rounded-lg shadow">
          <h2 className="text-xl font-bold mb-3 text-blue-800">Analysis Results</h2>
          <div className="whitespace-pre-line bg-gray-50 p-3 rounded">
            {summary.split('\n').map((line, i) => (
              <p key={i} className="mb-2 last:mb-0">
                {line.startsWith('📄') ? <span className="text-lg">{line}</span> : line}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SummaryComponent;