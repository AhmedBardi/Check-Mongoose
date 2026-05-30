


const Person = require("./models/Person")


//create a document dans la collection Person
const createPerson = async(newPerson)=>{
    try {
        const personToAdd = new Person(newPerson);
        await personToAdd.save(); //creation dans la BD
        console.log("Person created successfully", personToAdd)

    } catch (error) {
        console.log(error)
    }
}
// insert plusieurs

// insert people
const insertPeople = async(arr)=>{
    try {
        const peopleToInsert = await Person.insertMany(arr);
        console.log("People inserted", peopleToInsert)
    } catch (error) {
        console.log(error)
    }
}


// READ !
// Recherche avec id :
const recherchePersonID = async(id)=>{
    try {
        const personToFind = await Person.findById(id)
        console.log("Person found..", personToFind )

    } catch (error) {
        console.log(error)
    }
}

const listerPerson = async() =>{
    try {
        const list = await Person.find()
        console.log("Liste des personnes", list)
    } catch (error) {
        console.log(error)
    }
}


// Update
const miseAjour = async(id, age) =>{
    try {
        const personToUpdate = await Person.findByIdAndUpdate(id, 
            {$set:{age:age}},
            {new:true},
         );
         console.log("mise à jour éffectuée!")
    } catch (error) {
        console.log(error)
    }
}

// Delete 
const supOne = async(id)=>{
    try {
        const personToDel = await Person.findByIdAndDelete(id)
        console.log("Deleted successfully!!!", personToDel)
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    createPerson, insertPeople, recherchePersonID, listerPerson, miseAjour, supOne
}