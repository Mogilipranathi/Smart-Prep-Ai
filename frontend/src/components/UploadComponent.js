import React, { useState, useEffect } from 'react'; 
import axios from "axios";
import { useNavigate } from "react-router-dom";

const styles = {
  heading: {
    fontSize: '2.5rem',
    fontWeight: '700',
    marginBottom: '1.5rem',
    lineHeight: 1.2,
  },
  button: {
    padding: '14px 28px',
    fontSize: '1rem',
    fontWeight: '600',
    color: '#1E1E2F',
    background: '#7F5AF0',
    border: 'none',
    borderRadius: '30px',
    cursor: 'pointer',
    boxShadow: '0 8px 15px rgba(127, 90, 240, 0.3)',
    transition: 'all 0.3s ease',
    userSelect: 'none',
    width: '100%',
  },
};

const UploadComponent = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [uploadResult, setUploadResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const [metadata, setMetadata] = useState({
    title: "Final Exam",
    subject: "",
    branch: "CSM",
    semester: "2-2",
    year: "",
    university: "KG Reddy",
    courseCode: ""
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleMetadataChange = (e) => {
    const { name, value } = e.target;
    setMetadata(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first.");
      return;
    }

    if (!metadata.subject) {
      alert("Please enter a subject name.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "wjyt84ko");
    formData.append("folder", "question-papers");

    const filename = `${metadata.branch}_${metadata.semester}_${metadata.subject.replace(/\s+/g, '-')}_${metadata.year}`;
    formData.append("public_id", filename);
    formData.append("context", JSON.stringify({ custom: metadata }));

    formData.append("tags", [
      metadata.branch.toLowerCase(),
      metadata.semester.toLowerCase(),
      metadata.subject.toLowerCase().replace(/\s+/g, '-'),
      metadata.year
    ].join(","));

    try {
      setLoading(true);
      setProgress(0);
      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/dgoogwc7u/auto/upload",
        formData,
        {
          onUploadProgress: (event) => {
            const percent = Math.round((event.loaded * 100) / event.total);
            setProgress(percent);
          },
        }
      );

      setUploadResult({
        url: response.data.secure_url,
        subject: metadata.subject,
        metadata: metadata
      });

    } catch (error) {
      console.error("❌ Upload error:", error);
      alert("Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const navButtonStyle = {
    backgroundColor: "#1976d2",
    color: "white",
    padding: "8px 16px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      {/* Navbar */}
      <div style={{
        backgroundColor: "#0d47a1",
        color: "white",
        padding: "15px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
      }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <span style={{ fontWeight: "bold", fontSize: "1.3rem", marginRight: "20px" }}>SmartPrep AI</span>
          <nav style={{ display: "flex", gap: "12px" }}>
            <button onClick={() => navigate("/")} style={navButtonStyle}>Home</button>
            <button onClick={() => navigate("/upload")} style={{ ...navButtonStyle, backgroundColor: "#1565c0" }}>📄 Upload</button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        maxWidth: "800px",
        margin: "20px auto",
        padding: "20px",
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
      }}>
        <h2 style={styles.heading}>📄 Upload Question Paper</h2>

        {/* Metadata Fields */}
        {["title", "subject", "year", "courseCode"].map(field => (
          <div key={field} style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px" }}>{field.charAt(0).toUpperCase() + field.slice(1)}:</label>
            <input
              type="text"
              name={field}
              value={metadata[field]}
              onChange={handleMetadataChange}
              placeholder={`Enter ${field}`}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "6px"
              }}
              required={field === "subject"}
            />
          </div>
        ))}

        {/* Static Fields */}
        <div style={{ display: "flex", gap: "15px", marginBottom: "15px" }}>
          <div>
            <label>Branch:</label>
            <select name="branch" value={metadata.branch} onChange={handleMetadataChange} style={{ padding: "10px", borderRadius: "6px" }}>
              <option value="CSM">CSM</option>
              <option value="CSE">CSE</option>
              <option value="ME">ME</option>
              <option value="ECE">ECE</option>
            </select>
          </div>
          <div>
            <label>Semester:</label>
            <select name="semester" value={metadata.semester} onChange={handleMetadataChange} style={{ padding: "10px", borderRadius: "6px" }}>
              <option value="2-1">2-1</option>
              <option value="2-2">2-2</option>
              <option value="3-1">3-1</option>
              <option value="3-2">3-2</option>
              <option value="4-1">4-1</option>
              <option value="4-2">4-2</option>
            </select>
          </div>
        </div>

        {/* File Input */}
        <div style={{ marginBottom: "15px" }}>
          <label>Select PDF File:</label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files[0])}
            style={{ display: "block", marginTop: "5px" }}
          />
        </div>

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          disabled={loading}
          style={{
            backgroundColor: loading ? "#bbb" : "#1976d2",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginTop: "10px"
          }}
        >
          {loading ? "Uploading..." : "Upload"}
        </button>

        {/* Progress Bar */}
        {loading && (
          <div style={{ marginTop: "15px" }}>
            <div style={{
              height: "10px",
              backgroundColor: "#ddd",
              borderRadius: "5px",
              overflow: "hidden"
            }}>
              <div style={{
                width: `${progress}%`,
                backgroundColor: "#4caf50",
                height: "100%"
              }}></div>
            </div>
            <p style={{ fontSize: "0.9rem", marginTop: "5px" }}>{progress}% uploaded</p>
          </div>
        )}

        {/* Result */}
        {uploadResult && (
          <div style={{ marginTop: "20px" }}>
            <h4 style={{ color: "#4caf50" }}>✅ Upload Successful!</h4>
            <p><strong>Subject:</strong> {uploadResult.subject}</p>
            <p><a href={uploadResult.url} target="_blank" rel="noopener noreferrer">📂 View Uploaded File</a></p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadComponent;
