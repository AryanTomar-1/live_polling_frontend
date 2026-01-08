import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import StudentPage from './pages/StudentPage';
import TeacherPage from './pages/TeacherPage';
import QuestionHistoryPage from './pages/PollHistory';
import KickedOutPage from './pages/KickedOut';
import TeacherProtectedRoute from "./components/TeacherProtectedRoute";
import { NotificationProvider } from './context/NotificationContext';
import SocketMonitor from './components/SocketMonitor';

function App() {
  return (
    <NotificationProvider>
      <Router>
        <SocketMonitor />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/student" element={<StudentPage />} />
          <Route path="/teacher" element={<TeacherProtectedRoute><TeacherPage /></TeacherProtectedRoute>} />
          <Route path="/questionHistory" element={<QuestionHistoryPage/>}/>
          <Route path="/kicked" element={<KickedOutPage />} />

        </Routes>
      </Router>
    </NotificationProvider>
  );
}

export default App;
