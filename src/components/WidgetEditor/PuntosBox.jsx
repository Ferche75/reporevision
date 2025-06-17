import './PuntosBox.css';
import coin from '../../assets/images/coin.svg';

const PuntosBox = () => {
  return (
    <div className="puntos-box">
      <div className="puntos-left">
        <img src={coin} alt="Puntos" className="puntos-icon" />
        <div className="puntos-info">
          <div className="puntos-row">
            <p className="puntos-cantidad">150</p>
            <span className="puntos-validez">válidos hasta el 24/07/25</span>
          </div>
          <p className="puntos-subtitulo">Nivel 1 • Ver beneficios</p>
        </div>
      </div>
    </div>
  );
};

export default PuntosBox;
