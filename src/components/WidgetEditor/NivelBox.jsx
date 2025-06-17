import './NivelBox.css';
import bronce from '../../assets/images/bronce.png';
import { FaChevronRight } from 'react-icons/fa';

const NivelBox = () => {
  return (
    <div className="nivel-box">
      <div className="nivel-top">
        <div className="nivel-info">
          <img src={bronce} alt="Bronce" className="nivel-icon" />
          <span className="nivel-title">Nivel Bronce</span>
        </div>
        <FaChevronRight className="nivel-arrow" />
      </div>
      <hr className="nivel-divider" />
      <p className="nivel-descripcion">
        Consigue 600 puntos antes del 31 de diciembre de 2025 para alcanzar el Nivel Plata
      </p>
      <div className="nivel-barra">
        <div className="nivel-progreso" style={{ width: '25%' }}></div>
      </div>
    </div>
  );
};

export default NivelBox;
