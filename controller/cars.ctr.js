const CarSchema = require("../schema/cars.schema");

const getAllCars = async (req, res) => {
    try{
        const cars = await CarSchema.find().populate("brandId", "-_id")

        res.status(200).json(cars)
    }catch(error){
        console.log(error.message);
    }
}

const addCar = async (req, res) => {
    try{
        const {brandId, title, tanirofka, price, motor, year, color, distance, gearBook, deseription} = req.body

        await CarSchema.create({brandId, title, tanirofka, price, motor, year, color, distance, gearBook, deseription})

        res.status(201).json({
            message: "Added new car"
        })
    }catch(error){
        console.log(error.message);
    }
}

const getOneCar = async (req, res) => {
    try{
        const {id} = req.params

        const foundedCar = await CarSchema.findById(id)

        if (!foundedCar) {
            res.status(404).json({
                message: "Car not found"
            })
        }

        res.status(200).json(foundedCar)
    }catch(error){
        console.log(error.message);
    }
}

const updateCar = async (req, res) => {
    try{
       const {brandId, title, tanirofka, price, motor, year, color, distance, gearBook, deseription} = req.body

       const {id} = req.params

        const foundedCar = await CarSchema.findById(id)

        if (!foundedCar) {
            res.status(404).json({
                message: "Car not found"
            })
        }

        await CarSchema.findByIdAndUpdate(id, {brandId, title, tanirofka, price, motor, year, color, distance, gearBook, deseription}, {new: true})

        res.status(201).json({
            message: "Car updated"
        })
    }catch(error){
        console.log(error.message);
    }
}

const deleteCar = async (req, res) => {
    try{
        const {id} = req.params

        const foundedCar = await CarSchema.findById(id)

        if (!foundedCar) {
            res.status(404).json({
                message: "Car not found"
            })
        }

        await CarSchema.findByIdAndDelete(id)

        res.status(201).json({
            message: "Car deleted"
        })
    }catch(error){
        console.log(error.message);
    }
}

module.exports = {
    getAllCars,
    getOneCar,
    addCar,
    updateCar,
    deleteCar
}