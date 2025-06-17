import React, { useState, useEffect } from 'react';
import tuerca from '../../assets/images/tuerca.png';
import './DatosCuenta.css';

const DatosCuenta = () => {
  const [form, setForm] = useState({
    storeName: '',
    fullName: '',
    email: '',
  });

  useEffect(() => {
    // TODO: reemplazar con datos reales desde storage o backend
    const mockData = {
      storeName: 'Quiero Natural',
      fullName: 'Alain kalichman',
      email: 'alainkalichman3@gmail.com',
    };
    setForm(mockData);
  }, []);

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleGuardar = () => {
    console.log('Datos actualizados:', form);
    alert('Datos guardados (simulado)');
  };

  return (
    <div className="datos-cuenta-card">
      <img src={tuerca} alt="Tuerca" className="icono-tuerca" />
      <h3>Datos de la cuenta</h3>

      <label>Nombre de la tienda</label>
      <input
        value={form.storeName}
        onChange={e => handleChange('storeName', e.target.value)}
      />

      <div className="datos-cuenta-row">
        <div>
          <label>Nombre del Responsable</label>
          <input
            value={form.fullName}
            onChange={e => handleChange('fullName', e.target.value)}
          />
        </div>
        <div>
          <label>Correo electrónico</label>
          <input value={form.email} disabled />
        </div>
      </div>

      <button className="boton-verde" onClick={handleGuardar}>
        Editar datos
      </button>
    </div>
  );
};

export default DatosCuenta;
