const { Schema, model } = require("mongoose");

const Brand = new Schema({
    name: {
        type: String,
        allowNull: false
    },
    image: {
        type: String,
        allowNull: false
    }
},
{
    versionKey: false,
    timestamps: true
}
)

const BrandSchema = model("Brand", Brand)
module.exports = BrandSchema