import { Container, Row, Col } from 'reactstrap'
import Kurue from '../img/fordrawing/Kurue.png'
import RaAWR from '../img/fordrawing/RaAWR.png'
import Meee from '../img/fordrawing/meee.png'
import Tanggatext from '../img/fordrawing/tanggatext.png'
import Tanterey from '../img/fordrawing/tanterey.png'
import Wlei from '../img/fordrawing/wlei.png'
import Yayyyy from '../img/fordrawing/yayyyy.png'
import kurukuru from '../img/fordrawing/kurukuru.webp'
import meagain from '../img/fordrawing/meagain.webp'
import sans from '../img/fordrawing/sans.webp'
import Noo from '../img/fordrawing/Noo.webp'


export default function Gallery() {
  const artworks = [
    { id: 1, img: Kurue, alt: 'Kurue' },
    { id: 2, img: RaAWR, alt: 'RaAWR' },
    { id: 3, img: Meee, alt: 'Meee' },
    { id: 4, img: Tanggatext, alt: 'Tanggatext' },
    { id: 5, img: Tanterey, alt: 'Tanterey' },
    { id: 6, img: Wlei, alt: 'Wlei' },
    { id: 7, img: Yayyyy, alt: 'Yayyyy' },
    { id: 8, img: kurukuru, alt: 'kurukuru' },
    { id: 9, img: meagain, alt: 'meagain' },
    { id: 10, img: sans, alt: 'sans' },
    { id: 11, img: Noo, alt: 'Noo' },
  ]

  return (
    <section id="gallery" className="py-5">
      <Container>
        <h2 className="h1 mb-5 text-center fw-bold">My Artworks</h2>
        <Row className="g-4">
          {artworks.map((artwork) => (
            <Col key={artwork.id} md={6} lg={4} className="d-flex justify-content-center">
              <div className="artwork-item">
                <img
                  src={artwork.img}
                  alt={artwork.alt}
                  className="img-fluid"
                  style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}
                />
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}
