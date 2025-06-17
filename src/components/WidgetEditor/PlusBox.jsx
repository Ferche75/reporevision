import './PlusBox.css';
import plus from '../../assets/images/plus.png';
import { FaChevronRight } from 'react-icons/fa';

const PlusBox = () => {
  return (
    <div className="plus-box">
      <img src={plus} alt="Plus" className="plus-img" />
      <FaChevronRight className="plus-arrow" />
    </div>
  );
};

export default PlusBox;
