const express = require ('express')
const router = express.Router()
const blogController = require ('../controllers/blogController')


//vistas de blogs
router.get ('/', blogController.blog_index) //llamada a pantalla principal de blogs
router.get ('/create', blogController.blog_create_get) //llamamda a pantalla CREATE con el GET
router.post('/create', blogController.blog_create_post)//POSTEAR UN BLOG
router.get('/editar/:id', blogController.blog_edit_get ) //lo que vaya despues de los dos puntos es lo que se trae al req.params.XXX
router.post('/editar/:id',blogController.blog_edit_post) //manejo de UPDATE de un blog
router.delete(['/:id','/editar/:id'],blogController.blog_delete) //manejo de BORRAR/DELETE blogs


module.exports = router;

