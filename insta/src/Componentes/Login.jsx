import React from 'react';
import '../Style/Login.css';
import login from '../imagenes/login.png';
import { Link } from 'react-router-dom';

const Login = ({ usuario, setUsuario, contraseña, setContraseña, handleSubmit }) => {
  return (
    <div className="login">
      <img src={login} alt="logo" />
      <form onSubmit={handleSubmit}>
        <h1>instagram</h1>
        <input
          type="text"
          placeholder="Usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={contraseña}
          onChange={(e) => setContraseña(e.target.value)}
          required
        />
        <button type="submit">Iniciar sesión</button>
        <p>
          ¿No tienes una cuenta? <Link to="/Registro">Regístrate</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
