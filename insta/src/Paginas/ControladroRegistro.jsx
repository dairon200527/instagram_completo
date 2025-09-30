import React, { useState } from "react";
import "../Style/Registro.css";
import Registro from "../Componentes/Registro";

const ContRegistro = () => {
  const [email, setEmail] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [nombre, setNombre] = useState("");
  const [usuario, setUsuario] = useState(""); 

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !contraseña || !nombre || !usuario) {
      alert("Por favor completa todos los campos.");
      return;
    }

    const data = {
    Nombre: nombre,
    Email: email,
    Contraseña: contraseña,
    Perfil: null,  
    Img: null,     
    };

    try {
      const response = await fetch("http://localhost:3000/crear", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        alert("Usuario registrado con éxito");
        // Limpiar campos
        setEmail("");
        setContraseña("");
        setNombre("");
        setUsuario("");
      } else {
        alert("Error: " + result.message);
      }
    } catch (error) {
      alert("Error en la conexión al servidor");
      console.error(error);
    }
  };

  return (
    <Registro
      email={email}
      setEmail={setEmail}
      contraseña={contraseña}
      setContraseña={setContraseña}
      nombre={nombre}
      setNombre={setNombre}
      usuario={usuario}
      setUsuario={setUsuario}
      handleSubmit={handleSubmit}
    />
  );
};

export default ContRegistro;
