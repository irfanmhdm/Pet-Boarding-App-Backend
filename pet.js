const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://irfanmhdm:irfanmhdm@ac-se39fxg-shard-00-00.1l1lwd0.mongodb.net:27017,ac-se39fxg-shard-00-01.1l1lwd0.mongodb.net:27017,ac-se39fxg-shard-00-02.1l1lwd0.mongodb.net:27017/?ssl=true&replicaSet=atlas-ly15db-shard-0&authSource=admin&appName=Cluster0")
.then(() => {
    console.log("Mongo Connected")
})
.catch((error) => {
    console.log(error)
})

const Pet = mongoose.model("Pet", new mongoose.Schema({

    booking_id: String,
    pet_name: String,
    pet_type: String,
    breed: String,
    age: String,
    weight: String,
    vaccination_status: String,
    owner_name: String,
    owner_phone: String,
    owner_email: String,
    check_in_date: String,
    check_out_date: String,
    kennel_number: String

}))

app.post("/pet_add", async (req, res) => {

    await Pet.create(req.body)
    res.json({ status: "success" })

})

app.post("/pet_view", async (req, res) => {

    const pet = await Pet.find();
    res.json(pet)

})

app.listen(3001, () => {

    console.log("Server Started")

})