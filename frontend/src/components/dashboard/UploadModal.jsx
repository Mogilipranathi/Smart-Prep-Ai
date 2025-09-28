import React, { useState } from 'react';
import { uploadPaper } from '../../api/papers';
import './UploadModal.css';

const UploadModal = ({ onClose }) => {
  const [subject, setSubject] = useState('');
  const [branch, setBranch] = useState('CSE');
  const [year, setYear] = useState('2nd Year');
  const [semester, setSemester] = useState('Odd');
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file');
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('subject', subject);
      formData.append('branch', branch);
      formData.append('year', year);
      formData.append('semester', semester);
      formData.append('file', file);

      await uploadPaper(formData);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-card">
        <h2>Upload Question Paper</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Branch</label>
              <select value={branch} onChange={(e) => setBranch(e.target.value)}>
                <option value="CSE">CSE</option>
                <option value="ECE">ECE</option>
                <option value="EEE">EEE</option>
              </select>
            </div>
            <div className="form-group">
              <label>Year</label>
              <select value={year} onChange={(e) => setYear(e.target.value)}>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>
            <div className="form-group">
              <label>Semester</label>
              <select value={semester} onChange={(e) => setSemester(e.target.value)}>
                <option value="Odd">Odd</option>
                <option value="Even">Even</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Question Paper (PDF)</label>
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setFile(e.target.files[0])}
              required
            />
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="glass-button">
              Cancel
            </button>
            <button 
              type="submit" 
              className="glass-button primary"
              disabled={isUploading}
            >
              {isUploading ? 'Uploading...' : 'Upload'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;