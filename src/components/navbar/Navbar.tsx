/// <reference types="vite-plugin-svgr/client" />

import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import BootstrapNavbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";
import Pages from "../../pages.ts";
import { useState, useEffect } from "react";
import "./FancyNavbar.css";
import Logo from "../../assets/navbar_logo.svg?react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const pages = Pages.map((item, pageIndex) => {
    if ("folder" in item && item.folder) {
      const [dropdownHovered, setDropdownHovered] = useState(false); // eslint-disable-line react-hooks/rules-of-hooks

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
        return null;
      });

      return (
        <NavDropdown
          key={`page-${pageIndex}`}
          title={
            <span className="flex items-center gap-1">
              {item.name}
              <span className="ml-1 text-[0.6rem]">▼</span>
            </span>
          }
          id={`page-${pageIndex}`}
          show={dropdownHovered}
          onMouseEnter={() => setDropdownHovered(true)}
          onMouseLeave={() => setDropdownHovered(false)}
          className={`dropdown-animated ${scrolled ? "scrolled" : ""}`}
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
    return null;
  });

  return (
    <>
      <svg style={{ display: "none" }}>
        <filter id="glass-distortion">
          <feTurbulence
            type="turbulence"
            baseFrequency="0.001"
            numOctaves="10"
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" />
        </filter>
      </svg>

      <BootstrapNavbar
        expand="md"
        fixed="top"
        className={`navbar-container ${scrolled ? "scrolled" : ""}`}
      >
        <div className="glass-filter"></div>
        <div className="glass-specular"></div>
        <div className="glass-content">
          <Container>
            <div className="d-flex w-100 justify-content-between align-items-center">
              <BootstrapNavbar.Brand
                as={Link}
                to="/"
                className={`brand-glow logo-container ${scrolled ? "scrolled" : ""}`}
              >
                <Logo style={{ height: "50px", width: "250px" }} />
              </BootstrapNavbar.Brand>

              <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
            </div>
            <BootstrapNavbar.Collapse id="basic-navbar-nav">
              <Nav
                className={`ms-auto fade-in-nav ${scrolled ? "scrolled" : ""}`}
              >
                {pages}
              </Nav>
            </BootstrapNavbar.Collapse>
          </Container>
        </div>
      </BootstrapNavbar>
    </>
  );
}
