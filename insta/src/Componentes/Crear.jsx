import '../Style/Crear.css'

const Crear = () => (
    <div className="Crear-container">
        <input type="text"  placeholder='url de tu imagen'/>
        <input type="text" placeholder='descripcion post'  />
        
        <button type='submit'>postear</button>
      
    </div>

);

export default Crear;