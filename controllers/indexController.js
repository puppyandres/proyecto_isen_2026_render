// controllers/homeController.js
const Blog = require('../models/blogSQL');
const User = require('../models/userSQL');

const home_index = async (req, res) => {
  try {
    const [blogs, users] = await Promise.all([
      Blog.findAll({ order: [['createdAt', 'DESC']] }),
      User.findAll({ order: [['createdAt', 'DESC']] }),
    ]);

    res.render('index', {
      title: 'INICIO',
      blogs,
      users,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send('Error en el servidor');
  }
};

module.exports = {
  home_index,
};