import { Routes, Route } from 'react-router-dom';
import AppNavbar from './components/AppNavbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Subjects from './pages/Subjects';
import Notes from './pages/Notes';
import NoteDetail from './pages/NoteDetail';
import Bookmarks from './pages/Bookmarks';
import Admin from './pages/Admin';
import Resources from './pages/Resources';
import AdminResources from './pages/AdminResources';
import TestHub from './pages/TestHub';
import AllTests from './pages/AllTests';
import SubjectTests from './pages/SubjectTests';
import TakeQuiz from './pages/TakeQuiz';
import Result from './pages/Result';
import MyResults from './pages/MyResults';
import AdminQuizzes from './pages/AdminQuizzes';
import StudyTimer from './pages/StudyTimer';
import Planner from './pages/Planner';
import Guidance from './pages/Guidance';
import Eligibility from './pages/Eligibility';
import Syllabus from './pages/Syllabus';
import NotFound from './pages/NotFound';

const P = ({ children }) => <ProtectedRoute>{children}</ProtectedRoute>;

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <AppNavbar />
      <main className="flex-grow-1">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Inside the app: login required */}
          <Route path="/guidance" element={<P><Guidance /></P>} />
          <Route path="/eligibility" element={<P><Eligibility /></P>} />
          <Route path="/syllabus" element={<P><Syllabus /></P>} />
          <Route path="/dashboard" element={<P><Dashboard /></P>} />
          <Route path="/study" element={<P><Subjects /></P>} />
          <Route path="/notes" element={<P><Notes /></P>} />
          <Route path="/notes/:id" element={<P><NoteDetail /></P>} />
          <Route path="/resources" element={<P><Resources /></P>} />

          <Route path="/tests" element={<P><TestHub /></P>} />
          <Route path="/tests/all" element={<P><AllTests /></P>} />
          <Route path="/tests/subjects" element={<P><SubjectTests /></P>} />
          <Route path="/tests/:id" element={<P><TakeQuiz /></P>} />

          <Route path="/results/:id" element={<P><Result /></P>} />
          <Route path="/my-results" element={<P><MyResults /></P>} />
          <Route path="/bookmarks" element={<P><Bookmarks /></P>} />
          <Route path="/study-timer" element={<P><StudyTimer /></P>} />
          <Route path="/planner" element={<P><Planner /></P>} />

          {/* Admin */}
          <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
          <Route path="/admin/resources" element={<AdminRoute><AdminResources /></AdminRoute>} />
          <Route path="/admin/quizzes" element={<AdminRoute><AdminQuizzes /></AdminRoute>} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}