import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Sidebar.css';
import logo from '../../../assets/images/logoidea.png';
import {
  Home, Crosshair, Gem, Sparkles, UsersRound, LayoutDashboard,
  BarChart3, Wrench, Briefcase, MessageSquare, Settings,
  FolderClock, ChevronDown, ChevronUp, ShoppingBag, BadgePercent, Activity
} from 'lucide-react';
import storage from '../../../utils/storage'; // asegurate que esté bien el path

const Sidebar = () => {
  const [openClientes, setOpenClientes] = useState(false);
  const [openAnalitica, setOpenAnalitica] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    const token = localStorage.getItem('authToken');

    if (!token) {
      console.warn('No hay token. Redirigiendo a login...');
      storage.clearSession();
      navigate('/login');
      return;
    }

    try {
      const res = await fetch('https://beneficiate-ecommerce-backend-production.up.railway.app/sessions', {
        method: 'DELETE',
        headers: {
          'Authorization': token,
          'Content-Type': 'application/json',
        }
      });

      if (res.ok) {
        console.log('✅ Logout exitoso en backend');
      } else {
        console.warn(`⚠️ Logout rechazado (status ${res.status})`);
      }
    } catch (err) {
      console.error('❌ Error técnico en logout:', err);
    } finally {
      storage.clearSession(); // 👈 limpia igual, pase lo que pase
      navigate('/login');
    }
  };

  return (
    <div className="sidebar">
      <div className="logo-container">
        <img src={logo} alt="Logo" />
      </div>

      <ul>
        <li><Link to="/home" className="link-sidebar"><Home size={18} />Home</Link></li>
        <li><Link to="/sistema-de-puntos" className="link-sidebar"><Crosshair size={18} />Sistema de puntos</Link></li>

        <li>
          <div className="link-soon-sidebar">
            <Link to="/vip" className="soon-link"><Gem size={18} />VIP</Link>
            <span className="soon-label">MUY PRONTO</span>
          </div>
        </li>
        <li>
          <div className="link-soon-sidebar">
            <Link to="/campañas" className="soon-link"><Sparkles size={18} />Campañas</Link>
            <span className="soon-label">MUY PRONTO</span>
          </div>
        </li>

        <li>
          <div onClick={() => setOpenClientes(!openClientes)} className="dropdown-sidebar">
            <UsersRound size={18} />
            <span className="dropdown-text">Clientes</span>
            {openClientes ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
          {openClientes && (
            <ul className="sub-menu">
              <li><Link to="/clientes/ciclo-de-vida" className="sub-link-sidebar"><Activity size={16} /> Ciclo de vida</Link></li>
              <li><Link to="/clientes/clientes-historial" className="sub-link-sidebar"><FolderClock size={16} /> Historial</Link></li>
            </ul>
          )}
        </li>

        <li><Link to="/widget" className="link-sidebar"><LayoutDashboard size={18} />Widget</Link></li>

        <li>
          <div onClick={() => setOpenAnalitica(!openAnalitica)} className="dropdown-sidebar">
            <BarChart3 size={18} />
            <span className="dropdown-text">Analítica</span>
            {openAnalitica ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
          {openAnalitica && (
            <ul className="sub-menu">
              <li><Link to="/analitica/ventas" className="sub-link-sidebar"><ShoppingBag size={16} /> Ventas</Link></li>
              <li><Link to="/analitica/clientes" className="sub-link-sidebar"><BarChart3 size={16} /> Clientes</Link></li> {/* Ícono distinto */}
              <li><Link to="/analitica/puntos" className="sub-link-sidebar"><BadgePercent size={16} /> Puntos</Link></li>

            </ul>
          )}
        </li>

        <li><Link to="/soporte" className="link-sidebar"><Wrench size={18} />Soporte</Link></li>
        <li><Link to="/planes" className="link-sidebar"><Briefcase size={18} />Planes</Link></li>
        <li><Link to="/sugerencias" className="link-sidebar"><MessageSquare size={18} />Sugerencias</Link></li>
        <li><Link to="/configuracion" className="link-sidebar"><Settings size={18} />Configuración</Link></li>

        <li>
          <div className="link-soon-sidebar">
            <Link to="/historial" className="soon-link"><FolderClock size={18} />Historial</Link>
            <span className="soon-label">MUY PRONTO</span>
          </div>
        </li>
      </ul>

      <div className="logout" onClick={handleLogout}>Cerrar Sesión</div>
    </div>
  );
};

export default Sidebar;
