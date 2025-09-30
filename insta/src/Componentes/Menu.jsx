import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHouse } from "react-icons/fa6";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { FaRegCompass } from "react-icons/fa";
import { BsCameraReels } from "react-icons/bs";
import { FaRegMessage } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { CgMoreR } from "react-icons/cg";
import { IoSettingsOutline } from "react-icons/io5";
import { MdOutlinePrivacyTip } from "react-icons/md";
import '../Style/Menu.css';
import '../Style/Notificaciones.css'
import '../Style/Mensajes.css'

const Menu = () => {
  const [open, setOpen] = useState(false);
  const [showNoti, setShowNoti] = useState(false);
  const [showMessages, setShowMessages] = useState(false);

  return (
    <div className="menu">
      <h1 className='titulo'>Instagram</h1>

      <Link to="/Inicio"><p><FaHouse /> Inicio</p></Link>
      <Link to="/Busqueda"><p><FaMagnifyingGlass/> Busqueda</p></Link>
      <Link to="/Explorar"><p><FaRegCompass/> Explorar</p></Link>
      <Link to="/Reels" ><p><BsCameraReels/> Reels</p></Link>
      <Link to="/Perfil"><p><CgProfile /> Perfil</p></Link>
       <Link to="/Crear"><p> crear</p></Link>
      

      {/* Contenedor notificaciones */}
      <div className="notification-container">
        <p onClick={() => setShowNoti(!showNoti)} style={{cursor:"pointer"}}>
          <FaRegHeart /> Notificaciones
        </p>
        
        {/* Modal de notificaciones posicionado al lado */}
        {showNoti && (
          <div className="modal-noti">
            <div className="modal-noti-header">
              <h3>Notificaciones</h3>
            </div>
            <div className="modal-noti-content">
              <div className="notification-item">
                <div className="notification-avatar"></div>
                <div className="notification-text">
                  <p><strong>Juan</strong> Le dio me gusta a tu foto</p>
                  
                </div>
              </div>
              <div className="notification-item">
                <div className="notification-avatar"></div>
                <div className="notification-text">
                  <p><strong>María</strong> Comentó tu publicación</p>
                  
                </div>
              </div>
              <div className="notification-item">
                <div className="notification-avatar"></div>
                <div className="notification-text">
                  <p><strong>Carlos</strong> Comenzó a seguirte</p>
                 
                </div>
              </div>
              <div className="notification-item">
                <div className="notification-avatar"></div>
                <div className="notification-text">
                  <p><strong>María</strong> Comentó tu publicación</p>
                  
                </div>
              </div>
              <div className="notification-item">
                <div className="notification-avatar"></div>
                <div className="notification-text">
                  <p><strong>Ana</strong> Mencionó en su historia</p>
        
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Contenedor mensajes */}
      <div className="messages-container">
        <p onClick={() => setShowMessages(!showMessages)}>
          <FaRegMessage /> Mensajes
        </p>
        
        {/* Modal de mensajes */}
        {showMessages && (
          <div className="modal-messages">
            <div className="modal-messages-header">
              <h3>Mensajes</h3>
            </div>
            <div className="modal-messages-content">
              <div className="message-item unread">
                <div className="message-avatar active"></div>
                <div className="message-text">
                  <p>Ana García</p>
                  <span className="message-preview">Hola! ¿Cómo estás? Me gustaría...</span>
                </div>
              </div>
              <div className="message-item">
                <div className="message-avatar"></div>
                <div className="message-text">
                  <p>Pedro López</p>
                  <span className="message-preview">Me encantó tu última foto</span>
                </div>
               
              </div>
              <div className="message-item unread">
                <div className="message-avatar active"></div>
                <div className="message-text">
                  <p>Sofía Martín</p>
                  <span className="message-preview">¿Nos vemos mañana?</span>
                </div>
              
              </div>
              <div className="message-item">
                <div className="message-avatar"></div>
                <div className="message-text">
                  <p>Luis Rivera</p>
                  <span className="message-preview">Gracias por seguirme</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Botón Mas */}
      <div className="menumas">
        <button className='menu-button' onClick={() => setOpen(!open)}><CgMoreR /> mas
        </button>
      </div>

      {/* Modal Mas*/}
      {open && (
        <div className="modal">
          <p className="modal-item"><IoSettingsOutline /> cambiar color</p>
          <p className="modal-item"><MdOutlinePrivacyTip /> <Link to="/Login"> <p>Cerrar Sesion</p></Link></p>
        </div>
      )} 
    </div>
  );
};

export default Menu;