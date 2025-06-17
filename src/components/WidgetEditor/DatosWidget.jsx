import './DatosWidget.css';
import { useContext, useState } from 'react';
import { WidgetContext } from '../../components/WidgetEditor/WidgetContext';

import logoIcon from '../../assets/images/icon-logo.png';
import nombreIcon from '../../assets/images/icon-nombre.png';
import colorIcon from '../../assets/images/icon-color.png';
import animacionIcon from '../../assets/images/icon-animacion.png';
import botonIcon from '../../assets/images/icon-boton.png';

const DatosWidget = () => {
  const {
    botonTexto,
    setBotonTexto,
    animacion,
    setAnimacion,
    logoPreview,
    setLogoPreview,
    colorPrimario,
    setColorPrimario,
    colorSecundario,
    setColorSecundario
  } = useContext(WidgetContext);

  const [editandoTexto, setEditandoTexto] = useState(false);
  const [editandoColor, setEditandoColor] = useState(false);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="datos-widget">
      <h2 className="datos-titulo">Editá el widget</h2>
      <p className="datos-subtitulo">Modificá los elementos visuales y de contenido de tu modal activo.</p>

      {/* Logo */}
      <div className="mini-card">
        <img src={logoIcon} alt="logo" />
        <div className="mini-texto-horizontal">
          <div>
            <p className="mini-titulo">Logo actual</p>
            {logoPreview ? (
              <img src={logoPreview} alt="preview" style={{ height: '32px', borderRadius: '8px' }} />
            ) : (
              <p className="mini-descripcion">Aún no cargado</p>
            )}
          </div>
          <div className="grupo-botones-logo">
            <label className="mini-editar subir-archivo">
              Cargar
              <input type="file" accept="image/*" onChange={handleLogoUpload} hidden />
            </label>
            {logoPreview && (
              <button className="mini-editar eliminar-logo" onClick={() => setLogoPreview(null)}>
                Quitar
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Nombre del programa */}
      <div className="mini-card">
        <img src={nombreIcon} alt="nombre" />
        <div className="mini-texto">
          <p className="mini-titulo">Nombre del programa</p>
          <span className="mini-descripcion">Quiero+</span>
        </div>
        <button className="mini-editar">Editar</button>
      </div>

      {/* Colores */}
      <div className="mini-card">
        <img src={colorIcon} alt="color" />
        <div className="mini-texto-horizontal">
          <div>
            <p className="mini-titulo">Colores del widget</p>
            {editandoColor ? (
              <div className="color-pickers">
                <input
                  type="color"
                  value={colorPrimario}
                  onChange={(e) => setColorPrimario(e.target.value)}
                />
                <input
                  type="color"
                  value={colorSecundario}
                  onChange={(e) => setColorSecundario(e.target.value)}
                />
              </div>
            ) : (
              <div className="color-pickers-preview">
                <div style={{ background: colorPrimario }}></div>
                <div style={{ background: colorSecundario }}></div>
              </div>
            )}
          </div>
          <button
            className="mini-editar"
            onClick={() => setEditandoColor(!editandoColor)}
          >
            {editandoColor ? 'Guardar' : 'Editar'}
          </button>
        </div>
      </div>

      {/* Animación */}
      <div className="mini-card">
        <img src={animacionIcon} alt="animación" />
        <div className="mini-texto-horizontal">
          <div>
            <p className="mini-titulo">Animación del botón</p>
            <p className="mini-descripcion">La animación para mejorar interacción</p>
          </div>
          <select
            className="mini-select"
            value={animacion}
            onChange={(e) => setAnimacion(e.target.value)}
          >
            <option value="Ondas">Ondas</option>
            <option value="Pulso">Pulso</option>
            <option value="Rebote">Rebote</option>
          </select>
        </div>
      </div>

      {/* Botón */}
      <div className="mini-card">
        <img src={botonIcon} alt="botón" />
        <div className="mini-texto-horizontal">
          <div>
            <p className="mini-titulo">Botón y acción</p>
            <p className="mini-descripcion">Texto de la CTA y el color del botón: <strong>{botonTexto}</strong></p>
          </div>
          {editandoTexto ? (
            <input
              type="text"
              value={botonTexto}
              onChange={(e) => setBotonTexto(e.target.value)}
              onBlur={() => setEditandoTexto(false)}
              autoFocus
            />
          ) : (
            <button className="mini-editar" onClick={() => setEditandoTexto(true)}>Editar</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DatosWidget;
