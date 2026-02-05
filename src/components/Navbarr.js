import React from 'react'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function Navbarr() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary nav">
      <Container fluid >
        <Navbar.Brand href="#">FlexyNet</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse  className='navbarr'>
          <Nav
            className='navbarr'
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="#action1">All Film</Nav.Link>
            <Nav.Link href="#action2">Contact</Nav.Link>
            <NavDropdown title="Most viewed" >
              <NavDropdown.Item href="#action3">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action4">
                Comedy
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action5">
                Horor
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#" disabled>
              Browse Movies
            </Nav.Link>
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="name movie"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Navbarr