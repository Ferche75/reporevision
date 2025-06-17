import React, { useState } from 'react';
import storage from '../../utils/storage';
import './CrearTienda.css';

const CrearTienda = () => {
  const [form, setForm] = useState({
    StoreName: '',
    Url: '',
    ProgramName: '',
    CashbackRate: 0,
  });

  const signup = storage.get('signup') || {};
  const owner = storage.get('owner') || {};
  const ownerId = owner.Id || owner.id;

  const handleStoreCreate = async () => {
    try {
      console.groupCollapsed('CrearTienda → Creando tienda');

      const payload = {
        ...form,
        Email: signup.Email,
        Password: signup.Password,
      };

      console.log('Payload:', payload);

      const res = await fetch(`/store-owners/${ownerId}/stores`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const data = await res.json();
        console.log('Tienda creada:', data);
        alert('Tienda creada con éxito');
      } else {
        console.error('Error al crear tienda');
      }
      console.groupEnd();
    } catch (err) {
      console.error('Error:', err);
    }
  };

  return (
    <div className="card-crear-tienda">
      <h3>Crear nueva tienda</h3>
      <input
        placeholder="Nombre de la tienda"
        value={form.StoreName}
        onChange={e => setForm({ ...form, StoreName: e.target.value })}
      />
      <input
        placeholder="URL personalizada"
        value={form.Url}
        onChange={e => setForm({ ...form, Url: e.target.value })}
      />
      <input
        placeholder="Nombre del programa"
        value={form.ProgramName}
        onChange={e => setForm({ ...form, ProgramName: e.target.value })}
      />
      <input
        type="number"
        placeholder="Porcentaje de cashback"
        value={form.CashbackRate}
        onChange={e => setForm({ ...form, CashbackRate: parseInt(e.target.value) })}
      />
      <button onClick={handleStoreCreate}>Crear tienda</button>
    </div>
  );
};

export default CrearTienda;
