import './Botonera.css';
import { FaChevronRight } from 'react-icons/fa';

const Botonera = () => {
  return (
    <div className="botonera-wrapper">
      <div className="boton boton-violeta">
        <span>CANJEAR MIS PUNTOS</span>
        <FaChevronRight className="flecha-icon" />
      </div>

      <div className="boton boton-blanco">
        <span>CÓMO SUMAR PUNTOS</span>
        <FaChevronRight className="flecha-icon" />
      </div>
    </div>
  );
};

export default Botonera;
