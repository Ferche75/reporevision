import React, { useState } from 'react';
import './CambioDeContraseña.css';

const CambioDeContraseña = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [codigo, setCodigo] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmacion, setConfirmacion] = useState('');
  const [ownerId, setOwnerId] = useState('');

  const enviarCodigo = async () => {
    try {
      const res = await fetch('/store-owners/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ Email: email })
      });
      if (res.ok) {
        const data = await res.json();
        setOwnerId(data.StoreOwnerId || ''); // En caso que lo devuelva
        setStep(2);
        console.log('Código enviado al mail.');
      } else {
        console.error('Error enviando código');
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const resetear = async () => {
    if (newPass !== confirmacion) {
      return alert('Las contraseñas no coinciden');
    }
    try {
      const res = await fetch('/store-owners/reset-password', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          StoreOwnerId: ownerId,
          VerificationCode: codigo,
          NewPassword: newPass
        })
      });
      if (res.ok) {
        alert('Contraseña cambiada con éxito');
        setStep(1);
        setEmail('');
        setCodigo('');
        setNewPass('');
        setConfirmacion('');
      } else {
        console.error('Código inválido o error en el cambio');
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  return (
    <div className="card-contraseña">
      <h3>Cambiar contraseña</h3>

      {step === 1 && (
        <>
          <label>Email de tu cuenta</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
          <button onClick={enviarCodigo}>Enviar código</button>
        </>
      )}

      {step === 2 && (
        <>
          <label>Código recibido</label>
          <input type="text" value={codigo} onChange={e => setCodigo(e.target.value)} />

          <label>Nueva contraseña</label>
          <input type="password" value={newPass} onChange={e => setNewPass(e.target.value)} />

          <label>Confirmar contraseña</label>
          <input type="password" value={confirmacion} onChange={e => setConfirmacion(e.target.value)} />

          <button onClick={resetear}>Cambiar contraseña</button>
        </>
      )}
    </div>
  );
};

export default CambioDeContraseña;
