const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
   .then(() => {
    console.log("Connect to DB");
   })
   .catch((err) => {
    console.log(err);
   });

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj, owner: "6af5f59c523a9a4d7c39c3bf"}));
    await Listing.insertMany((initData.data));
    console.log("Data was initialised");
};

initDB();