// 1. Require express & models
const express = require("express");
const Person = require("./models/Person");

// 2. Require dotenv
require("dotenv").config();

// 3. Creation d'instance express
const app = express();
app.use(express.json()); // Allows express to handle JSON data

// 5. Connexion to DB 
const connectDB = require("./config/connectDB");
const { insertPeople, recherchePersonID, listerPerson, miseAjour, supOne } = require("./CRUD");

// TODO: CRUD

// Update 
// miseAjour("6a1ac3601de75e90a6ad6144", 35)
// Delete
// supOne("6a1ac3601de75e90a6ad6144")



// Define the CRUD function using async/await
const createPerson = async (newPersonData) => {
    try {
        const personToAdd = new Person(newPersonData);
        await personToAdd.save(); // creation dans la BD
        console.log("Person created successfully", personToAdd);
    } catch (error) {
        console.log("Error inserting person:", error);
    }
};

const tabPerson = [
    {
        name: "Teyib",
        age: 17,
        favoriteFoods: ["Burger", "Couscous", "poissons"]
    },
    {
        name: "Abdi",
        age: 25,
        favoriteFoods: ["Couscous", "Pasta", "dattes"]
    },{
        name: "Ala",
        age: 30,
        favoriteFoods: ["Poisson", "Paella", "Salade verte"]
    },{
        name: "Mohamed",
        age: 35,
        favoriteFoods: ["Pizza", "Orange", "Mermez"]
    },{
        name: "Rayen",
        age: 24,
        favoriteFoods: ["Mkharekh", "Nwasser", "Frommage"]
    },
    {
        name: "Siwar",
        age: 21,
        favoriteFoods: ["Pizza", "Tajine", "Salade Grillé"]
    },
];

// Orchestrate the startup: Connect to DB FIRST, then run your queries & start server
const start = async () => {
    try {
        // 1. Wait for database connection to succeed
        await connectDB(); 
        console.log("Database connected successfully.");
        
        // 2. CRUD Operations can safely run now inside this block
        

        
        // await recherchePersonID("6a1ac3601de75e90a6ad6144");
        // listerPerson()
        
        // 3. Start the Express Server ONLY after a successful DB connection
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, (err) => {
            if (err) {
                console.log(err);
            } else {
                console.log(`The server is running : http://localhost:${PORT}`);
            }
        });

    } catch (err) {
        console.error("Failed to initialize app:", err);
        process.exit(1); // Exit process if DB connection fails
    }
};

// Run the initialization execution wrapper
start();