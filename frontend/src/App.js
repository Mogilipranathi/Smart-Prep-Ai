import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Existing components
import Login from "./components/Login";
import SignUp from "./components/Register";
import Profile from "./components/Profile";
import Dashboard from "./components/Dashboard";
import UploadComponent from "./components/UploadComponent";
import ViewPapersComponent from "./components/ViewPapersComponent";
import SummaryComponent from "./components/SummaryComponent";
import ExtractAllQuestions from "./components/ExtractAllQuestions";
import Navbar from './components/Navbar';
import Welcome from './components/Welcome';

// New answer generation components
import GenerateAnswer from "./components/GenerateAnswer";
import BatchAnswers from "./components/BatchAnswer";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { auth } from "./components/firebase";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  return (
    <Router>
      <div className="App">
        <div className="auth-wrapper">
          <div className="auth-inner">
            <Routes>
              {/* Auth routes */}
              <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Login />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<SignUp />} />
              <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />

              {/* Dashboard + Feature Routes */}
              <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
              <Route path="/upload" element={user ? <UploadComponent /> : <Navigate to="/login" />} />
              <Route path="/view" element={user ? <ViewPapersComponent /> : <Navigate to="/login" />} />
              <Route path="/summary" element={user ? <SummaryComponent /> : <Navigate to="/login" />} />
              <Route path="/extract_all_questions" element={user ? <ExtractAllQuestions /> : <Navigate to="/login" />} />
              {/* New Answer Generation Routes */}
              
              <Route path="/answer" element={user ? <GenerateAnswer /> : <Navigate to="/login" />} />

              <Route path="/batch-answers" element={user ? <BatchAnswers /> : <Navigate to="/login" />} />
              <Route path="/Navbar" element={<Navbar />} />
              <Route path="/welcome" element={<Welcome />} />
            </Routes>
            <ToastContainer />
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;