import React from "react";
import "../Style/Registro.css";
import { Link } from "react-router-dom";

const Registro = ({

  handleSubmit,
  email,
  setEmail,
  contraseña,
  setContraseña,
  nombre,
  setNombre,
  usuario,
  setUsuario,
}) => {
  return (
    <div className="registro">
      <form onSubmit={handleSubmit}>
        <h1>instagram</h1>

        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={contraseña}
          onChange={(e) => setContraseña(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Nombre completo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Nombre de usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          required
        />

        <button type="submit">Registrarse</button>
      </form>
      <p>
        ¿Ya tienes una cuenta? <Link to="/login">Iniciar sesión</Link>
      </p>
    </div>
  );
};

export default Registro;
