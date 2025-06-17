import './ReferidoInput.css';
import { FaChevronRight } from 'react-icons/fa';

const ReferidoInput = () => {
  return (
    <div className="referido-btn">
      ¿Te invitó un amigo? Poné su código
      <FaChevronRight className="flecha-icon" />
    </div>
  );
};

export default ReferidoInput;
