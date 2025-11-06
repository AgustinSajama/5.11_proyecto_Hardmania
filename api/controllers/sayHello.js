const sayHello = (_req, res) => {
    res.json({ message: "Hola soy la API"})
}

module.exports = {
    sayHello
}