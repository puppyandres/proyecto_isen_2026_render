const express = require ('express')
const router = express.Router()
const userController = require ('../controllers/userController')
const multer = require ('multer')//para manejo de ficheros
const path = require('path'); 

//definimos carpeta UPLOADS y guardamos con extensiones los archivos con un nombre aleatorio
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads'); // donde se guardan as imagenes
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname); // cogemos la extension del archivo
        const filename = `${Date.now()}-${Math.round(Math.random() * 1E9)}${ext}`; // genera un nombre aleatorio con la fecha y tal
        cb(null, filename);
    },
});

// filtro para aceptar solo imagenes
const fileFilter = (req, file, cb) => {
  const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Solo se permiten imagenes'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 } // 2 MB
});


//vistas de user
router.get ('/', userController.user_index) //llamada a pantalla principal de users
router.get ('/create', userController.user_create_get) //llamamda a pantalla CREATE con el GET
router.post('/create',  upload.single('imagenPerfil'),userController.user_create_post)//POSTEAR UN user
router.get('/editar/:id', userController.user_edit_get ) //lo que vaya despues de los dos puntos es lo que se trae al req.params.XXX
router.post('/editar/:id', upload.single('imagenPerfil'),userController.user_edit_post) //manejo de UPDATE de un user
router.delete(['/:id','/editar/:id'],userController.user_delete) //manejo de BORRAR/DELETE users


module.exports = router;

