import React, { useEffect, useState } from 'react';
import './CardHomePrincipal.css';
import persona from '../../../assets/images/Personahome1.png';

const CardHomePrincipal = () => {
  const [nombreTienda, setNombreTienda] = useState('Tienda');

  useEffect(() => {
    const tienda = JSON.parse(localStorage.getItem('storeData'));
    const nombre = tienda?.storeName || tienda?.StoreName || '';
    
    if (typeof nombre === 'string' && nombre.length > 0) {
      const capitalizado = nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();
      setNombreTienda(capitalizado);
    }
  }, []);

  return (
    <div className="card-home-principal">
      <div className="text-home">
        <h1>¡Hola {nombreTienda}!<br />Bienvenido de nuevo</h1>
        <p>Tu programa está activo y generando fidelización</p>
      </div>
      <img src={persona} alt="Bienvenida" className="imagen-home-principal" />
    </div>
  );
};

export default CardHomePrincipal;
