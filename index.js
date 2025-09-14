const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db.config")
require("dotenv").config()
const brandRouter = require("./router/brand.routes")
const carRouter = require("./router/cars.routes")

const app = express()
const PORT = process.env.PORT || 3000
app.use(express.json())
app.use(cors())

connectDB()


// router
app.use(brandRouter)
app.use(carRouter)

app.listen(PORT, () => {
    console.log(`Server is running at: ${PORT}`);
})