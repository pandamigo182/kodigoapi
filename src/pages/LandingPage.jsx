import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBootcamps } from '../services/bootcampService';
import BootcampCard from '../components/BootcampCard';

const LandingPage = () => {
  const [bootcamps, setBootcamps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBootcamps = async () => {
      try {
        const data = await getBootcamps();
        setBootcamps(data);
      } catch (err) {
        setError('Error al cargar bootcamps. Mostrando datos estáticos.');
        // Datos estáticos basados en la información de Kodigo
        setBootcamps([
          {
            id: 1,
            title: 'Java Developer',
            description: 'Aprende desarrollo con Java',
            startDate: 'Agosto 11',
            duration: '18 semanas',
            modality: 'Virtual',
          },
          {
            id: 2,
            title: 'Full Stack Jr.',
            description: 'Desarrollo full stack completo',
            startDate: 'Septiembre 22',
            duration: '26 semanas',
            modality: 'Virtual',
          },
          {
            id: 3,
            title: 'Data Analyst Jr.',
            description: 'Análisis de datos con herramientas modernas',
            startDate: 'Noviembre 18',
            duration: '18 semanas',
            modality: 'Virtual',
          },
          {
            id: 4,
            title: 'AI For Business',
            description: 'Inteligencia Artificial aplicada a negocios',
            startDate: 'Todos los meses',
            duration: '6 semanas',
            modality: 'Virtual',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchBootcamps();
  }, []);

  return (
    <div className="landing-page">
      {/* Sección Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>¡El futuro te llama!</h1>
          <p>Reserva tu cupo en nuestros bootcamps y comienza tu carrera tecnológica hoy mismo</p>
          <Link to="/register" className="cta-button">Regístrate Ahora</Link>
        </div>
      </section>

      {/* Sección de Bootcamps */}
      <section className="bootcamps-section">
        <h2>Elige tu Bootcamp</h2>
        {loading && <p>Cargando bootcamps...</p>}
        {error && <p className="error">{error}</p>}
        <div className="bootcamps-grid">
          {bootcamps.map((bootcamp) => (
            <BootcampCard key={bootcamp.id} bootcamp={bootcamp} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
