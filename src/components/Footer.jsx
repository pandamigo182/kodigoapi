const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Kodigo API</h3>
            <p>Plataforma de bootcamps tecnológicos para impulsar tu carrera.</p>
          </div>

          <div className="footer-section">
            <h4>Enlaces</h4>
            <ul>
              <li><a href="https://kodigo.org" target="_blank" rel="noopener noreferrer">Sitio Web</a></li>
              <li><a href="https://kodigo.org/contact" target="_blank" rel="noopener noreferrer">Contacto</a></li>
              <li><a href="https://kodigo.org/about" target="_blank" rel="noopener noreferrer">Sobre Nosotros</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Bootcamps</h4>
            <ul>
              <li>Java Developer</li>
              <li>Full Stack Jr.</li>
              <li>Data Analyst Jr.</li>
              <li>AI For Business</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Kodigo API. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
