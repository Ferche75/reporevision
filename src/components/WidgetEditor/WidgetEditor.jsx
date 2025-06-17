import './WidgetEditor.css';
import { useContext } from 'react';
import { WidgetContext } from './WidgetContext';

import UserHero from '../../components/WidgetEditor/UserHero';
import PuntosBox from '../../components/WidgetEditor/PuntosBox';
import Botonera from '../../components/WidgetEditor/Botonera';
import ReferidoInput from '../../components/WidgetEditor/ReferidoInput';
import NivelBox from '../../components/WidgetEditor/NivelBox';

import fondoHome from '../../assets/images/fondo.png';

const WidgetEditor = () => {
  const { colorPrimario, colorSecundario } = useContext(WidgetContext);

  return (
    <div
      className="pantalla-fondo"
      style={{
        backgroundImage: `url(${fondoHome})`,
        backgroundSize: 'cover',
        backgroundPosition: 'top center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100%',
        padding: '0 0 16px 0',
        '--color-primario': colorPrimario,
        '--color-secundario': colorSecundario
      }}
    >
      <div className="contenedor-home">
        <UserHero />
        <PuntosBox />
        <Botonera />
        <ReferidoInput />
        <NivelBox />
      </div>
    </div>
  );
};

export default WidgetEditor;
