import React, { useState } from 'react';
import './ConfiguracionFacturacion.css';

const ConfiguracionFacturacion = () => {
  const [form, setForm] = useState({
    razonSocial: 'Quiero Natural SRL',
    direccion: 'Calle Falsa 123, Buenos Aires',
    nif: '20304050607',
    metodoPago: 'Tarjeta visa terminada en 874',
  });

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleGuardar = () => {
    console.log('Datos guardados:', form);
    alert('Datos de facturación guardados (a futuro se enviarán al backend)');
  };

  return (
    <div className="facturacion-card">
      <h3>Datos de facturación</h3>
      <div className="facturacion-grid">
        <input
          placeholder="Razón social"
          value={form.razonSocial}
          onChange={e => handleChange('razonSocial', e.target.value)}
        />
        <input
          placeholder="Dirección de facturación"
          value={form.direccion}
          onChange={e => handleChange('direccion', e.target.value)}
        />
        <input
          placeholder="NIF"
          value={form.nif}
          onChange={e => handleChange('nif', e.target.value)}
        />
        <input
          placeholder="Método de cobro"
          value={form.metodoPago}
          onChange={e => handleChange('metodoPago', e.target.value)}
        />
      </div>
      <button className="boton-verde" onClick={handleGuardar}>Guardar cambios</button>
    </div>
  );
};

export default ConfiguracionFacturacion;
