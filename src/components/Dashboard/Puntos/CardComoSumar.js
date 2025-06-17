import React, { useState } from 'react';
import './CardComoSumar.css';
import diamante from '../../../assets/images/diamante.png';
import ModalAgregarAccion from './ModalAgregarAccion';
import ModalEditarAccion from './ModalEditarAccion';

const CardComoSumar = () => {
  const [acciones, setAcciones] = useState([
    { nombre: 'Realizar una compra', puntos: 1, link: '' },
    { nombre: 'Registrarse en el sitio', puntos: 1, link: '' },
    { nombre: 'Compartir en redes sociales', puntos: 1, link: '' }
  ]);

  const [modalAbierto, setModalAbierto] = useState(false);
  const [modalEditar, setModalEditar] = useState({ abierto: false, index: null });

  const guardarNuevaAccion = (nuevaAccion) => {
    setAcciones([...acciones, nuevaAccion]);
  };

  const handleEditar = (index) => {
    setModalEditar({ abierto: true, index });
  };

  const guardarEdicion = (accionActualizada) => {
    const actualizadas = [...acciones];
    actualizadas[modalEditar.index] = accionActualizada;
    setAcciones(actualizadas);
    setModalEditar({ abierto: false, index: null });
  };

  return (
    <div className="card-sumar-puntos">
      <img src={diamante} alt="Icono diamante" className="icono-diamante" />
      <h3>Cómo sumar puntos</h3>
      <p className="texto-descripcion">
        Se suman puntos cada vez que un cliente realiza las siguientes acciones:
      </p>
      <ul className="lista-acciones">
        {acciones.map((accion, index) => (
          <li key={index}>
            {accion.nombre}
            <span className="icono-editar" onClick={() => handleEditar(index)}>✏️</span>
          </li>
        ))}
      </ul>

      <button className="btn-agregar" onClick={() => setModalAbierto(true)}>
        Agregar acciones
      </button>

      {modalAbierto && (
        <ModalAgregarAccion
          onClose={() => setModalAbierto(false)}
          onGuardar={guardarNuevaAccion}
        />
      )}
      {modalEditar.abierto && (
        <ModalEditarAccion
          onClose={() => setModalEditar({ abierto: false, index: null })}
          onGuardar={guardarEdicion}
          valorInicial={acciones[modalEditar.index]}
        />
      )}
    </div>
  );
};

export default CardComoSumar;
