import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { SearchAndBooking } from './pages/SearchAndBooking';
import { StudentSchedule } from './pages/StudentSchedule';
import { TeacherSchedule } from './pages/TeacherSchedule';
import { AdminPanel } from './pages/AdminPanel';
import { AuthModal } from './components/AuthModal';
import "./styles/globals.css";


export default function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header onLoginClick={() => setIsAuthModalOpen(true)} />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchAndBooking />} />
          <Route path="/student/schedule" element={<StudentSchedule />} />
          <Route path="/teacher/schedule" element={<TeacherSchedule />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
        
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
        />
      </div>
    </Router>
  );
}
