import { BrowserRouter, Route, Routes } from "react-router-dom"

import Inicio from "./Paginas/Inicio.jsx";
import Perfil from "./Paginas/Perfil.jsx";
import Busqueda from "./Paginas/Busqueda.jsx";
import Explorar from "./Paginas/Explorar.jsx";
import Reels from "./Paginas/Reels.jsx"
import ContLogin from "./Paginas/ControladorLogin.jsx";
import ContRegistro from "./Paginas/ControladroRegistro.jsx"

const App=()=> (
    <BrowserRouter>

        <Routes>
            <Route path='/inicio' element={<Inicio/>}/>
            <Route exact path='/login' element={<ContLogin/>}/>
            <Route path='/Registro' element={<ContRegistro/>}/>
            <Route path='/Perfil' element={<Perfil/>}/>
            <Route path='/Busqueda' element={<Busqueda/>}/>
            <Route path='/Explorar' element={<Explorar/>}/>
            <Route  path="/Reels"  element={<Reels/>} /> 
        </Routes>
    </BrowserRouter>    
)
export default App;