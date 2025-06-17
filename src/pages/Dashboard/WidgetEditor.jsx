import './WidgetEditor.css';
import DatosWidget from '../../components/WidgetEditor/DatosWidget';
import BotonWidget from '../../components/WidgetEditor/BotonWidget';
import WidgetEditor2 from '../../components/WidgetEditor/WidgetEditor';
import { WidgetProvider } from '../../components/WidgetEditor/WidgetContext';

const WidgetEditor = () => {
  return (
    <WidgetProvider>
      <div className="widget-editor-container">
        <div className="editor-panel">
          <DatosWidget />
          <div className="boton-align-right">
            <BotonWidget />
          </div>
        </div>

        <div className="preview-panel">
          <div className="widget-scale-wrapper">
            <WidgetEditor2 />
          </div>
        </div>
      </div>
    </WidgetProvider>
  );
};

export default WidgetEditor;
