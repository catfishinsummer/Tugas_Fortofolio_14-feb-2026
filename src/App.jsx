import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import {
  Container,
  Row,
  Col,
  Button,
  Card,
  CardBody,
  CardTitle,
  CardText,
  Badge,
  ListGroup,
  ListGroupItem,
  Form,
  FormGroup,
  Label,
  Input,
  FormFeedback
} from 'reactstrap'
import NavBar from './components/NavBar'
import Gallery from './components/Gallery'
import meePng from './img/meee.png'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <>
      <NavBar />

      <section id="home" className="hero-section text-white text-center d-flex align-items-center" style={{ backgroundImage: `url(${meePng})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <Container>
          <Row>
            <Col md={12}>
              <h1 className="display-4 fw-bold mb-3" style={{ textShadow: '3px 3px 10px rgba(0, 0, 0, 0.8), 0 0 20px rgba(255, 255, 255, 0.3)', color: '#ffffff' }}>Welcome to My Portfolio</h1>
              <p className="lead mb-4" style={{ textShadow: '2px 2px 8px rgba(0, 0, 0, 0.7)', color: '#f0f0f0', fontSize: '1.3rem' }}>
                I'm a passionate web developer creating beautiful and functional digital experiences.
              </p>
              <Button color="success" size="lg" className="me-2 hero-btn" style={{ fontWeight: '600', boxShadow: '0 4px 15px rgba(40, 167, 69, 0.4)' }}>
                View My Work
              </Button>
              <Button color="info" size="lg" className="hero-btn" style={{ fontWeight: '600', boxShadow: '0 4px 15px rgba(23, 162, 184, 0.4)' }}>
                Get In Touch
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      <section id="about" className="py-5 bg-light">
        <Container>
          <Row className="mb-5">
            <Col md={12}>
              <h2 className="h1 mb-4 text-center fw-bold">About Me</h2>
              <p className="fs-5 text-center">
                Hi! My name is Nurul Musthofa... Im currently a student in PeTIK Depok (Pesantren Teknologi, Informasi dan Komunikasi) I'm a full-stack web developer with a passion for creating responsive, 
                user-friendly web applications. With expertise in React, JavaScript, and modern 
                web technologies, I love to create anything, i mean like anything, from websites to games, and even ilustrations. I am always eager to learn new skills and take on exciting projects that challenge me to grow as a developer and artist.
              </p>
            </Col>
          </Row>
          <Row>
            <Col md={6} className="mb-4">
              <Card className="h-100 shadow-sm">
                <CardBody>
                  <CardTitle tag="h5">Web Development</CardTitle>
                  <CardText>
                    Crafting responsive and performant web applications using React, Vue, and modern JavaScript frameworks.
                  </CardText>
                </CardBody>
              </Card>
            </Col>
            <Col md={6} className="mb-4">
              <Card className="h-100 shadow-sm">
                <CardBody>
                  <CardTitle tag="h5">UI/UX Design</CardTitle>
                  <CardText>
                    Designing beautiful and intuitive user interfaces that provide great user experiences and accessibility.
                  </CardText>
                </CardBody>
              </Card>
            </Col>
            <Col md={6} className="mb-6">
              <Card className="h-100 shadow-sm">
                <CardBody>
                  <CardTitle tag="h5">Ilustrator</CardTitle>
                  <CardText>
                    Im still a biginer in ilustrating, cause I was started to draw at 2024, but I really love to draw, and I will keep improving my drawing skills
                  </CardText>
                </CardBody>
              </Card>
            </Col>
            <Col md={6} className="mb-6">
              <Card className="h-100 shadow-sm">
                <CardBody>
                  <CardTitle tag="h5">Game Development</CardTitle>
                  <CardText>
                    I was currently trying to be a game developer, but I still have a long way to go. I am currently learning Lua(Love2d) and GML to create my own games.
                  </CardText>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section id="projects" className="py-5">
        <Container>
          <h2 className="h1 mb-5 text-center fw-bold">Featured Projects</h2>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm project-card">
                <CardBody>
                  <CardTitle tag="h5">Tugas backend kelompok</CardTitle>
                  <CardText>
                    It was an assignment for my backend class, where we created a simple REST API for a task management application using Node.js and Express with Dandi, Alwan and Me.
                  </CardText>
                  <div className="mb-3">
                    <Badge color="success">Node.js</Badge>
                  </div>
                  <Button
                    color="primary"
                    outline
                    size="sm"
                    tag="a"
                    href="https://github.com/catfishinsummer/Tugas_nodeJS"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Project
                  </Button>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section id="skills" className="py-5 bg-light">
        <Container>
          <h2 className="h1 mb-5 text-center fw-bold">Skills & Technologies</h2>
          <Row>
            <Col md={6} className="mb-4">
              <h5 className="mb-3">Frontend</h5>
              <ListGroup>
                <ListGroupItem>HTML & CSS</ListGroupItem>
                <ListGroupItem>JavaScript (ES6+)</ListGroupItem>
                <ListGroupItem>React & JSX</ListGroupItem>
                <ListGroupItem>Responsive Design</ListGroupItem>
                <ListGroupItem>Bootstrap & Reactstrap</ListGroupItem>
              </ListGroup>
            </Col>
            <Col md={6} className="mb-4">
              <h5 className="mb-3">Backend & Tools</h5>
              <ListGroup>
                <ListGroupItem>Node.js & Express</ListGroupItem>
                <ListGroupItem>MongoDB & SQL</ListGroupItem>
                <ListGroupItem>Git & GitHub</ListGroupItem>
                <ListGroupItem>REST APIs</ListGroupItem>
                <ListGroupItem>Vite & Webpack</ListGroupItem>
              </ListGroup>
            </Col>
            <Col md={6} className="mb-4">
              <h5 className="mb-3">Ilustration</h5>
              <ListGroup>
                <ListGroupItem>Adobe Illustrator</ListGroupItem>
                <ListGroupItem>Adobe Photoshop</ListGroupItem>
                <ListGroupItem>Ibis Paint</ListGroupItem>
                <ListGroupItem>Krita</ListGroupItem>
                <ListGroupItem>Canva</ListGroupItem>
              </ListGroup>
            </Col>
            <Col md={6} className="mb-4">
              <h5 className="mb-3">Game Development</h5>
              <ListGroup>
                <ListGroupItem>Lua</ListGroupItem>
                <ListGroupItem>Love2D</ListGroupItem>
                <ListGroupItem>GML (Game Maker Language)</ListGroupItem>
                <ListGroupItem>Roblox Studio</ListGroupItem>
                <ListGroupItem>Unity</ListGroupItem>
              </ListGroup>
            </Col>
          </Row>
        </Container>
      </section>

      <Gallery />

      <footer className="bg-dark text-white text-center py-4 mt-5">
        <Container>
          <p className="mb-0">&copy; 2026 catfishinwinter. All rights reserved.</p>
          <p className="mb-0">
            <a href="https://www.instagram.com/catfishinautumn/" className="text-white-50 text-decoration-none me-3">Instagram</a>
            <a href="https://www.youtube.com/@catfishinwinter" className="text-white-50 text-decoration-none me-3">Youtube</a>
            <a href="https://github.com/catfishinsummer" className="text-white-50 text-decoration-none">GitHub</a>
          </p>
        </Container>
      </footer>
    </>
  )
}

export default App
