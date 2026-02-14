import {
  Container,
  Navbar,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  Badge
} from 'reactstrap'
export default function NavBar() {
  return (
    <Navbar color="dark" dark expand="md" sticky="top" className="navbar-custom">
      <Container>
        <NavbarBrand href="#" className="fw-bold fs-5">
          My Portfolio
        </NavbarBrand>

        <div className="d-flex align-items-center ms-auto">
          <Nav navbar>
            <NavItem>
              <NavLink href="#home" className="nav-link-custom">Home</NavLink>
            </NavItem>
            <NavItem>
              <NavLink href="#about" className="nav-link-custom">About</NavLink>
            </NavItem>
            <NavItem>
              <NavLink href="#projects" className="nav-link-custom">Projects</NavLink>
            </NavItem>
            <NavItem>
              <NavLink href="#skills" className="nav-link-custom">Skills</NavLink>
            </NavItem>
            <NavItem>
              <NavLink href="#contact" className="nav-link-custom">Contact</NavLink>
            </NavItem>
          </Nav>

          <div className="navbar-profile d-flex align-items-center ms-4">
            <span className="navbar-name me-2">Nurul Musthofa</span>
            <Badge color="warning" pill className="navbar-badge">still alive!</Badge>
          </div>
        </div>
      </Container>
    </Navbar>
  )
}
