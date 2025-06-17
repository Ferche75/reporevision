import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import storage from '../../utils/storage';
import './Verify.css';
import fondo from '../../assets/images/back2.webp';

export default function Verify() {
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const inputRefs = useRef([]);
  const signup = storage.get('signup') || {};
  const { Email } = signup;

  const getMaskedEmail = (email) => {
    if (!email || typeof email !== 'string') return '';
    const [user, domain] = email.split('@');
    if (user.length <= 3) return `...@${domain}`;
    const masked = '.....' + user.slice(-3);
    return `${masked}@${domain}`;
  };

  const handleVerify = async () => {
    try {
      console.groupCollapsed('Verify → Enviando código');
      console.log('Email:', Email, 'Código:', code);

      const res = await fetch('/store-owners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ Email, VerificationCode: code }),
      });

      const data = await res.json();
      console.log('Respuesta:', data);
      storage.set('owner', data);

      console.groupEnd();
      navigate('/pantalla1/store');
    } catch (err) {
      console.error('Error en verificación:', err);
    }
  };

  return (
    <div className="verify-container" style={{ backgroundImage: `url(${fondo})` }}>
      <div className="verify-content">
        <div className="verify-text">
          <h1>Introduce el código<br />que recibiste en el mail<br />para continuar.</h1>
        </div>
        <div className="verify-form">
          <p>Te enviamos un email al correo<br /><strong>{getMaskedEmail(Email)}</strong></p>

          <div className="code-input-wrapper">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <input
                key={i}
                maxLength={1}
                className="digit-input"
                ref={(el) => (inputRefs.current[i] = el)}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^[0-9a-zA-Z]?$/.test(value)) {
                    const newCode =
                      code.substring(0, i) + value + code.substring(i + 1);
                    setCode(newCode);

                    if (value && i < 5) {
                      inputRefs.current[i + 1]?.focus();
                    }
                  }
                }}
                value={code[i] || ''}
              />
            ))}
          </div>

          <button onClick={handleVerify}>Verificar</button>
        </div>
      </div>
    </div>
  );
}
