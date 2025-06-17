import { useState } from 'react';
import './PreguntasFrecuentes.css';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const preguntas = [
  {
    pregunta: '¿Cómo cambio mi contraseña?',
    respuesta: 'Podés cambiarla desde la sección de configuración, en el bloque "Cambio de contraseña".'
  },
  {
    pregunta: '¿Cómo edito mi widget?',
    respuesta: 'Desde la sección "Widget", podés editar el logo, colores, botón y animaciones de forma visual.'
  },
  {
    pregunta: '¿Cómo agrego nuevos productos?',
    respuesta: 'Ingresá a tu dashboard y hacé clic en "Añadir nuevo producto". Completá los datos requeridos.'
  },
  {
    pregunta: '¿Dónde veo mis tickets de soporte?',
    respuesta: 'En la sección de soporte, se muestra el historial de tickets junto a su estado actual.'
  }
];

const PreguntasFrecuentes = () => {
  const [abierta, setAbierta] = useState(null);

  const toggle = (index) => {
    setAbierta(abierta === index ? null : index);
  };

  return (
    <div className="faq-container">
      <h2 className="faq-titulo">Preguntas frecuentes</h2>
      {preguntas.map((item, index) => (
        <div key={index} className="faq-item">
          <div className="faq-pregunta" onClick={() => toggle(index)}>
            <span>{item.pregunta}</span>
            {abierta === index ? <FaChevronUp /> : <FaChevronDown />}
          </div>
          {abierta === index && <p className="faq-respuesta">{item.respuesta}</p>}
        </div>
      ))}
    </div>
  );
};

export default PreguntasFrecuentes;
