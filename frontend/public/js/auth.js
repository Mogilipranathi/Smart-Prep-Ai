// Handle login form submission
document.getElementById('login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        localStorage.setItem('token', data.token);
        window.location.href = 'app.html';
      } else {
        alert(data.error || 'Login failed');
      }
    } catch (err) {
      alert('Login failed');
    }
  });
  
  // Handle signup form submission
  document.getElementById('signup-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        localStorage.setItem('token', data.token);
        window.location.href = 'app.html';
      } else {
        alert(data.error || 'Signup failed');
      }
    } catch (err) {
      alert('Signup failed');
    }
  });
  
  // Handle logout
  document.getElementById('logout')?.addEventListener('click', () => {
    localStorage.removeItem('token');
    window.location.href = 'index.html';
  });
  
  // Check authentication on app load
  if (window.location.pathname.includes('app.html')) {
    if (!localStorage.getItem('token')) {
      window.location.href = 'index.html';
    }
  }