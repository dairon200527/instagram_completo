import Menu from '../Componentes/Menu.jsx';
import Buscar from '../Componentes/Buscar.jsx';
import '../Style/Busqueda.css'


const Busqueda = () => {
  return (
    <div className='bus'>
      <Menu />
      <Buscar />
    </div>
  );
};

export default Busqueda;