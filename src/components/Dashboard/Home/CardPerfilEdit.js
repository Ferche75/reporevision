import React from 'react';
import './CardPerfilEdit.css';
import lista from '../../../assets/images/listahome.png';

const CardPerfilEdit = () => {
  return (
    <div className="card-perfil-edit">
      <img src={lista} alt="Checklist" className="perfil-img" />
      <div className="perfil-contenido">
        <h3>¡Estás a un paso de completar tu perfil!</h3>
        <p className="estado-perfil">Completo 72%</p>
        <div className="barra-progreso">
          <div className="barra-relleno" style={{ width: '72%' }}></div>
        </div>
      </div>
      <button className="btn-perfil">Completar ahora</button>
    </div>
  );
};

export default CardPerfilEdit;
