// require("dotenv").config();

// const mongoose = require("mongoose");
// const Listing=require("../models/listing.js");
// const initData=require("./data.js");

// main()
// .then(()=>{
//     console.log("connection successful");
// })
// .catch((err)=>{
//     console.log(err);
// })

// async function main(){
//     await mongoose.connect(process.env.ATLASDB_URL);
// }

// const initDB=async()=>{
//     await Listing.deleteMany({});
//     initData.data= initData.data.map((obj)=>({...obj,owner:"66d60a914c46ba5f36244cb4"}));
//     await Listing.insertMany(initData.data);
//     console.log("data was initialized");
// }

// initDB();


require("dotenv").config();

const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const initData = require("./data.js");

async function main() {
    await mongoose.connect(process.env.ATLASDB_URL);
    console.log("Connection successful");

    await Listing.deleteMany({});

    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: "66d60a914c46ba5f36244cb4"
    }));

    await Listing.insertMany(initData.data);

    console.log("Data was initialized");

    await mongoose.connection.close();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
