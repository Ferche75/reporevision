import './PreguntasFrecuentesModal.css';
import { FaTimes, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { useState } from 'react';

const preguntas = [
  {
    pregunta: '¿Cómo cambio mi contraseña?',
    respuesta: 'Desde la sección de configuración, en "Cambio de contraseña".'
  },
  {
    pregunta: '¿Cómo edito mi widget?',
    respuesta: 'Entrando en la sección Widget podés cambiar colores, logo y texto del botón.'
  },
  {
    pregunta: '¿Cómo crear una campaña?',
    respuesta: 'En el dashboard hacé clic en "Añadir campaña" y completá los datos necesarios.'
  },
  {
    pregunta: '¿Dónde veo mis tickets?',
    respuesta: 'Están disponibles abajo en la sección de historial de soporte.'
  }
];

const PreguntasFrecuentesModal = ({ onClose }) => {
  const [abierta, setAbierta] = useState(null);

  const toggle = (index) => {
    setAbierta(abierta === index ? null : index);
  };

  return (
    <div className="faq-modal-overlay">
      <div className="faq-modal">
        <div className="faq-header">
          <h2>Preguntas frecuentes</h2>
          <FaTimes className="faq-close" onClick={onClose} />
        </div>
        {preguntas.map((item, i) => (
          <div key={i} className="faq-item">
            <div className="faq-question" onClick={() => toggle(i)}>
              {item.pregunta}
              {abierta === i ? <FaChevronUp /> : <FaChevronDown />}
            </div>
            {abierta === i && <p className="faq-answer">{item.respuesta}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PreguntasFrecuentesModal;
