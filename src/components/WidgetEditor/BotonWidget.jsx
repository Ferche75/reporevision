import './BotonWidget.css';
import { useContext } from 'react';
import { WidgetContext } from '../../components/WidgetEditor/WidgetContext';
import defaultLogo from '../../assets/images/botonnotif.png';

const BotonWidget = () => {
  const { botonTexto, animacion, logoPreview } = useContext(WidgetContext);

  return (
    <div className={`boton-widget ${animacion.toLowerCase()}`}>
      <span className="texto-widget">{botonTexto}</span>
      <div className="logo-boton-widget">
        <img src={logoPreview || defaultLogo} alt="logo" />
      </div>
    </div>
  );
};

export default BotonWidget;
