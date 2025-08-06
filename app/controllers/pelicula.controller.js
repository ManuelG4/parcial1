// importamos db los modelos en este caso si tenemos uno o mas, se puede referenciar db."nombreModelo".   
const db = require("../models");
const Pelicula = db.pelicula;  // <-- corregido, era db.peliculas
const Op = db.Sequelize.Op;

// Crea nueva pelicula
exports.create = (req, res) => {
    if (!req.body.nombreSeriePelicula) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    const pelicula = {
        nombreSeriePelicula: req.body.nombreSeriePelicula,
        sinopsis: req.body.sinopsis,
        actores: req.body.actores,
        duracion: req.body.duracion,
        tipoSerioPelicula: req.body.tipoSerioPelicula,
        categoria: req.body.categoria,
        aniolanzamiento: req.body.aniolanzamiento
    };

    Pelicula.create(pelicula)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the Pelicula."
            });
        });
};


exports.findAll = (req, res) => {
    const nombre = req.query.nombreSeriePelicula;
    var condition = nombre ? { nombreSeriePelicula: { [Op.iLike]: `%${nombre}%` } } : null;

    Pelicula.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving peliculas."
            });
        });
};

// Find a single Pelicula with an id
exports.findOne = (req, res) => {
    const id = req.params.id;

    Pelicula.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Pelicula with id=" + id
            });
        });
};

// Update a Pelicula by the id in the request
exports.update = (req, res) => {
    const id = req.params.id;

    Pelicula.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Pelicula was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Pelicula with id=${id}. Maybe Pelicula was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Pelicula with id=" + id
            });
        });
};

// Delete a Pelicula with the specified id in the request
exports.delete = (req, res) => {
    const id = req.params.id;

    Pelicula.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Pelicula was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Pelicula with id=${id}. La pelicula no fue encontrada!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Pelicula with id=" + id
            });
        });
};

// Delete all Peliculas from the database.
exports.deleteAll = (req, res) => {
    Pelicula.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} Peliculas were deleted successfully!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while removing all peliculas."
            });
        });
};

// find all Peliculas por categoria, por ejemplo solo "comedia"
exports.findAllByCategoria = (req, res) => {
    const categoria = req.query.categoria;
    var condition = categoria ? { categoria: { [Op.iLike]: `%${categoria}%` } } : null;

    Pelicula.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving Peliculas by categoria."
            });
        });
};
