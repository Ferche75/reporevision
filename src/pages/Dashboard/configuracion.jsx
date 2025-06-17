import React from 'react';
import DatosCuenta from '../../components/Configuracion/DatosCuenta';
import ConfiguracionFacturacion from '../../components/Configuracion/ConfiguracionFacturacion';
import PreferenciasNegocio from '../../components/Configuracion/PreferenciasNegocio';
import CambioDeContraseña from '../../components/Configuracion/CambioDeContraseña';
import CrearTienda from '../../components/Configuracion/CrearTienda';
import './configuracion.css';

const Configuracion = () => {
  return (
    <div className="config-container">
      <DatosCuenta />
      <ConfiguracionFacturacion />
      <PreferenciasNegocio />
      <CambioDeContraseña />
      <CrearTienda />
    </div>
  );
};

export default Configuracion;
