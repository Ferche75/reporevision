import React, { useState } from 'react';
import preguntaIcono from '../../assets/images/pregunta.png';
import './EnvioTicket.css';

const EnvioTicket = ({ onEnviar }) => {
  const [form, setForm] = useState({
    tipo: '',
    titulo: '',
    mensaje: '',
  });
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (!form.titulo || !form.tipo || !form.mensaje) {
      alert('Completá todos los campos');
      return;
    }

    setEnviando(true);

    try {
      await onEnviar(form); // si es async también del lado padre
      setForm({ tipo: '', titulo: '', mensaje: '' });
    } catch (err) {
      alert('Hubo un error al enviar el ticket');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="envio-card">
      <div className="envio-header">
        <img src={preguntaIcono} alt="icono pregunta" className="envio-icono" />
        <div>
          <h2 className="envio-titulo">¿Necesitás ayuda?</h2>
          <p className="envio-descripcion">
            Completá este formulario y nuestro equipo te responderá a la brevedad.
          </p>
        </div>
      </div>

      <label className="envio-label">Asunto del problema</label>
      <input
        type="text"
        name="titulo"
        placeholder="Ej: No puedo acceder a mi cuenta"
        className="envio-input"
        value={form.titulo}
        onChange={handleChange}
      />

      <label className="envio-label">Categoría del problema</label>
      <select
        name="tipo"
        value={form.tipo}
        onChange={handleChange}
        className="envio-select"
      >
        <option value="">Seleccioná una opción</option>
        <option value="Acceso">Acceso</option>
        <option value="Ventas">Ventas</option>
        <option value="Soporte">Soporte</option>
        <option value="Modal">Modal</option>
        <option value="Dashboard">Dashboard</option>
      </select>

      <label className="envio-label">Descripción detallada</label>
      <textarea
        name="mensaje"
        value={form.mensaje}
        onChange={handleChange}
        placeholder="Contanos qué pasó, con la mayor cantidad de detalles posibles..."
        className="envio-textarea"
      />

      <button
        onClick={handleSubmit}
        className="envio-boton"
        disabled={enviando}
      >
        {enviando ? 'Enviando...' : 'Enviar Ticket'}
      </button>
    </div>
  );
};

export default EnvioTicket;
