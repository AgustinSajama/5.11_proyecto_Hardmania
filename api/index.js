const express = require('express')
const { sayHello } = require('./controllers/sayHello')
const { getUsers } = require('./controllers/user')
const sequelize = require('./config/db')
const server = express()

server.get('/', sayHello)

server.get('/users', getUsers)

server.listen(3000, async () => {
  await sequelize.sync({force:true});
  console.log("El server está corriendo en el puerto 3000");
});
