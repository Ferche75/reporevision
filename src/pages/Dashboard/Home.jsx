import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import CardHomePrincipal   from '../../components/Dashboard/Home/CardHomePrincipal';
import CardHomeEstadisticas from '../../components/Dashboard/Home/CardHomeEstadisticas';
import CardPerfilEdit      from '../../components/Dashboard/Home/CardPerfilEdit';
import CardVip             from '../../components/Dashboard/Home/CardVip';

const Home = () => {
  const navigate = useNavigate();
  const [cargando, setCargando]   = useState(true);

  useEffect(() => {
    const token    = localStorage.getItem('authToken');
    const ownerId  = localStorage.getItem('storeOwnerId');

    // ⇢ sin token ⇒ volver al login
    if (!token) {
      navigate('/login');
      return;
    }

    // ⇢ si ya tenemos storeData en cache, no pedimos nada
    const cachedStore = localStorage.getItem('storeData');
    if (cachedStore) {
      setCargando(false);
      return;
    }

    // ⇢ traer la tienda principal del owner
    const fetchStore = async () => {
      try {
        const res = await fetch(
          `https://beneficiate-ecommerce-backend-production.up.railway.app/store-owners/${ownerId}/stores?pageNumber=1&pageSize=1`,
          { headers: { Authorization: token } }
        );

        if (res.ok) {
          const data   = await res.json();
          const tienda = Array.isArray(data?.Items) ? data.Items[0] : null;
          if (tienda) {
            localStorage.setItem('storeData', JSON.stringify(tienda));
          }
        }
      } catch (err) {
        console.error('No se pudo cargar la tienda:', err);
      } finally {
        setCargando(false);
      }
    };

    fetchStore();
  }, [navigate]);

  if (cargando) return null;             // ó <div>Cargando…</div>

  return (
    <div className="home-container">
      <CardHomePrincipal />
      <CardHomeEstadisticas />
      <CardPerfilEdit />
      <CardVip />
    </div>
  );
};

export default Home;
