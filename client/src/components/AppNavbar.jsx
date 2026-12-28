import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AppNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isLanding = pathname === '/';
  const isAuthPage = pathname === '/login' || pathname === '/register';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const inGroup = (paths) =>
    paths.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  // Account menu: Dashboard lives here, so it is not repeated in My Prep
  const accountMenu = (
    <NavDropdown title={`Hi, ${user?.name}`} align="end" active={pathname === '/dashboard'}>
      <NavDropdown.Item as={NavLink} to="/dashboard">Dashboard</NavDropdown.Item>
      <NavDropdown.Divider />
      <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
    </NavDropdown>
  );

  // Landing page links (shown to visitors, and to logged-in users on the home page)
  const landingLinks = (
    <Nav className="me-auto">
      <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
      <Nav.Link as={Link} to="/#features">Features</Nav.Link>
      <Nav.Link as={Link} to="/#how">How it works</Nav.Link>
    </Nav>
  );

  return (
    <Navbar expand="lg" sticky="top" variant="dark" style={{ background: 'var(--navy)' }}>
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          UPSC <span style={{ color: 'var(--saffron)' }}>Prep Hub</span>
        </Navbar.Brand>

        {/* 1. Login / Register pages: clean navbar */}
        {!user && isAuthPage ? (
          <div className="ms-auto">
            {pathname === '/login' ? (
              <Link to="/register" className="btn btn-saffron">Get Started</Link>
            ) : (
              <Link to="/login" className="btn btn-outline-light">Login</Link>
            )}
          </div>
        ) : (
          <>
            <Navbar.Toggle aria-controls="main-nav" />
            <Navbar.Collapse id="main-nav">
              {!user ? (
                /* 2. Visitor */
                <>
                  {landingLinks}
                  <Nav className="align-items-lg-center">
                    <Nav.Link as={NavLink} to="/login">Login</Nav.Link>
                    <Link to="/register" className="btn btn-saffron ms-lg-2 mt-2 mt-lg-0">Get Started</Link>
                  </Nav>
                </>
              ) : isLanding ? (
                /* 3. Logged in, on the home page: no app menus */
                <>
                  {landingLinks}
                  <Nav className="align-items-lg-center">{accountMenu}</Nav>
                </>
              ) : (
                /* 4. Logged in, inside the app: full menus */
                <>
                  <Nav className="me-auto">
                    <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
                    <NavDropdown title="My Prep"
                      active={inGroup(['/study-timer', '/planner', '/bookmarks'])}>
                      <NavDropdown.Item as={NavLink} to="/study-timer">Study Timer</NavDropdown.Item>
                      <NavDropdown.Item as={NavLink} to="/planner">Planner</NavDropdown.Item>
                      <NavDropdown.Item as={NavLink} to="/bookmarks">Bookmarks</NavDropdown.Item>
                    </NavDropdown>
                    <NavDropdown title="Study" active={inGroup(['/study', '/notes', '/resources'])}>
                      <NavDropdown.Item as={NavLink} to="/study">Study Materials</NavDropdown.Item>
                      <NavDropdown.Item as={NavLink} to="/notes">All Notes</NavDropdown.Item>
                      <NavDropdown.Item as={NavLink} to="/resources">Resources</NavDropdown.Item>
                    </NavDropdown>
                    <NavDropdown title="Practice"
                      active={inGroup(['/tests', '/my-results', '/results'])}>
                      <NavDropdown.Header>Test Series</NavDropdown.Header>
                      <NavDropdown.Item as={NavLink} to="/tests/all">All Subject Tests</NavDropdown.Item>
                      <NavDropdown.Item as={NavLink} to="/tests/subjects">Each Subject Tests</NavDropdown.Item>
                      <NavDropdown.Divider />
                      <NavDropdown.Item as={NavLink} to="/my-results">My Results</NavDropdown.Item>
                    </NavDropdown>
                    <NavDropdown title="Guidance"
                      active={inGroup(['/guidance', '/eligibility', '/syllabus'])}>
                      <NavDropdown.Item as={NavLink} to="/guidance">How to Start and FAQs</NavDropdown.Item>
                      <NavDropdown.Item as={NavLink} to="/eligibility">Eligibility Calculator</NavDropdown.Item>
                      <NavDropdown.Item as={NavLink} to="/syllabus">Exam Pattern</NavDropdown.Item>
                    </NavDropdown>
                    {user.role === 'admin' && (
                      <NavDropdown title="Admin" active={inGroup(['/admin'])}>
                        <NavDropdown.Item as={NavLink} to="/admin" end>Notes and Subjects</NavDropdown.Item>
                        <NavDropdown.Item as={NavLink} to="/admin/resources">Resources</NavDropdown.Item>
                        <NavDropdown.Item as={NavLink} to="/admin/quizzes">Tests</NavDropdown.Item>
                      </NavDropdown>
                    )}
                  </Nav>
                  <Nav className="align-items-lg-center">{accountMenu}</Nav>
                </>
              )}
            </Navbar.Collapse>
          </>
        )}
      </Container>
    </Navbar>
  );
}