import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import storage from '../../utils/storage';
import './Store.css';
import fondo from '../../assets/images/back2.webp';
import persona from '../../assets/images/person5.png';

export default function Store() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    StoreName: '',
    Url: '',
    ProgramName: '',
    CashbackRate: 0,
  });

  const signup = storage.get('signup') || {};

  const handleStoreCreate = async () => {
    try {
      console.groupCollapsed('Store → Creando tienda');

      const owner = storage.get('owner') || {};
      const ownerId = owner.Id || owner.id;

      if (!ownerId) {
        console.error('❌ No se encontró ownerId en el storage');
        return;
      }

      const payload = {
        ...form,
        Email: signup.Email,
        Password: signup.Password,
      };

      console.log('Payload:', payload);

      const res = await fetch(`/store-owners/${ownerId}/stores`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const store = await res.json();
      console.log('Respuesta creación tienda:', store);
      storage.set('store', store);
      localStorage.setItem('storeData', JSON.stringify(store));

      // Login automático
      const loginRes = await fetch('/sessions/store', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          Email: signup.Email,
          Password: signup.Password
        }),
      });

      const loginData = await loginRes.json();
      console.log('Login automático:', loginData);

      if (!loginData?.token) {
        console.error('⚠️ Login automático falló:', loginData);
        return;
      }

      const { token, ownerId: returnedOwnerId, storeId } = loginData;

      localStorage.setItem('authToken', token);
      localStorage.setItem('storeOwnerId', returnedOwnerId);
      localStorage.setItem('storeId', storeId);
      storage.set('session', loginData);
      storage.set('storeOwnerData', {
        Email: signup.Email,
        Password: signup.Password
      });

      // Obtener tiendas disponibles
      const storesRes = await fetch(`/store-owners/${returnedOwnerId}/stores?pageNumber=1&pageSize=10`, {
        headers: { Authorization: token }
      });

      const storesData = await storesRes.json();
      console.log('Tiendas disponibles:', storesData);

      const storeFetched = Array.isArray(storesData.stores) ? storesData.stores[0] : null;
      if (storeFetched) {
        storage.set('store', storeFetched);
        storage.set('allStores', storesData.stores);
        localStorage.setItem('storeData', JSON.stringify(storeFetched));
      } else {
        console.warn('⚠️ No se encontró ninguna tienda en GET.');
      }

      console.groupEnd();
      navigate('/pantalla1/summary');
    } catch (err) {
      console.error('❌ Error al crear tienda o loguear:', err);
    }
  };

  return (
    <div className="store-container" style={{ backgroundImage: `url(${fondo})` }}>
      <div className="store-content">
        <img src={persona} alt="Persona" className="store-image" />
        <div className="store-form">
          <h2>Necesitamos crear tu tienda<br />y estos son datos importantes</h2>

          <label>Nombre tienda</label>
          <input
            placeholder="Ej: Ferretería López"
            onChange={e => setForm({ ...form, StoreName: e.target.value })}
          />

          <label>URL</label>
          <input
            placeholder="Ej: ferreteria-lopez"
            onChange={e => setForm({ ...form, Url: e.target.value })}
          />

          <label>Programa</label>
          <input
            placeholder="Ej: Club de Puntos"
            onChange={e => setForm({ ...form, ProgramName: e.target.value })}
          />

          <label>Cashback</label>
          <input
            placeholder="Ej: 5"
            type="number"
            onChange={e => setForm({ ...form, CashbackRate: parseInt(e.target.value) })}
          />

          <button onClick={handleStoreCreate}>Crear tienda</button>
        </div>
      </div>
    </div>
  );
}
