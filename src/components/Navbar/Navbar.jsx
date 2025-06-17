import React, { useState, useEffect } from 'react';
import './Navbar.css';
import {
  InformationCircleIcon,
  QuestionMarkCircleIcon,
  BellIcon,
  ShoppingBagIcon,
} from '@heroicons/react/24/solid';

const Navbar = () => {
  const [activo, setActivo] = useState(true);
  const [tiendas, setTiendas] = useState([]);
  const [tiendaSeleccionada, setTiendaSeleccionada] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const ownerId = localStorage.getItem('storeOwnerId');

    if (!token || !ownerId) {
      console.warn('Token o ownerId faltante. No se puede traer tiendas.');
      return;
    }

    const fetchTiendas = async (authHeader) => {
      const res = await fetch(
        `https://beneficiate-ecommerce-backend-production.up.railway.app/store-owners/${ownerId}/stores?pageNumber=1&pageSize=100`,
        {
          headers: {
            Authorization: authHeader,
            'Content-Type': 'application/json',
          }
        }
      );
      return res;
    };

    const cargarTiendas = async () => {
      try {
        let res = await fetchTiendas(token);
        if (res.status === 401) {
          console.warn('Token plano rechazado. Reintentando con Bearer...');
          res = await fetchTiendas(`Bearer ${token}`);
        }

        const data = await res.json();

        if (Array.isArray(data.stores) && data.stores.length > 0) {
          setTiendas(data.stores);

          const guardada = JSON.parse(localStorage.getItem('storeData') || '{}');
          const nombreGuardado = guardada?.storeName;

          if (nombreGuardado) {
            setTiendaSeleccionada(nombreGuardado);
          } else {
            const primera = data.stores[0];
            setTiendaSeleccionada(primera.storeName);
            localStorage.setItem('storeData', JSON.stringify(primera));
          }
        } else {
          setTiendaSeleccionada('Sin tiendas');
        }
      } catch (err) {
        console.error('Error al traer tiendas:', err);
        setTiendaSeleccionada('Error al cargar');
      }
    };

    cargarTiendas();
  }, []);

  const handleChange = (value) => {
    setTiendaSeleccionada(value);
    const tienda = tiendas.find(t => t.storeName === value);
    if (tienda) {
      localStorage.setItem('storeData', JSON.stringify(tienda));
      console.log('Tienda actualizada:', tienda.storeName);
    }
  };

  return (
    <div className="navbar-container">
      <div className="navbar-content">
        <div className="navbar-left">
          <span className="navbar-text">Test Data</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={activo}
              onChange={() => setActivo(!activo)}
            />
            <span className="slider round"></span>
          </label>
        </div>

        <div className="navbar-right">
          <InformationCircleIcon className="navbar-icon" />
          <QuestionMarkCircleIcon className="navbar-icon" />
          <BellIcon className="navbar-icon" />
          <div className="navbar-store">
            <ShoppingBagIcon className="navbar-icon" />
            <span className="nombre-tienda">{tiendas.find(t => t.storeName === tiendaSeleccionada)?.url || '...'}</span>

            {tiendas.length > 1 && (
              <select
                className="tienda-selector"
                value={tiendaSeleccionada}
                onChange={(e) => handleChange(e.target.value)}
              >
                {tiendas.map((t, i) => (
                  <option key={i} value={t.storeName}>
                    {t.storeName}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
