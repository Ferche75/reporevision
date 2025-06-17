import React, { useEffect, useState } from 'react';
import './CardHomeEstadisticas.css';

const CardHomeEstadisticas = () => {
  const [estadisticas, setEstadisticas] = useState([
    { titulo: 'Total puntos entregados', valor: '0', variacion: '+0%', descripcion: '', positivo: true },
    { titulo: 'Total puntos canjeados', valor: '0', variacion: '+0%', descripcion: '', positivo: true },
    { titulo: 'Dinero generado por canjes', valor: '$4.500', variacion: '+8%', descripcion: 'Comparado al mes anterior', positivo: true },
    { titulo: 'ROI estimado fidelización', valor: '115%', variacion: '+10%', descripcion: 'Comparado al mes anterior', positivo: true },
    { titulo: 'Clientes activos', valor: '0', variacion: '+0%', descripcion: '', positivo: true },
    { titulo: 'Referidos generados', valor: '0', variacion: '+0%', descripcion: '', positivo: true }
  ]);

  useEffect(() => {
    const fetchStats = async () => {
      const storeId = localStorage.getItem('storeId');
      const token = localStorage.getItem('token');

      if (!storeId || !token) return;

      const headers = { Authorization: `Bearer ${token}` };

      try {
        const [
          puntosEntregadosRes,
          puntosCanjeadosRes,
          activosRes,
          referidosRes
        ] = await Promise.all([
          fetch(`/analytics/points/${storeId}/point-home-summary`, { headers }),
          fetch(`/analytics/points/${storeId}/point-summary`, { headers }),
          fetch(`/analytics/clients/${storeId}/active-clients`, { headers }),
          fetch(`/analytics/clients/${storeId}/referrals`, { headers })
        ]);

        const puntosEntregados = await puntosEntregadosRes.json();
        const puntosCanjeados = await puntosCanjeadosRes.json();
        const activos = await activosRes.json();
        const referidos = await referidosRes.json();

        const resultado = [
          {
            titulo: 'Total puntos entregados',
            valor: puntosEntregados.pointsDelivered.toLocaleString(),
            variacion: `${puntosEntregados.variationPercentage > 0 ? '+' : ''}${puntosEntregados.variationPercentage}%`,
            descripcion: 'Comparado al mes anterior',
            positivo: puntosEntregados.variationPercentage >= 0
          },
          {
            titulo: 'Total puntos canjeados',
            valor: puntosCanjeados.redeemedPoints.toLocaleString(),
            variacion: '', // No hay variación en la doc
            descripcion: '',
            positivo: true
          },
          {
            titulo: 'Clientes activos',
            valor: activos.activeClients.toLocaleString(),
            variacion: `${activos.variationPercentage > 0 ? '+' : ''}${activos.variationPercentage}%`,
            descripcion: 'Comparado al mes anterior',
            positivo: activos.variationPercentage >= 0
          },
          {
            titulo: 'Referidos generados',
            valor: referidos.referrals.toLocaleString(),
            variacion: `${referidos.variationPercentage > 0 ? '+' : ''}${referidos.variationPercentage}%`,
            descripcion: 'Comparado al mes anterior',
            positivo: referidos.variationPercentage >= 0
          }
        ];

        setEstadisticas(prev =>
          prev.map(item => {
            const actualizado = resultado.find(r => r.titulo === item.titulo);
            return actualizado ? actualizado : item;
          })
        );
      } catch (err) {
        console.error('Error al cargar estadísticas del home:', err);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="card-home-estadisticas">
      {estadisticas.map((item, index) => (
        <div key={index} className="card-estadistica">
          <p className="titulo-estadistica">{item.titulo}</p>
          <div className="valor-contenedor">
            <span className="valor-estadistica">{item.valor}</span>
            <span className={item.positivo ? 'positivo' : 'negativo'}>
              {item.variacion}
            </span>
          </div>
          <p className="descripcion-estadistica">{item.descripcion}</p>
        </div>
      ))}
    </div>
  );
};

export default CardHomeEstadisticas;
