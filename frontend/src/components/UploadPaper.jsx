const UploadPaper = () => {
  const [subject, setSubject] = useState("");
  const [file, setFile] = useState(null);

  const handleUpload = () => {
    // API call to upload paper (using axios)
  };

  return (
    <div className="upload-box">
      <h3>Upload Paper</h3>
      <input 
        type="text" 
        placeholder="Subject" 
        value={subject} 
        onChange={(e) => setSubject(e.target.value)} 
      />
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
};