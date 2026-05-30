// Require de mongoose : connexion à la BD

const mongoose= require('mongoose')

const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('DB connected')
    } catch (error) {
        console.log("Fail to connect to the DB", error)
        process.exit(1)
    }
}

module.exports = connectDB