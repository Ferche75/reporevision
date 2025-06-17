import React, { useState, useEffect } from 'react';
import './CicloDeVida.css';
import { Download } from 'lucide-react';

import userIcon from '../../assets/images/user1.png';
import compraUnica from '../../assets/images/compraunica.png';
import repiteIcon from '../../assets/images/repite.png';
import recompraIcon from '../../assets/images/repite.png';
import frecuenteIcon from '../../assets/images/frecuente.png';
import inactivoIcon from '../../assets/images/inactivo.png';
import reconquistadoIcon from '../../assets/images/reconquistado.png';
import ultimaIcon from '../../assets/images/user1.png';

const iconosEtapas = {
  Ultima: ultimaIcon,
  Unica: compraUnica,
  Recompra: recompraIcon,
  Repite: repiteIcon,
  Frecuente: frecuenteIcon,
  Inactivo: inactivoIcon,
  Reconquistado: reconquistadoIcon,
};

const datos = {
  Ultima: {
    crecimiento: '1.0%',
    frecuencia: '0',
    recencia: '—',
    total: 1000,
    nuevos: 500,
    rompieron: 0,
    inactivos: 0
  },
  Total: {
    crecimiento: '1.85%',
    frecuencia: '1',
    recencia: '≤ 90',
    total: 3624,
    nuevos: 442,
    rompieron: 111,
    inactivos: 254
  },
  Unica: {
    crecimiento: '0.5%',
    frecuencia: '1',
    recencia: '≤ 30',
    total: 800,
    nuevos: 200,
    rompieron: 0,
    inactivos: 0
  },
  Recompra: {
    crecimiento: '1.2%',
    frecuencia: '2',
    recencia: '≤ 60',
    total: 312,
    nuevos: 50,
    rompieron: 80,
    inactivos: 4
  },
  Repite: {
    crecimiento: '1.5%',
    frecuencia: '2.5',
    recencia: '< 45',
    total: 500,
    nuevos: 120,
    rompieron: 60,
    inactivos: 5
  },
  Frecuente: {
    crecimiento: '2.3%',
    frecuencia: '> 3',
    recencia: '< 30',
    total: 1726,
    nuevos: 150,
    rompieron: 84,
    inactivos: 0
  },
  Inactivo: {
    crecimiento: '-1.1%',
    frecuencia: '< 1',
    recencia: '> 120',
    total: 0,
    nuevos: 0,
    rompieron: 0,
    inactivos: 0
  },
  Reconquistado: {
    crecimiento: '0.4%',
    frecuencia: '1.2',
    recencia: '< 60',
    total: 40,
    nuevos: 0,
    rompieron: 10,
    inactivos: 0
  }
};

const CicloDeVida = () => {
  const [etapaActiva, setEtapaActiva] = useState('Ultima');
  const info = datos[etapaActiva];
  const icono = iconosEtapas[etapaActiva] || userIcon;

  useEffect(() => {
    const svgElement = document.querySelector('.esquema-svg');
    if (!svgElement) return;

    fetch(svgElement.src)
      .then(res => res.text())
      .then(svgText => {
        const container = document.createElement('div');
        container.innerHTML = svgText;
        const inlineSvg = container.querySelector('svg');
        svgElement.replaceWith(inlineSvg);

        const ids = ['ultima', 'unica', 'recompra', 'repite', 'frecuente', 'inactivo', 'reconquistado'];
        ids.forEach((id) => {
          const el = inlineSvg.querySelector(`#${id}`);
          if (el) {
            el.style.cursor = 'pointer';
            el.addEventListener('click', () => setEtapaActiva(capitalize(id)));
          }
        });
      });
  }, []);

  const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

  return (
    <div className="ciclo-gran-card">
      <div className="ciclo-mitad blanco">
        <div className="svg-wrapper">
          <img
            src={require('../../assets/images/ciclovida.svg').default}
            className="esquema-svg"
            alt="Ciclo de vida"
          />
        </div>
      </div>

      <div className="ciclo-mitad negro">
        <div className="header-etapa">
  <div className="etapa-identidad">
    <img src={icono} alt="icono etapa" />
    <strong>{etapaActiva}</strong>
  </div>
  <button title="Descargar">
    <Download color="#000" size={14} />
  </button>
</div>


        <div className="etapa-detalle">
          <p>Crecimiento: {info.crecimiento}</p>
          <p>Frecuencia = {info.frecuencia} & Recencia {info.recencia}</p>
        </div>

        <div className="lista-valores">
          <div>
            <span>Total clientes</span>
            <strong>{info.total}</strong>
          </div>
          <div>
            <span>Total nuevos clientes</span>
            <strong>{info.nuevos}</strong>
          </div>
          <div>
            <span>Total convertidos o repiten</span>
            <strong>{info.rompieron}</strong>
          </div>
          <div>
            <span>Total inactivos</span>
            <strong>{info.inactivos}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CicloDeVida;
