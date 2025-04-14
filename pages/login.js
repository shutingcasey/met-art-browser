import { useState } from 'react';
import { useRouter } from 'next/router';
import { useAtom } from 'jotai';
import { favouritesAtom, searchHistoryAtom } from '../store';  
import { Button, Form, Card, Alert } from 'react-bootstrap';
import { authenticateUser } from '../lib/authenticate';

export default function Login() {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);  
  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
  const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);
  const router = useRouter();


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await authenticateUser(userName, password);
      const { token } = response.data;  


      localStorage.setItem('token', token);


      await updateAtoms();
      

      router.push('/favourites');
    } catch (err) {

      setError('Invalid credentials');
    }
  };


  async function updateAtoms() {
  
    setFavouritesList(await getFavourites());
    setSearchHistory(await getHistory());
  }

  return (
    <Card>
      <Card.Body>
        <h2>Login</h2>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="formBasicUserName">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter username"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group controlId="formBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Button variant="primary" type="submit">
            Login
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
