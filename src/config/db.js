const {MongoClient}=require('mongodb');

let db;

const connectDB =async()=>{
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    db = client.db(process.env.DB_NAME);
    console.log('Connected to MongoDB');
}

const getdb=()=> db;

module.exports = { connectDB, getdb };