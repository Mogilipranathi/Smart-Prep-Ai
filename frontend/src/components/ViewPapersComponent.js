import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ViewPapersComponent = () => {
  const navigate = useNavigate();
  const [navigation, setNavigation] = useState({
    course: "",
    semester: "",
    branch: "",
    subject: ""
  });

  const [papers, setPapers] = useState([]);
  const [filteredPapers, setFilteredPapers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [openPanel, setOpenPanel] = useState("course");
  const [searchQuery, setSearchQuery] = useState("");

  const availableOptions = {
    courses: ["B.Tech", "M.Tech", "M.Pharmacy", "MBA", "MCA"],
    semesters: {
      "B.Tech": ["I-I", "I-II", "II-I", "II-II", "III-I", "III-II", "IV-I", "IV-II"],
      "M.Tech": ["1st Sem", "2nd Sem", "3rd Sem", "4th Sem"]
    },
    branches: {
      "B.Tech": ["CSE", "ECE", "EEE", "ME", "CIVIL", "CSD", "CSM"],
      "M.Tech": ["CSE", "AI", "DS"]
    },
    subjects: {
      "B.Tech-III-I-CSE": ["DISASTER MANAGEMENT", "HUMAN VALUES AND PROFESSIONAL ETHICS", "INTELLECTUAL PROPERTY RIGHTS", "COMPILER DESIGN", "COMPUTER NETWORKS", "SOFTWARE ENGINEERING", "OPERATING SYSTEMS", "PRINCIPLES OF PROGRAMMING LANGUAGES"],
      "B.Tech-III-II-CSE": ["WEB TECHNOLOGIES", "INFORMATION SECURITY", "OBJECT ORIENTED ANALYSIS AND DESIGN", "INTRODUCTION TO ANALYTICS", "INFORMATION SECURITY MANAGEMENT", "DISTRIBUTED SYSTEMS", "MANAGERIAL ECONOMICS AND FINANCIAL ANALYSIS", "SOFTWARE TESTING METHODOLOGIES"],
      "B.Tech-III-II-ME": ["FINITE ELEMENT METHODS", "REFRIGERATION AND AIR CONDITIONING", "AUTOMOBILE ENGINEERING", "INTELLECTUAL PROPERTY RIGHTS", "HUMAN VALUES AND PROFESSIONAL ETHICS", "DISASTER MANAGEMENT", "DESIGN OF MACHINE MEMBERS - II", "HEAT TRANSFER"],
      "B.Tech-III-II-CSM": ["DATA ANALYTICS", "DATA MINING", "NATURAL LANGUAGE PROCESSING", "AUTOMATA THEORY AND COMPILER DESIGN", "REMOTE SENSING & GIS"],
      "B.Tech-III-I-CSM": ["DESIGN AND ANALYSIS OF ALGORITHMS", "MACHINE LEARNING", "COMPUTER NETWORKS", "INFORMATION SECURITY", "FUNDAMENTALS OF IOT"],
      "CSE": ["DSA", "DBMS", "CN", "OS", "AI"],
      "ECE": ["Analog", "Digital", "Signals"],
      "EEE": ["Circuits", "EMT", "Machines"],
      "ME": ["Thermo", "Design", "Production"],
      "CIVIL": ["Structures", "Geotech", "Hydraulics"],
      "AI": ["ML", "DL"],
      "DS": ["Stats", "Big Data"]
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fetchPapers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get("http://localhost:8000/api/papers");
      setPapers(Array.isArray(response.data) ? response.data : response.data.papers || []);
    } catch (err) {
      setError(err.message);
      setPapers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPapers();
  }, []);

  useEffect(() => {
    if (navigation.subject) {
      const query = navigation.subject.toLowerCase().replace(/\s+/g, "-");
      const filtered = papers.filter((paper) => {
        const tagMatch = paper.tags?.some(tag =>
          tag.toLowerCase().includes(query)
        );
        const filenameMatch = paper.filename?.toLowerCase().includes(query);
        return tagMatch || filenameMatch;
      });
      setFilteredPapers(filtered);
    } else {
      setFilteredPapers([]);
    }
  }, [navigation.subject, papers]);

  const navigateTo = (level, value) => {
    setNavigation(prev => {
      const newNav = { ...prev };
      if (level === "course") {
        newNav.course = value;
        newNav.semester = "";
        newNav.branch = "";
        newNav.subject = "";
        setOpenPanel("semester");
      } else if (level === "semester") {
        newNav.semester = value;
        newNav.branch = "";
        newNav.subject = "";
        setOpenPanel("branch");
      } else if (level === "branch") {
        newNav.branch = value;
        newNav.subject = "";
        setOpenPanel("subject");
      } else if (level === "subject") {
        newNav.subject = value;
        setOpenPanel("");
      }
      return newNav;
    });
  };

  const handleBack = () => {
    if (openPanel === "subject") {
      setOpenPanel("branch");
      setNavigation(prev => ({ ...prev, subject: "" }));
    } else if (openPanel === "branch") {
      setOpenPanel("semester");
      setNavigation(prev => ({ ...prev, branch: "", subject: "" }));
    } else if (openPanel === "semester") {
      setOpenPanel("course");
      setNavigation(prev => ({ ...prev, semester: "", branch: "", subject: "" }));
    }
  };

  const renderOptions = (level, options) => (
    <div style={{ padding: "20px" }}>
      <div style={{ 
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "15px",
        marginBottom: "20px"
      }}>
        {options.map((opt, index) => (
          <button
            key={index}
            style={{
              padding: "15px",
              borderRadius: "8px",
              textAlign: "center",
              transition: "all 0.2s",
              backgroundColor: navigation[level] === opt ? "#e3f2fd" : "#f5f5f5",
              color: navigation[level] === opt ? "#1976d2" : "#333",
              border: navigation[level] === opt ? "2px solid #90caf9" : "1px solid #e0e0e0",
              cursor: "pointer",
              ':hover': {
                backgroundColor: "#e3f2fd",
                transform: "translateY(-2px)"
              }
            }}
            onClick={() => navigateTo(level, opt)}
          >
            {opt}
          </button>
        ))}
      </div>
      {level !== "course" && (
        <button
          onClick={handleBack}
          style={{
            marginTop: "10px",
            color: "#1976d2",
            backgroundColor: "transparent",
            border: "none",
            cursor: "pointer",
            fontSize: "0.9rem",
            display: "flex",
            alignItems: "center",
            gap: "5px",
            ':hover': {
              textDecoration: "underline"
            }
          }}
        >
          ← Back
        </button>
      )}
    </div>
  );

  const getSemesters = () => availableOptions.semesters[navigation.course] || [];
  const getBranches = () => availableOptions.branches[navigation.course] || [];
  const getSubjects = () => {
    const key = `${navigation.course}-${navigation.semester}-${navigation.branch}`;
    return availableOptions.subjects[key] || availableOptions.subjects[navigation.branch] || [];
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return 'Unknown size';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown date';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      {/* Unified Navigation Bar */}
      <div style={{
        backgroundColor: "#0d47a1",
        color: "white",
        padding: "12px 20px",
        borderBottom: "2px solid #1565c0",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxShadow: "0 2px 10px rgba(0,0,0,0.2)"
      }}>
        <div style={{ 
          display: "flex", 
          alignItems: "center",
          gap: "30px"
        }}>
          
          
          <div style={{ 
            display: "flex",
            gap: "15px",
            alignItems: "center"
          }}>
            <button 
              onClick={() => navigate("/")}
              style={{
                padding: "8px 15px",
                backgroundColor: "transparent",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "500",
                ':hover': {
                  backgroundColor: "#1565c0"
                }
              }}
            >
              🏠 Home
            </button>
            
            <div style={{ 
              display: "flex",
              alignItems: "center",
              gap: "15px"
            }}>
              <button 
                onClick={() => navigate("/upload")}
                style={{
                  padding: "8px 15px",
                  backgroundColor: "#1565c0",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "500",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  ':hover': {
                    backgroundColor: "#0d47a1"
                  }
                }}
              >
                📄 Question Papers
              </button>
              
              <button 
                onClick={() => navigate("/view")}
                style={{
                  padding: "8px 15px",
                  backgroundColor: "#1565c0",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "500",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  ':hover': {
                    backgroundColor: "#0d47a1"
                  }
                }}
              >
                👁️ View Papers
              </button>
            </div>
          </div>
        </div>
        
        <div style={{ 
          display: "flex",
          alignItems: "center",
          gap: "15px"
        }}>
          
        </div>
      </div>

      {/* Main Content */}
      <div style={{ 
        maxWidth: "1200px",
        margin: "20px auto",
        padding: "20px",
        backgroundColor: "white",
        borderRadius: "8px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ 
          fontSize: "1.8rem",
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: "20px",
          color: "#333"
        }}>
          📚 Course Papers Navigation
        </h2>

        <div style={{ 
          color: "#666",
          textAlign: "center",
          marginBottom: "20px"
        }}>
          {navigation.course && <span>Courses / {navigation.course} / </span>}
          {navigation.semester && <span>{navigation.semester} / </span>}
          {navigation.branch && <span>{navigation.branch} / </span>}
          {navigation.subject && <span style={{ fontWeight: "600" }}> {navigation.subject}</span>}
        </div>

        {openPanel === "course" && renderOptions("course", availableOptions.courses)}
        {openPanel === "semester" && renderOptions("semester", getSemesters())}
        {openPanel === "branch" && renderOptions("branch", getBranches())}
        {openPanel === "subject" && renderOptions("subject", getSubjects())}

        {navigation.subject && (
          <div style={{ marginTop: "30px" }}>
            <h3 style={{ 
              fontSize: "1.4rem",
              fontWeight: "600",
              marginBottom: "20px",
              textAlign: "center"
            }}>
              📂 Papers for {navigation.subject} ({filteredPapers.length} found)
            </h3>

            {loading && (
              <div style={{ 
                textAlign: "center",
                padding: "20px"
              }}>
                <div style={{
                  display: "inline-block",
                  width: "40px",
                  height: "40px",
                  border: "4px solid #f3f3f3",
                  borderTop: "4px solid #3498db",
                  borderRadius: "50%",
                  animation: "spin 1s linear infinite"
                }}></div>
                <style>{`
                  @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                  }
                `}</style>
              </div>
            )}

            {error && (
              <div style={{ 
                backgroundColor: "#fee2e2",
                borderLeft: "4px solid #ef4444",
                color: "#b91c1c",
                padding: "16px",
                marginBottom: "20px",
                borderRadius: "4px"
              }}>
                <p style={{ fontWeight: "500" }}>⚠️ Error: {error}</p>
                <button
                  onClick={fetchPapers}
                  style={{
                    marginTop: "10px",
                    backgroundColor: "#ef4444",
                    color: "white",
                    fontWeight: "500",
                    padding: "8px 16px",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    ':hover': {
                      backgroundColor: "#dc2626"
                    }
                  }}
                >
                  Retry
                </button>
              </div>
            )}

            {!loading && filteredPapers.length === 0 && (
              <div style={{ 
                textAlign: "center",
                padding: "20px",
                color: "#666"
              }}>
                No papers found for <strong>{navigation.subject}</strong>.
              </div>
            )}

            {!loading && filteredPapers.length > 0 && (
              <div style={{ 
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: "20px"
              }}>
                {filteredPapers.map((paper, index) => (
                  <div key={index} style={{ 
                    backgroundColor: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    padding: "20px",
                    transition: "all 0.2s",
                    ':hover': {
                      transform: "translateY(-3px)",
                      boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
                    }
                  }}>
                    <div style={{ 
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: "12px"
                    }}>
                      <a
                        href={paper.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          color: "#1e40af",
                          fontWeight: "600",
                          textDecoration: "none",
                          ':hover': {
                            textDecoration: "underline"
                          }
                        }}
                      >
                        📄 {paper.subject || navigation.subject || paper.filename}
                      </a>
                      <a
                        href={paper.url}
                        download
                        style={{
                          color: "#166534",
                          fontWeight: "500",
                          textDecoration: "none",
                          ':hover': {
                            textDecoration: "underline"
                          }
                        }}
                      >
                        Download
                      </a>
                    </div>
                    <div style={{ 
                      fontSize: "0.9rem",
                      color: "#4b5563"
                    }}>
                      <div style={{ marginBottom: "6px" }}>
                        <strong>Uploaded:</strong> {formatDate(paper.created_at)}
                      </div>
                      <div style={{ marginBottom: "6px" }}>
                        <strong>Size:</strong> {formatFileSize(paper.size_bytes)}
                      </div>
                      {paper.tags?.length > 0 && (
                        <div>
                          <strong>Tags:</strong> {paper.tags.join(", ")}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewPapersComponent;