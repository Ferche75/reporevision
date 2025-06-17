import React from 'react';
import CardNiveles from '../../components/Dashboard/Puntos/CardNiveles';
import CardComoSumar from '../../components/Dashboard/Puntos/CardComoSumar';
import CardReferido from '../../components/Dashboard/Puntos/CardReferido';
import './SistemaDePuntos.css'; // si usás uno general para layout de esta vista

export default function SistemaPuntos() {
  return (
    <div className="sistema-puntos-container">
      <h2 className="titulo-seccion">Sistema de puntos</h2>

      {/* Primer fila: Niveles + Cómo sumar */}
      <div className="fila-superior">
        <CardNiveles />
        <CardComoSumar />
      </div>

      {/* Segunda fila: Programa de referidos */}
      <div className="fila-inferior">
        <CardReferido />
      </div>
    </div>
  );
}
