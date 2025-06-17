import { createContext, useState } from 'react';

export const WidgetContext = createContext();

export const WidgetProvider = ({ children }) => {
  const [botonTexto, setBotonTexto] = useState('Puntos 🚀');
  const [animacion, setAnimacion] = useState('Ondas');
  const [logoPreview, setLogoPreview] = useState(null);
  const [colorPrimario, setColorPrimario] = useState('#9b79f6'); // violeta
  const [colorSecundario, setColorSecundario] = useState('#ffffff'); // blanco

  return (
    <WidgetContext.Provider value={{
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
    }}>
      {children}
    </WidgetContext.Provider>
  );
};
