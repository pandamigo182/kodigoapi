import { useState } from 'react';
import { enrollBootcamp } from '../services/bootcampService';
import { useAuth } from '../hooks/useAuth';

const BootcampCard = ({ bootcamp, showEnroll = false }) => {
  const { isAuthenticated } = useAuth();
  const [enrolling, setEnrolling] = useState(false);
  const [enrolled, setEnrolled] = useState(false);
  const [error, setError] = useState(null);

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      alert('Debes iniciar sesión para inscribirte');
      return;
    }

    setEnrolling(true);
    setError(null);
    try {
      await enrollBootcamp(bootcamp.id);
      setEnrolled(true);
    } catch (err) {
      setError('Error al inscribirse');
    } finally {
      setEnrolling(false);
    }
  };

  return (
    <div className="bootcamp-card">
      <div className="bootcamp-header">
        <h3>{bootcamp.title}</h3>
        <p>{bootcamp.description}</p>
      </div>

      <div className="bootcamp-details">
        <div className="detail-item">
          <span className="icon">📅</span>
          <span>Inicio: {bootcamp.startDate}</span>
        </div>
        <div className="detail-item">
          <span className="icon">⏱️</span>
          <span>Duración: {bootcamp.duration}</span>
        </div>
        <div className="detail-item">
          <span className="icon">💻</span>
          <span>Modalidad: {bootcamp.modality}</span>
        </div>
      </div>

      {showEnroll && (
        <div className="bootcamp-actions">
          {enrolled ? (
            <button className="enrolled-button" disabled>
              Inscrito
            </button>
          ) : (
            <button
              onClick={handleEnroll}
              disabled={enrolling}
              className="enroll-button"
            >
              {enrolling ? 'Inscribiendo...' : 'Inscribirse'}
            </button>
          )}
          {error && <p className="error">{error}</p>}
        </div>
      )}
    </div>
  );
};

export default BootcampCard;
