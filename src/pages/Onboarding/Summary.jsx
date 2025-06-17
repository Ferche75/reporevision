import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import storage from '../../utils/storage';
import './Summary.css';
import fondo from '../../assets/images/back2.webp';
import persona from '../../assets/images/person6.png';

export default function Summary() {
  const navigate = useNavigate();
  const session = storage.getSession();

  const [redirigido, setRedirigido] = useState(false);

  const handleIrDashboard = () => {
    localStorage.setItem('onboardingCompletado', 'true');
    setRedirigido(true);
    navigate('/home');
  };

  const fullName = session.storeOwnerData?.FullName || session.storeOwnerData?.fullName || '';
  const email = session.storeOwnerData?.Email || '';
  const store = session.store || {};
  const phone = session.storeOwnerData?.PhoneNumber || '';
  const storeName = store.storeName || store.StoreName || '';
  const storeUrl = store.url || store.Url || '';
  const programName = store.programName || store.ProgramName || '';
  const cashback = store.cashbackRate || store.CashbackRate || '';

  return (
    <div className="summary-container" style={{ backgroundImage: `url(${fondo})` }}>
      <div className="summary-content">
        <img src={persona} alt="Persona" className="summary-image" />

        <div className="summary-box">
          <h2>Ya tenemos todo!!<br />Estamos listos para empezar<br />a fidelizar clientes</h2>

          <div className="summary-section">
            <strong>Datos Personales</strong>
            <p>Nombre y Apellido: {fullName}</p>
            <p>Email: {email}</p>
            <p>Teléfono: {phone}</p>
            <p>Empresa: {storeName}</p>
          </div>

          <div className="summary-section">
            <strong>Web</strong>
            <p>URL: https://{storeUrl}</p>
          </div>

          <div className="summary-section">
            <strong>Programa</strong>
            <p>Nombre del Programa: {programName}</p>
            <p>% de Cashback: {cashback}%</p>
          </div>

          <button className="summary-button" onClick={handleIrDashboard}>
            Ir al dashboard
          </button>

          {redirigido && <p className="summary-redirigiendo">Redirigiendo...</p>}
        </div>
      </div>
    </div>
  );
}
