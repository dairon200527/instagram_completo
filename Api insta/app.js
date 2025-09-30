const express= require ('express')
const bodyParser = require('body-parser')
const session = require('express-session')
const mysql = require('mysql2/promise')
const path = require('path')
const cors = require('cors')
const moment=require('moment')
const app = express();


app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Configurar sesión
app.use(session({
    secret: 'Misecreto', 
    resave:false,
    saveUninitialized: true,
    cookie: { secure: false } 
}));

// Conexión a MySQL
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'instagram'
};

// Ruta de prueba
app.get('/', (req, res) => {
    res.send('Servidor funcionando correctamente');
});
const handleError =(error,res)=>{
    console.error('No se pudo conectar a la base de datos:')
    res.status(500).json({
        success:false,
        message:'Error al conectar a la base de datos'
    })
}
app.post('/crear', async (req, res) => {
    const { Nombre, Email, Contraseña, Perfil, Img } = req.body;

    // Validar campos obligatorios
    if (!Nombre || !Email || !Contraseña) {
        return res.status(400).json({
            success: false,
            message: 'Faltan datos obligatorios: Nombre, Email o Contraseña'
        });
    }

    let connection;

    try {
        connection = await mysql.createConnection(dbConfig);

        // Verificar si el email ya existe
        const [rows] = await connection.execute('SELECT * FROM usuarios WHERE Email = ?', [Email]);

        if (rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: 'El correo electrónico ya está registrado'
            });
        }

        // Insertar usuario (sin encriptar contraseña todavía)
        await connection.execute(
            'INSERT INTO usuarios (Nombre, Contraseña, Email, Perfil, Img) VALUES (?, ?, ?, ?, ?)', 
            [Nombre, Contraseña, Email, Perfil || null, Img || null]
        );

        res.status(201).json({
            success: true,
            message: 'Usuario creado correctamente',
            data: { Nombre, Email, Perfil, Img }
        });
    } catch (error) {
        handleError(error, res);
    } finally {
        if (connection) await connection.end();
    }
});



app.post('/iniciar', async (req, res) => {
  const { usuario, contraseña } = req.body;

  if (!usuario || !contraseña) {
    return res.status(400).json({
      success: false,
      message: 'Faltan datos obligatorios'
    });
  }

  let conect;
  try {
    conect = await mysql.createConnection(dbConfig);

    const [rows] = await conect.execute(
      `SELECT * FROM usuarios WHERE (Email = ? OR Nombre = ?) AND Contraseña = ?`,
      [usuario, usuario, contraseña]
    );

    if (rows.length > 0) {
      const user = rows[0];

      req.session.id_usuario = user.Id_Usuario;
      req.session.nombre = user.Nombre;
      req.session.email = user.Email;
      req.session.perfil = user.Perfil;
      req.session.img = user.Img;

      res.status(200).json({
        success: true,
        message: `Bienvenido ${user.Nombre}`,
        data: {
          id_usuario: user.Id_Usuario,
          nombre: user.Nombre,
          email: user.Email,
          perfil: user.Perfil,
          img: user.Img,
        }
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'Usuario o contraseña incorrectos'
      });
    }
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    // Aquí una función para manejar errores o simplemente:
    res.status(500).json({ success: false, message: 'Error interno del servidor' });
  } finally {
    if (conect) await conect.end();
  }
});

app.get('/perfil', async (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Falta el parámetro "email"',
    });
  }

  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute(
      'SELECT Usuario, Perfil, Img, Email FROM usuarios WHERE Email = ?',
      [email]
    );
    await connection.end();

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado',
      });
    }

    res.status(200).json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    console.error('Error al obtener perfil:', error);
    res.status(500).json({
      success: false,
      message: 'Error del servidor al obtener el perfil',
    });
  }
});




// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
