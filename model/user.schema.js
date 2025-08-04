const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
    },
    password: {
        type: String,
        required: true,
    },
    userImg: {
        type: String,

    },
    dob: {
        type: String,
    },
    favourites: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product'
        }
    ],
    Cart: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product'
        }
    ],
    addresses: [
        {
            type:String,
        }
    ]}, 
    {
    timestamps: true,
})
// creating the model after schema 
const Users = mongoose.model('User', userSchema);
module.exports = Users;