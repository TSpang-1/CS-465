const mongoose = require('mongoose');
const Trip = require('../models/travlr');
const Model = mongoose.model('trips');

// GET: /trips - lists all the trips
const tripsList = async (req, res) => {
    try {
        const q = await Model
            .find({})
            .exec();

        // console.log(q);

        if (!q) {
            // Database returned no data
            return res
                .status(404)
                .json({ message: 'No trips found' });
        } else {
            // Return resulting trip list
            return res
                .status(200)
                .json(q);
        }
    } catch (err) {
        return res
            .status(500)
            .json({ message: err.message });
    }
};

// GET: /trips/:tripCode - returns a single trip
const tripsFindByCode = async (req, res) => {
    try {
        const q = await Model
            .find({ code: req.params.tripCode })
            .exec();

        if (!q || q.length === 0) {
            return res
                .status(404)
                .json({ message: 'Trip not found' });
        } else {
            return res
                .status(200)
                .json(q);
        }
    } catch (err) {
        return res
            .status(500)
            .json({ message: err.message });
    }
};

// POST: /trips - adds a new trip
const tripsAddTrip = async (req, res) => {
    try {
        const newTrip = await Model.create({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description,
            description2: req.body.description2
        });

        return res
            .status(201)
            .json(newTrip);

    } catch (err) {
        return res
            .status(err.name === 'ValidationError' ? 400 : 500)
            .json({ message: err.message });
    }
};

// PUT: /trips/:tripCode - updates an existing trip
const tripsUpdateTrip = async (req, res) => {
    try {
        const updatedTrip = await Model
            .findOneAndUpdate(
                { code: req.params.tripCode },
                {
                    code: req.body.code,
                    name: req.body.name,
                    length: req.body.length,
                    start: req.body.start,
                    resort: req.body.resort,
                    perPerson: req.body.perPerson,
                    image: req.body.image,
                    description: req.body.description,
                    description2: req.body.description2
                },
                {
                    new: true,
                    runValidators: true
                }
            )
            .exec();

        if (!updatedTrip) {
            return res
                .status(404)
                .json({ message: 'Trip not found' });
        }

        return res
            .status(200)
            .json(updatedTrip);

    } catch (err) {
        return res
            .status(err.name === 'ValidationError' ? 400 : 500)
            .json({ message: err.message });
    }
};

// DELETE: /trips/:tripCode - removes an existing trip
const tripsDeleteTrip = async (req, res) => {
    try {
        const deletedTrip = await Model
            .findOneAndDelete({
                code: req.params.tripCode
            })
            .exec();

        if (!deletedTrip) {
            return res
                .status(404)
                .json({ message: 'Trip not found' });
        }

        return res
            .status(200)
            .json({
                message: 'Trip successfully deleted',
                trip: deletedTrip
            });

    } catch (err) {
        return res
            .status(500)
            .json({ message: err.message });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};