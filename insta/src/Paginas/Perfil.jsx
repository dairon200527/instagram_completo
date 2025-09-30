import Menu from '../Componentes/Menu.jsx';
import Infoperfil from '../Componentes/Infoperfil.jsx';
import '../Style/Infoperfil.css'

const Inicio = () => {
  return (
    <div className='perfil-container'>
      <Menu />

      <Infoperfil />
    </div>
  );
};

export default Inicio;