import { useState, useEffect } from 'react';
import defaultImg from '../imagenes/perfil.png';
import '../Style/Infoperfil.css';

const Infoperfil = () => {
  // 👤 Email del usuario actual (idealmente desde auth o localStorage)
  const [email] = useState('dairon@example.com');

  // Estados para los datos del perfil
  const [usuario, setUsuario] = useState('');
  const [perfilTipo, setPerfilTipo] = useState('');
  const [img, setImg] = useState('');
  const [editando, setEditando] = useState(false);
  const [cargando, setCargando] = useState(true);

  // 🔄 Cargar datos desde la base de datos
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const response = await fetch(`http://localhost:3001/perfil?email=${email}`);
        const data = await response.json();

        if (data.success) {
          setUsuario(data.data.Usuario);
          setPerfilTipo(data.data.Perfil);
          setImg(data.data.Img);
        } else {
          alert('Error al obtener el perfil: ' + data.message);
        }
      } catch (error) {
        console.error('Error al cargar el perfil:', error);
        alert('Error de conexión al servidor');
      } finally {
        setCargando(false);
      }
    };

    obtenerDatos();
  }, [email]);

  // 📝 Guardar cambios en la base de datos
  const guardarCambios = async () => {
    const datos = {
      Email: email,
      Usuario: usuario,
      Perfil: perfilTipo,
      Img: img,
    };

    try {
      const response = await fetch('http://localhost:3000/editar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(datos),
      });

      const resultado = await response.json();
      if (resultado.success) {
        alert('Perfil actualizado correctamente');
        setEditando(false);
      } else {
        alert('Error: ' + resultado.message);
      }
    } catch (error) {
      console.error('Error al actualizar perfil:', error);
      alert('Error al conectarse con el servidor');
    }
  };

  if (cargando) return <p>Cargando perfil...</p>;

  return (
    <div className="info-perfil">
      {/* Imagen de perfil */}
      <img src={img || defaultImg} alt="perfil" />

      {/* Datos del perfil */}
      <div className="info-perfil-data">
        {editando ? (
          <>
            <input
              type="text"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              placeholder="Nombre de usuario"
            />
            <input
              type="text"
              value={perfilTipo}
              onChange={(e) => setPerfilTipo(e.target.value)}
              placeholder="Tipo de perfil"
            />
            <input
              type="text"
              value={img}
              onChange={(e) => setImg(e.target.value)}
              placeholder="URL de imagen"
            />
          </>
        ) : (
          <>
            <h2>{usuario}</h2>
            <p>{perfilTipo}</p>
          </>
        )}

        {/* Botones */}
        <div className="info-perfil-buttons">
          {editando ? (
            <>
              <button onClick={guardarCambios}>Guardar</button>
              <button onClick={() => setEditando(false)}>Cancelar</button>
            </>
          ) : (
            <button onClick={() => setEditando(true)}>Editar Perfil</button>
          )}
        </div>

        {/* Estadísticas */}
        <div className="estadisticas">
          <p>
            <strong>1000</strong> <span>Seguidores</span>
          </p>
          <p>
            <strong>500</strong> <span>Seguidos</span>
          </p>
          <p>
            <strong>50</strong> <span>Publicaciones</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Infoperfil;
