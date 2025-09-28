import React, { useState, useEffect } from 'react';
import axios from 'axios';


const UploadPaper = () => {
  const [file, setFile] = useState(null);
  const [subject, setSubject] = useState('');
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [uploadedPapers, setUploadedPapers] = useState([]);

  // Cloudinary configuration - REPLACE THESE WITH YOUR ACTUAL VALUES
  const CLOUD_NAME = 'your_cloud_name';
  const UPLOAD_PRESET = 'your_upload_preset'; // Must be unsigned for direct uploads

  const subjects = [
    "Automata Theory",
    "Compiler Design",
    "Data Structures",
    "Algorithms",
    "Computer Networks"
  ];

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    
    if (!selectedFile) return;
    
    if (selectedFile.type !== "application/pdf") {
      setMessage({ text: "Only PDF files are allowed", type: "error" });
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setMessage({ text: "File size should not exceed 10MB", type: "error" });
      return;
    }

    setFile(selectedFile);
    setMessage({ text: "", type: "" });
  };

  const uploadToCloudinary = async () => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', UPLOAD_PRESET);
    formData.append('folder', 'question_papers');
    formData.append('tags', subject);

    try {
      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          // Add timeout
          timeout: 30000 // 30 seconds
        }
      );
      
      return response.data;
    } catch (error) {
      console.error('Cloudinary upload error:', error);
      // More detailed error handling
      if (error.response) {
        throw new Error(`Cloudinary error: ${error.response.data.error.message}`);
      } else if (error.request) {
        throw new Error('No response from Cloudinary. Check your network connection.');
      } else {
        throw new Error('Failed to setup upload request.');
      }
    }
  };

  const savePaperToDatabase = async (cloudinaryData) => {
    try {
      const response = await axios.post('http://localhost:5005/api/papers', {
        subject,
        url: cloudinaryData.secure_url,
        public_id: cloudinaryData.public_id,
        name: file.name,
        pages: cloudinaryData.pages
      });
      return response.data;
    } catch (error) {
      console.error('Database save error:', error);
      throw new Error('Failed to save paper details to database');
    }
  };

  const handleUpload = async () => {
    if (!subject) {
      setMessage({ text: "Please select a subject", type: "error" });
      return;
    }

    if (!file) {
      setMessage({ text: "Please select a file to upload", type: "error" });
      return;
    }

    setUploading(true);
    setMessage({ text: "Uploading...", type: "info" });

    try {
      // Step 1: Upload to Cloudinary
      const cloudinaryResponse = await uploadToCloudinary();
      
      // Step 2: Save metadata to database
      await savePaperToDatabase(cloudinaryResponse);
      
      // Step 3: Update UI
      setMessage({ 
        text: `✅ ${file.name} uploaded successfully!`, 
        type: "success" 
      });
      
      setUploadedPapers(prev => [...prev, {
        subject,
        url: cloudinaryResponse.secure_url,
        name: file.name,
        public_id: cloudinaryResponse.public_id
      }]);
      
      setFile(null);
      setSubject("");
    } catch (error) {
      setMessage({ 
        text: `❌ Upload failed: ${error.message}`, 
        type: "error" 
      });
      console.error('Full upload error:', error);
    } finally {
      setUploading(false);
    }
  };

  // ... rest of the component remains the same ...
};

export default UploadPaper;