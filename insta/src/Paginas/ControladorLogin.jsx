import React, { useState } from 'react';
import '../Style/Login.css';
import { useNavigate } from 'react-router-dom';
import Login from '../Componentes/Login';

const ContLogin = () => {
  const [usuario, setUsuario] = useState('');
  const [contraseña, setContraseña] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:3000/iniciar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, contraseña }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        navigate('/inicio');
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert('Error al conectar con el servidor');
      console.error(error);
    }
  };

  return (
    <Login
      usuario={usuario}
      setUsuario={setUsuario}
      contraseña={contraseña}
      setContraseña={setContraseña}
      handleSubmit={handleSubmit}
    />
  );
};

export default ContLogin;
