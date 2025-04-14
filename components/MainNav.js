import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAtom } from 'jotai';
import { favouritesAtom, searchHistoryAtom } from '@/store';
import { Navbar, Nav, Form, Button, Container, NavDropdown } from 'react-bootstrap';
import { readToken, removeToken } from '../lib/authenticate';  

export default function MainNav() {
  const [searchField, setSearchField] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [token, setToken] = useState(null); 
  const router = useRouter();

  useEffect(() => {
    const token = readToken();  
    setToken(token);  
  }, []);

  const logout = () => {
    setIsExpanded(false);  
    removeToken(); 
    router.push('/login'); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsExpanded(false); 
    const queryString = `title=true&q=${searchField}`;

    router.push(`/artwork?${queryString}`);
  };

  return (
    <Navbar expanded={isExpanded} onToggle={() => setIsExpanded(!isExpanded)} className="fixed-top navbar-dark bg-primary" expand="lg">
      <Container>
        <Navbar.Brand>ShuTing Hsu</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Link href="/" passHref legacyBehavior>
              <Nav.Link onClick={() => setIsExpanded(false)} active={router.pathname === '/'}>Home</Nav.Link>
            </Link>
            <Link href="/search" passHref legacyBehavior>
              <Nav.Link onClick={() => setIsExpanded(false)} active={router.pathname === '/search'}>Advanced Search</Nav.Link>
            </Link>
          </Nav>
          &nbsp;
          {token ? (
            
            <>
              <Form className="d-flex" onSubmit={handleSubmit}>
                <Form.Control
                  type="search"
                  placeholder="Search"
                  className="me-2"
                  onChange={(e) => setSearchField(e.target.value)}
                />
                <Button type="submit" variant="outline-light">Search</Button>
              </Form>
              &nbsp;
              <Nav className="ms-auto">
                <NavDropdown title="User Name" id="basic-nav-dropdown">
                  <NavDropdown.Item onClick={() => setIsExpanded(false)} active={router.pathname === '/favourites'}>
                    Favourites
                  </NavDropdown.Item>
                  <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
                </NavDropdown>
              </Nav>
            </>
          ) : (
            
            <Nav className="ms-auto">
              <Link href="/login" passHref legacyBehavior>
                <Nav.Link onClick={() => setIsExpanded(false)} active={router.pathname === '/login'}>Login</Nav.Link>
              </Link>
              <Link href="/register" passHref legacyBehavior>
                <Nav.Link onClick={() => setIsExpanded(false)} active={router.pathname === '/register'}>Register</Nav.Link>
              </Link>
            </Nav>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
