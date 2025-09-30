var express = require('express');
var bodyParser = require('body-parser');
var path = require('path');
const mongoose=require('mongoose');
const cors=require('cors')

var app = express();
app.use(cors())
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static('./Web'));

const conect = mongoose.connection;
mongoose.connect('mongodb+srv://nicolas:12345@cluster0.stit6hj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0/Imagenes')
conect.once('open',()=>{
    console.log("Okay")
})
conect.on('error',(error)=>{
    console.log("Error: ")
})

const Imagenes =mongoose.Schema({
    Nombre:String,
    edpoint:String

})

const Paginas=mongoose.model('Pagina',Imagenes)
app.get('/obtener', async (req,res)=>{
    try{
        const datos = await Paginas.find({})
        res.json(datos)
        console.log(datos)
    }
    catch(err){
        console.error(err)

    }
})

app.listen(5000, ()=>{
    console.log("Servidor ok")
})


