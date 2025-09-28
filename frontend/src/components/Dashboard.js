import { useEffect, useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "./firebase";
import Chatbot from "./Chatbot";

const Dashboard = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [showTaskManager, setShowTaskManager] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [reminderTime, setReminderTime] = useState("");
  const audioRef = useRef(null);

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth" // Smooth scrolling animation
    });
  }, []);

  const checkReminders = useCallback((tasksToCheck) => {
    const now = new Date();
    let needsUpdate = false;
    let hasActiveReminder = false;

    const updatedTasks = tasksToCheck.map(task => {
      if (!task.reminder || task.status === "completed") return task;
      
      const reminderDate = new Date(task.reminder);
      const isToday = reminderDate.toDateString() === now.toDateString();
      const isPastDue = reminderDate <= now;
      const shouldNotify = (isToday || isPastDue) && !task.notificationShown;

      if (shouldNotify) {
        const timeString = reminderDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const statusMessage = isPastDue ? `PAST DUE (was ${timeString})` : `DUE TODAY at ${timeString}`;
        
        setNotificationMessage(`Reminder: ${task.text} - ${statusMessage}`);
        setShowNotification(true);
        hasActiveReminder = true;

        if (!audioRef.current) {
          audioRef.current = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-alarm-digital-clock-beep-989.mp3");
          audioRef.current.loop = true;
          audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
        }

        needsUpdate = true;
        return { ...task, notificationShown: true };
      }
      return task;
    });

    if (hasActiveReminder) {
      setTimeout(() => {
        setShowNotification(false);
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current = null;
        }
      }, 10000);
    }

    if (needsUpdate) {
      setTasks(updatedTasks);
      localStorage.setItem("studentTasks", JSON.stringify(updatedTasks));
    }
  }, []);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (!user) navigate("/login");
    });

    const savedTasks = JSON.parse(localStorage.getItem("studentTasks")) || [];
    setTasks(savedTasks);
    checkReminders(savedTasks);

    const interval = setInterval(() => {
      const currentTasks = JSON.parse(localStorage.getItem("studentTasks")) || [];
      checkReminders(currentTasks);
    }, 60000);

    return () => {
      unsubscribe();
      clearInterval(interval);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [navigate, checkReminders]);

  const addTask = () => {
    if (newTask.trim()) {
      let reminderDate = null;

      if (reminderTime) {
        const [hours, minutes] = reminderTime.split(':').map(Number);
        reminderDate = new Date();
        reminderDate.setHours(hours, minutes, 0, 0);

        if (reminderDate < new Date()) {
          reminderDate.setDate(reminderDate.getDate() + 1);
        }
      }

      const task = {
        id: Date.now(),
        text: newTask,
        status: "not started",
        createdAt: new Date().toISOString(),
        reminder: reminderDate ? reminderDate.toISOString() : null,
        notificationShown: false
      };

      const updatedTasks = [...tasks, task];
      setTasks(updatedTasks);
      localStorage.setItem("studentTasks", JSON.stringify(updatedTasks));
      setNewTask("");
      setReminderTime("");
      checkReminders(updatedTasks);
    }
  };

  const updateTaskStatus = (id, status) => {
    const updatedTasks = tasks.map(task =>
      task.id === id
        ? {
            ...task,
            status,
            notificationShown: status === "completed" ? true : task.notificationShown
          }
        : task
    );
    setTasks(updatedTasks);
    localStorage.setItem("studentTasks", JSON.stringify(updatedTasks));
    
    if (status === "completed" && audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
      setShowNotification(false);
    }
  };

  const setReminder = (id, days) => {
    const reminderDate = new Date();
    reminderDate.setDate(reminderDate.getDate() + days);
    reminderDate.setHours(9, 0, 0, 0); // Default to 9 AM

    const updatedTasks = tasks.map(task =>
      task.id === id
        ? { ...task, reminder: reminderDate.toISOString(), notificationShown: false }
        : task
    );
    setTasks(updatedTasks);
    localStorage.setItem("studentTasks", JSON.stringify(updatedTasks));
    checkReminders(updatedTasks);
  };

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(task => task.id !== id);
    setTasks(updatedTasks);
    localStorage.setItem("studentTasks", JSON.stringify(updatedTasks));
  };

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      {/* Notification */}
      {showNotification && (
        <div style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          backgroundColor: notificationMessage.includes("PAST DUE") ? "#f44336" : "#ff9800",
          color: "#fff",
          padding: "15px",
          borderRadius: "8px",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
          animation: "fadeIn 0.3s"
        }}>
          ⏰ <span style={{ marginLeft: "10px", fontWeight: "bold" }}>{notificationMessage}</span>
          <button 
            onClick={() => {
              setShowNotification(false);
              if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
              }
            }} 
            style={{
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: "20px",
              marginLeft: "15px",
              cursor: "pointer"
            }}
          >
            ×
          </button>
        </div>
      )}

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      <h2 style={{ color: "#333", marginBottom: "20px" }}>📚 Student Dashboard</h2>

      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "15px", 
        marginBottom: "30px"
      }}>
        <button 
          onClick={() => navigate("/upload")}
          style={buttonStyle}
        >
          📄 Upload Question Paper
        </button>
        <button 
          onClick={() => navigate("/view")}
          style={buttonStyle}
        >
          🧾 View Uploaded Papers
        </button>
       
        <button 
          onClick={() => navigate("/answer")}
          style={buttonStyle}
        >
          💡 Answer Generation
        </button>
        <button 
          onClick={() => navigate("/extract_all_questions")}
          style={buttonStyle}
        >
          📜 Extract All Questions
        </button>
         <button 
          onClick={() => navigate("/summary")}
          style={buttonStyle}
        >
          🧠 Summarize Paper
        </button>
        <button 
          onClick={() => setShowTaskManager(!showTaskManager)}
          style={{ ...buttonStyle, backgroundColor: "#4CAF50", color: "white" }}
        >
          🗂️ {showTaskManager ? "Hide Task Manager" : "Show Task Manager"}
        </button>
      </div>

      {/* Task Manager */}
      {showTaskManager && (
        <div style={{
          marginTop: "30px",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          backgroundColor: "#f9f9f9",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
        }}>
          <h3 style={{ marginBottom: "20px", color: "#333" }}>📝 Task Manager</h3>

          <div style={{ 
            display: "flex", 
            flexWrap: "wrap",
            gap: "10px", 
            marginBottom: "20px",
            alignItems: "center"
          }}>
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Task description"
              style={{ 
                flex: 1, 
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "4px",
                minWidth: "200px"
              }}
              onKeyPress={(e) => e.key === "Enter" && addTask()}
            />
            <input
              type="time"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              style={{ 
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "4px"
              }}
            />
            <button 
              onClick={addTask} 
              style={{ 
                padding: "10px 20px",
                backgroundColor: "#2196F3",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Add Task
            </button>
          </div>

          <ul style={{ listStyle: "none", padding: 0 }}>
            {tasks.length === 0 ? (
              <p style={{ color: "#666", textAlign: "center" }}>No tasks yet. Add your first task!</p>
            ) : (
              tasks.sort((a, b) => {
                if (a.reminder && b.reminder) return new Date(a.reminder) - new Date(b.reminder);
                if (a.reminder) return -1;
                if (b.reminder) return 1;
                return 0;
              }).map(task => (
                <li key={task.id} style={{
                  backgroundColor: "#fff",
                  marginBottom: "15px",
                  padding: "20px",
                  borderLeft: `5px solid ${
                    task.status === "completed" ? "#4CAF50" :
                    task.status === "doing" ? "#FFC107" : "#F44336"
                  }`,
                  borderRadius: "4px",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
                }}>
                  <div style={{ marginBottom: "15px" }}>
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "5px"
                    }}>
                      <strong style={{
                        fontSize: "1.1em",
                        textDecoration: task.status === "completed" ? "line-through" : "none",
                        color: task.status === "completed" ? "#888" : "#333"
                      }}>
                        {task.text}
                      </strong>
                      <span style={{
                        fontSize: "0.8em",
                        color: "#666"
                      }}>
                        Created: {new Date(task.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    
                    {task.reminder && (
                      <div style={{ 
                        fontSize: "0.9em",
                        color: new Date(task.reminder) < new Date() ? "#f44336" : "#2196F3",
                        display: "flex",
                        alignItems: "center",
                        gap: "5px"
                      }}>
                        ⏰ {new Date(task.reminder).toLocaleString()}
                        {new Date(task.reminder) < new Date() && task.status !== "completed" && (
                          <span style={{ 
                            backgroundColor: "#f44336",
                            color: "white",
                            padding: "2px 5px",
                            borderRadius: "3px",
                            fontSize: "0.8em"
                          }}>
                            OVERDUE
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div style={{ 
                    display: "flex", 
                    flexWrap: "wrap",
                    gap: "10px",
                    alignItems: "center"
                  }}>
                    <select
                      value={task.status}
                      onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                      style={{ 
                        padding: "8px",
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                        minWidth: "120px"
                      }}
                    >
                      <option value="not started">Not Started</option>
                      <option value="doing">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>

                    <select
                      onChange={(e) => setReminder(task.id, parseInt(e.target.value))}
                      defaultValue=""
                      style={{ 
                        padding: "8px",
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                        minWidth: "140px"
                      }}
                    >
                      <option value="" disabled>Set Reminder</option>
                      <option value="0">Today at 9 AM</option>
                      <option value="1">Tomorrow at 9 AM</option>
                      <option value="3">In 3 Days</option>
                      <option value="7">Next Week</option>
                      <option value="30">In 1 Month</option>
                    </select>

                    <button 
                      onClick={() => deleteTask(task.id)} 
                      style={{
                        padding: "8px 15px",
                        backgroundColor: "#f44336",
                        color: "#fff",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer"
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      )}

      {/* Chatbot */}
      <div style={{ marginTop: "40px" }}>
        <Chatbot />
      </div>
    </div>
  );
};

const buttonStyle = {
  padding: "12px",
  backgroundColor: "#f0f0f0",
  border: "1px solid #ddd",
  borderRadius: "6px",
  cursor: "pointer",
  textAlign: "left",
  transition: "all 0.2s",
  ':hover': {
    backgroundColor: "#e0e0e0",
    transform: "translateY(-2px)"
  }
};

export default Dashboard;