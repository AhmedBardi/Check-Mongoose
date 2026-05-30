// require mongoose 
const mongoose = require("mongoose");

const personSchema = new mongoose.Schema({
    name :{
        type : String,
        required : true,
        unique : true
    },
    age : Number,
    favoriteFoods : {
        type:[String],
        default:["Pasta"]
    }
})


const Person = mongoose.model("person", personSchema)
module.exports = Person;