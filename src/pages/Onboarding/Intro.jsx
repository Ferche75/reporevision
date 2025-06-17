import { useNavigate } from 'react-router-dom';
import './Intro.css';
import fondo from '../../assets/images/back1.webp';
import persona from '../../assets/images/person1.png';

export default function Intro() {
  const navigate = useNavigate();

  return (
    <div className="intro-container" style={{ backgroundImage: `url(${fondo})` }}>
      <div className="intro-content">
        <div className="intro-texto">
          <h1>Bienvenido a Clientif<br />tu programa <br />de fidelizacion</h1>
          <button onClick={() => navigate('signup')}>INICIAR</button>
        </div>
        <img src={persona} alt="Persona" className="intro-persona" />
      </div>
    </div>
  );
}
