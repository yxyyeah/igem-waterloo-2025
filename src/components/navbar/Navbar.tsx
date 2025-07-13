import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import BootstrapNavbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";
import Pages from "../../pages.ts";
import { useEffect, useState } from "react";
import "./FancyNavbar.css";

export function Navbar() {
  const pages = Pages.map((item, pageIndex) => {
    if ("folder" in item && item.folder) {
      const folderItems = item.folder.map((subpage, subpageIndex) => {
        if (subpage.path) {
          return (
            <NavDropdown.Item
              key={`subpage-${pageIndex}-${subpageIndex}`}
              as={Link}
              to={subpage.path}
              onClick={() => setDropdownHovered(false)}
            >
              {subpage.name}
            </NavDropdown.Item>
          );
        }
      });

      const [dropdownHovered, setDropdownHovered] = useState(false);

      return (
        <NavDropdown
          key={`page-${pageIndex}`}
          title={item.name}
          id={`page-${pageIndex}`}
          show={dropdownHovered} // Show the dropdown when hovered
          onMouseEnter={() => setDropdownHovered(true)}  // Show on hover
          onMouseLeave={() => setDropdownHovered(false)} // Hide on mouse leave
          className="dropdown-animated"
        >
          {folderItems}
        </NavDropdown>
      );
    } else if ("path" in item && item.path) {
      return (
        <Nav.Link key={`page-${pageIndex}`} as={Link} to={item.path}>
          {item.name}
        </Nav.Link>
      );
    }
  });

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    // <BootstrapNavbar expand="lg" className="bg-body-tertiary" fixed="top">
    //   <Container>
    //     <BootstrapNavbar.Brand>
    //       {import.meta.env.VITE_TEAM_NAME}
    //     </BootstrapNavbar.Brand>
    //     <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
    //     <BootstrapNavbar.Collapse id="basic-navbar-nav">
    //       <Nav className="left-aligned">{pages}</Nav>
    //     </BootstrapNavbar.Collapse>
    //   </Container>
    // </BootstrapNavbar>
    <BootstrapNavbar
      expand="lg"
      fixed="top"
      className={`fancy-navbar ${scrolled ? "navbar-scrolled" : ""}`}
    >
      <Container>
        <BootstrapNavbar.Brand className="brand-glow">
          {import.meta.env.VITE_TEAM_NAME}
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto fade-in-nav">{pages}</Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}
