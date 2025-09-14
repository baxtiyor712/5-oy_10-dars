const BrandSchema = require("../schema/brand.schema");

const getAllBrands = async (req, res) => {
    try{
        const brands = await BrandSchema.find()

        res.status(200).json(brands)
    }catch(error){
        console.log(error.message);
    }
}

const addBrand = async (req, res) => {
    try{
        const {name} = req.body

        await BrandSchema.create({name})

        res.status(201).json({
            message: "Added new brand"
        })

    }catch(error){
        console.log(error.message);
    }
}

const getOneBrand = async (req, res) => {
    try{
        const {id} = req.params

       const foundedBrand = await BrandSchema.findById(id)
       if (!foundedBrand) {
        res.status(404).json({
            message: "Brand not found"
        })
       }

       res.status(200).json(foundedBrand)
    }catch(error){
        console.log(error.message);
    }
}

const updateBrand = async (req, res) => {
    try{
        const {name} = req.body

        const {id} = req.params

       const foundedBrand = await BrandSchema.findById(id)
       if (!foundedBrand) {
        res.status(404).json({
            message: "Brand not found"
        })
       }

       await BrandSchema.findByIdAndUpdate(id, {name}, {new: true})

       res.status(201).json({
        message: "Brand updated"
       })
    }catch(error){
        console.log(error.message);
    }
}

const deleteBrand = async (req, res) => {
    try{
        const {id} = req.params

       const foundedBrand = await BrandSchema.findById(id)
       if (!foundedBrand) {
        res.status(404).json({
            message: "Brand not found"
        })
       }

       await BrandSchema.findByIdAndDelete(id)

       res.status(201).json({
        message: "Brand deleted"
       })
    }catch(error){
        console.log(error.message);
    }
}

module.exports = {
    getAllBrands,
    getOneBrand,
    addBrand,
    updateBrand,
    deleteBrand
}