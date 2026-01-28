const express = require('express');
const router = express.Router();
const indexController = require('../controllers/indexController');
//const indexController_postgresql = require('../controllers/indexController_postgresql');

// Ruta de inicio: localhost:3000/
//con mongoose
router.get('/', indexController.home_index);
//con postgresql
//router.get('/', indexController_postgresql.home_index);

module.exports = router;
