import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getBootcamps } from '../services/bootcampService';
import BootcampCard from '../components/BootcampCard';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const [bootcamps, setBootcamps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBootcamps = async () => {
      try {
        const data = await getBootcamps();
        setBootcamps(data);
      } catch (err) {
        setError('Error al cargar bootcamps');
        // Datos estáticos como fallback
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
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchBootcamps();
  }, []);

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="user-info">
          <span>Bienvenido, {user?.name || 'Usuario'}</span>
          <button onClick={logout} className="logout-button">Cerrar Sesión</button>
        </div>
      </header>

      <main className="dashboard-content">
        <h2>Mis Bootcamps Disponibles</h2>
        {loading && <p>Cargando...</p>}
        {error && <p className="error">{error}</p>}
        <div className="bootcamps-grid">
          {bootcamps.map((bootcamp) => (
            <BootcampCard key={bootcamp.id} bootcamp={bootcamp} showEnroll={true} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
