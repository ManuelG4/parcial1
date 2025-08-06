module.exports = app => {
    const peliculas = require("../controllers/pelicula.controller.js");
    var router = require("express").Router();

    // Create a new Pelicula
    router.post("/create/", peliculas.create);

    // Retrieve all Peliculas
    router.get("/", peliculas.findAll);

    // Retrieve all Peliculas por categoria
    router.get("/categoria", peliculas.findAllByCategoria);

    // Retrieve a single Pelicula with id
    router.get("/:id", peliculas.findOne);

    // Update a Pelicula with id
    router.put("/update/:id", peliculas.update);

    // Delete a Pelicula with id
    router.delete("/delete/:id", peliculas.delete);

    // Delete all Peliculas
    router.delete("/delete/", peliculas.deleteAll);

    // Podemos utilizar como una opción app.use("EndPoint", router) para simplificar el URI
    // Ej.  http://localhost:PUERTO/api/pelicula/
    app.use("/api/Pelicula", router);
};
