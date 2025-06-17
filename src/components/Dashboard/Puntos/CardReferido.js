import React, { useState } from 'react';
import './CardReferido.css';
import manos from '../../../assets/images/manos.png';

const CardReferido = () => {
  const [habilitado, setHabilitado] = useState(true);
  const [valores, setValores] = useState({
    invitado: '150',
    anfitrion: '200',
    minimo: '$2.500'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValores({ ...valores, [name]: value });
  };

  return (
    <div className={`card-referido ${!habilitado ? 'deshabilitado' : ''}`}>
      <img src={manos} alt="Icono manos" className="icono-manos" />
      <div className="header-referido">
        <span className="toggle-label">Habilitado</span>
        <label className="switch">
          <input
            type="checkbox"
            checked={habilitado}
            onChange={() => setHabilitado(!habilitado)}
          />
          <span className="slider"></span>
        </label>
      </div>

      <h3>Configuración de tu programa de referidos</h3>

      <div className="inputs-referido">
        <div>
          <label>¿Cuántos puntos gana el invitado?</label>
          <input
            type="text"
            name="invitado"
            value={valores.invitado}
            onChange={handleChange}
            disabled={!habilitado}
          />
          <small>Cuando hace su primera compra</small>
        </div>

        <div>
          <label>¿Cuántos puntos gana el anfitrión?</label>
          <input
            type="text"
            name="anfitrion"
            value={valores.anfitrion}
            onChange={handleChange}
            disabled={!habilitado}
          />
          <small>Por cada referido que compre</small>
        </div>

        <div>
          <label>Monto mínimo que debe gastar el invitado:</label>
          <input
            type="text"
            name="minimo"
            value={valores.minimo}
            onChange={handleChange}
            disabled={!habilitado}
          />
          <small>Para que se active el beneficio</small>
        </div>
      </div>

      <div className="boton-guardar">
        <button disabled={!habilitado}>Guardar configuración</button>
      </div>
    </div>
  );
};

export default CardReferido;
