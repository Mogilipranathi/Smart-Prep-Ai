document.getElementById('upload-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const subject = document.getElementById('subject').value;
    const branch = document.getElementById('branch').value;
    const year = document.getElementById('year').value;
    const semester = document.getElementById('semester').value;
    const fileInput = document.getElementById('file');
    
    if (!fileInput.files.length) {
      alert('Please select a file');
      return;
    }
    
    const formData = new FormData();
    formData.append('subject', subject);
    formData.append('branch', branch);
    formData.append('year', year);
    formData.append('semester', semester);
    formData.append('file', fileInput.files[0]);
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/papers', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });
      
      if (response.ok) {
        alert('Paper uploaded successfully!');
        document.getElementById('upload-form').reset();
        loadPapers();
      } else {
        const error = await response.json();
        alert(error.error || 'Upload failed');
      }
    } catch (err) {
      alert('Upload failed');
    }
  });
  
  function loadPapers() {
    // Implementation to reload papers list
  }