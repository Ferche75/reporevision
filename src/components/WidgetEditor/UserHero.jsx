import './UserHero.css';
import avatar from '../../assets/images/avatar.png';
import editar from '../../assets/images/editar.png';

const UserHero = () => {
  return (
    <div className="user-hero">
      <div className="avatar-container">
        <img src={avatar} alt="Usuario" className="avatar-img" />
        <img
          src={editar}
          alt="Editar"
          className="editar-icon"
          // podés comentar o borrar esta línea si no usás click
          // onClick={() => setPantallaActual('perfil')}
        />
      </div>
      <div className="texto-usuario">
        <p className="nombre-usuario">Hola, Sebastian</p>
        <p className="nivel-usuario">Nivel 1</p>
      </div>
    </div>
  );
};

export default UserHero;
