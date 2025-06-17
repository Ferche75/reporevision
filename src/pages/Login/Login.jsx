import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import storage from '../../utils/storage';
import './Login.css';
import fondo from '../../assets/images/back2.webp';
import persona from '../../assets/images/person7.png';
import googleLogo from '../../assets/images/googlelog.png';
import { Eye, EyeOff } from 'lucide-react'; // si usás lucide

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Completa ambos campos para continuar.');
      return;
    }

    try {
      setError(null);
      console.groupCollapsed('Login → Enviando credenciales');
      console.log('Email:', email);

      const res = await fetch('/sessions/store', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ Email: email, Password: password }),
      });

      const data = await res.json();
      console.log('Respuesta login:', data);

      if (!data?.token) {
        if (data?.internalCode === 'StoreMissing') {
          setError('La cuenta existe pero no tiene tienda asociada.');
          navigate('/pantalla1/store');
        } else {
          setError('Credenciales inválidas.');
        }
        console.error('Login fallido:', data);
        return;
      }

      const { token, storeId, ownerId } = data;

      localStorage.setItem('authToken', token);
      localStorage.setItem('storeOwnerId', ownerId);
      localStorage.setItem('storeId', storeId);
      storage.set('session', data);
      storage.set('storeOwnerData', {
        Email: email,
        Password: password
      });

      const storesRes = await fetch(`/store-owners/${ownerId}/stores?pageNumber=1&pageSize=10`, {
        headers: { Authorization: token }
      });

      const storesData = await storesRes.json();
      console.log('Tiendas del owner:', storesData);

      const storeFetched = Array.isArray(storesData.stores) ? storesData.stores[0] : null;
      if (storeFetched) {
        storage.set('store', storeFetched);
        storage.set('allStores', storesData.stores);
        localStorage.setItem('storeData', JSON.stringify(storeFetched));
      } else {
        console.warn('⚠️ No se encontró ninguna tienda.');
      }

      console.groupEnd();
      navigate('/home');
    } catch (err) {
      console.error('Error en login:', err);
      setError('Error inesperado. Intentá de nuevo.');
    }
  };

  return (
    <div className="login-container" style={{ backgroundImage: `url(${fondo})` }}>
      <div className="login-content">
        <img src={persona} alt="Persona" className="login-persona" />

        <div className="login-box">
          <h2>Iniciar Sesión</h2>

          <label>Email</label>
          <input
            type="email"
            placeholder="ejemplo@correo.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <label>Contraseña</label>
<div className="password-wrapper">
  <input
    type={showPassword ? 'text' : 'password'}
    placeholder="••••••••"
    value={password}
    onChange={e => setPassword(e.target.value)}
  />
  <span
    className="toggle-password"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
  </span>
</div>


          <div className="forgot-text">¿Olvidé la contraseña? <span>Quiero Recuperarla</span></div>

          <button className="login-btn" onClick={handleLogin}>Continuar</button>

          <div className="google-login">
            <img src={googleLogo} alt="Google" />
            <span>Iniciar Sesión con Google</span>
          </div>

          {error && <p className="login-error">{error}</p>}
        </div>
      </div>
    </div>
  );
}
