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
  <Nav.Link as={Link} to="/">Home</Nav.Link>
  <Nav.Link as={Link} to="/study">Study Materials</Nav.Link>
  <Nav.Link as={Link} to="/notes">Notes</Nav.Link>
  {user && <Nav.Link as={Link} to="/bookmarks">Bookmarks</Nav.Link>}
  {user && <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>}
  {user?.role === 'admin' && <Nav.Link as={Link} to="/admin">Admin</Nav.Link>}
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