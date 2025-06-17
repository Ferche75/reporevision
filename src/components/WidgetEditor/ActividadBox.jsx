import { FaChevronRight } from 'react-icons/fa';

const ActividadBox = () => {
  return (
    <div className="actividad-box">
      <div className="actividad-placeholder">
        <div className="actividad-icono">
          <FaChevronRight size={16} />
        </div>
        <div className="actividad-contenido">
          <p className="actividad-titulo">Aún no tenés actividad</p>
          <p className="actividad-desc">
            Cuando comiences a sumar puntos, canjear o referir, ¡todo se verá reflejado acá!
          </p>
        </div>
      </div>
    </div>
  );
};

export default ActividadBox;
