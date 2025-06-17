import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import storage from '../../utils/storage';
import './Signup.css';
import fondo from '../../assets/images/back2.webp';

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    FullName: '',
    Email: '',
    Password: '',
    PhoneNumber: '',
  });

  const handleSubmit = async () => {
    try {
      console.groupCollapsed('Signup → Enviando usuario a backend');
      console.log('Payload:', form);

      const res = await fetch('/pending-store-owner-verifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      console.log('Respuesta:', data);
      storage.set('signup', { ...form, ...data });

      console.groupEnd();
      navigate('/pantalla1/verify');
    } catch (err) {
      console.error('Error al crear usuario:', err);
    }
  };

  return (
    <div className="signup-container" style={{ backgroundImage: `url(${fondo})` }}>
      <div className="signup-content">
        <div className="signup-text">
          <h1>Necesitamos algunos<br />datos sobre tu<br /> negocio</h1>
          <p>Por favor completa la información<br />a continuación</p>
        </div>
        <div className="signup-form">
          <label>Nombre y Apellido</label>
          <input
            placeholder=""
            onChange={e => setForm({ ...form, FullName: e.target.value })}
          />
          <label>Email</label>
          <input
            placeholder=""
            onChange={e => setForm({ ...form, Email: e.target.value })}
          />
          <label>Contraseña</label>
          <input
            type="password"
            placeholder=""
            onChange={e => setForm({ ...form, Password: e.target.value })}
          />
          <label>Teléfono</label>
          <input
            placeholder=""
            onChange={e => setForm({ ...form, PhoneNumber: e.target.value })}
          />

          <div className="signup-buttons">
            <button className="btn-secondary">◀ Regresar</button>
            <button className="btn-primary" onClick={handleSubmit}>Siguiente ▶</button>
          </div>
        </div>
      </div>
    </div>
  );
}
