import React from 'react';
import './ExplicacionCiclo.css';

import userIcon from '../../assets/images/user1.png';
import compraUnica from '../../assets/images/compraunica.png';
import repite from '../../assets/images/repite.png';
import frecuente from '../../assets/images/frecuente.png';
import inactivo from '../../assets/images/inactivo.png';
import reconquistado from '../../assets/images/reconquistado.png';

const items = [
  {
    titulo: 'Prospectos',
    texto: 'Son personas que interactuaron con tu negocio: se suscribieron a tu newsletter o dejaron un carrito abandonado. ¡A motivar la conversión!',
    icono: userIcon
  },
  {
    titulo: 'Primera compra',
    texto: 'Estas personas compraron una sola vez dentro del período de recompra definido como ideal para el negocio. El gran objetivo será lograr que vuelvan a elegirte.',
    icono: compraUnica
  },
  {
    titulo: 'Segunda compra',
    texto: 'Realizaron dos compras en tu marca, todavía son clientes activos. La famosa segunda compra tiene un gran significado, están interesados en tus productos.',
    icono: repite
  },
  {
    titulo: 'Frecuentes',
    texto: 'Compraron tres veces o más en tu negocio, se encuentran en el lapso de tiempo seleccionado por la marca para que un cliente vuelva a comprar. ¡Trabaja en la retención!',
    icono: frecuente
  },
  {
    titulo: 'Inactivos',
    texto: 'Estos clientes no volvieron a elegir tu empresa dentro del período ideal de recompra. Analiza su comportamiento y desarrolla estrategias de reactivación.',
    icono: inactivo
  },
  {
    titulo: 'Recuperados',
    texto: 'Son clientes que volvieron a elegirte luego de estar un tiempo inactivos. Este grupo de personas debe ser cuidado para que no vuelvan a dejar de comprar.',
    icono: reconquistado
  }
];

const ExplicacionCiclo = () => {
  return (
    <div className="explicacion-grid">
      {items.map((item, i) => (
        <div className="card-explicacion" key={i}>
          <img src={item.icono} alt={item.titulo} />
          <h4>{item.titulo}</h4>
          <p>{item.texto}</p>
        </div>
      ))}
    </div>
  );
};

export default ExplicacionCiclo;
