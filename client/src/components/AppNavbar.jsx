import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AppNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Navbar expand="lg" sticky="top" variant="dark" style={{ background: 'var(--navy)' }}>
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          UPSC <span style={{ color: 'var(--saffron)' }}>Prep Hub</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            <NavDropdown title="Guidance">
              <NavDropdown.Item as={Link} to="/guidance">How to Start and FAQs</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/eligibility">Eligibility Calculator</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/syllabus">Exam Pattern</NavDropdown.Item>
            </NavDropdown>
            <NavDropdown title="Study">
              <NavDropdown.Item as={Link} to="/study">Study Materials</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/notes">All Notes</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/resources">Resources</NavDropdown.Item>
            </NavDropdown>
            <NavDropdown title="Practice">
              <NavDropdown.Item as={Link} to="/tests">Test Series</NavDropdown.Item>
              {user && <NavDropdown.Item as={Link} to="/my-results">My Results</NavDropdown.Item>}
            </NavDropdown>
            {user && (
              <NavDropdown title="My Prep">
                <NavDropdown.Item as={Link} to="/dashboard">Dashboard</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/study-timer">Study Timer</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/planner">Planner</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/bookmarks">Bookmarks</NavDropdown.Item>
              </NavDropdown>
            )}
            {user?.role === 'admin' && (
              <NavDropdown title="Admin">
                <NavDropdown.Item as={Link} to="/admin">Notes and Subjects</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/admin/resources">Resources</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/admin/quizzes">Tests</NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>
          <Nav className="align-items-lg-center">
            {user ? (
              <NavDropdown title={`Hi, ${user.name}`} align="end">
                <NavDropdown.Item as={Link} to="/dashboard">Dashboard</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
              </NavDropdown>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Link to="/register" className="btn btn-saffron ms-lg-2">Register</Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}