import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import Home from './Home';
import SistemaDePuntos from './SistemaDePuntos';
import ClientesHistorial from './ClientesHistorial';
import CicloDeVida from './CicloDeVida';
import AnaliticaVentas from './AnaliticaVentas';
import AnaliticaClientes from './AnaliticaClientes';
import AnaliticaPuntos from './AnaliticaPuntos';
import SoporteUsuario from './SoporteUsuario';
import Planes from './Planes'
import Sugerencias from './Sugerencias';
import Configuracion from './configuracion';
import WidgetEditor from './WidgetEditor';





const DashboardRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<Navigate to="home" />} />
        <Route path="home" element={<Home />} />
        <Route path="sistema-de-puntos" element={<SistemaDePuntos />} />

        <Route path="clientes/clientes-historial" element={<ClientesHistorial />} />
        <Route path="clientes/ciclo-de-vida" element={<CicloDeVida />} />
        
        <Route path="analitica/ventas" element={<AnaliticaVentas />} />
        <Route path="analitica/clientes" element={<AnaliticaClientes />} />
        <Route path="analitica/puntos" element={<AnaliticaPuntos />} />
        <Route path="soporte" element={<SoporteUsuario />} />
        <Route path="planes" element={<Planes />} />
        <Route path="sugerencias" element={<Sugerencias />} />
        <Route path="/configuracion" element={<Configuracion />} />
        <Route path="/widget" element={<WidgetEditor />} />


        <Route path="*" element={<Navigate to="home" />} />
      </Route>
    </Routes>
  );
};

export default DashboardRouter;
