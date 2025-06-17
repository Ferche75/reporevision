import './InvitaBox.css';
import invitar from '../../assets/images/invitar.svg';
import { FaChevronRight } from 'react-icons/fa';

const InvitaBox = () => {
  return (
    <div className="invita-box">
      <div className="invita-contenido">
        <img src={invitar} alt="Invitar" className="invita-fondo" />
        <div className="invita-icono">
          <FaChevronRight size={16} />
        </div>
      </div>
    </div>
  );
};

export default InvitaBox;
