import '../Style/Buscar.css';

const Buscar = () => (
  // SIN contenedor padre, directo el buscar-container
  <div className="buscar-container">
    <h2>Buscar</h2>
    
    <div className="buscar-form">
      <input 
        type="text" 
        className="barrabuscar" 
        placeholder="Buscar usuarios, hashtags..."
      />
      <button className="botonb">Buscar</button>
    </div>
    
    {/* Aquí van los resultados */}
    <div className="resultados">
      {/* Resultados de búsqueda */}
    </div>
  </div>
);

export default Buscar;