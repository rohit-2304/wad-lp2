const { MongoClient } = require("mongodb");


const url = "mongodb://127.0.0.1:27017";

client = new MongoClient(url);

let db;

async function connectDb(){
    await client.connect();
    db = client.db("Music");
    console.log("db connected");
}

function getdb(){
    return db;
}

module.exports = {connectDb, getdb};