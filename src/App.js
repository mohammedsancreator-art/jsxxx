import './App.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Name from './Name';

function App() {
  return (
    <div className="App">
      <Card className="card">
        <div className="image-container">
          <Card.Img src="phone.jpg" />
        </div>

        <Card.Body>
          <Card.Title>
            iPhone 17 Pro <Name />
          </Card.Title>

          <Card.Text>
            Premium design, powerful performance, and the best camera experience.
          </Card.Text>

          <Button variant="dark" className="btn">
            Buy Now
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
}

export default App;
