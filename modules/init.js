const mongoose = require("mongoose");
// const {type} = require("os");
const initData = require("./DATA.js");
const list = require("./lists.js");

let mongoUrl = "mongodb://127.0.0.1:27017/AirBnB";

main()
.then((res)=>{
    console.log("Connection Sucessfull")
})
.catch((err)=>{
    console.log(err);
})
async function main(){
    await mongoose.connect(mongoUrl);
}

const initDB = async()=>{

    // to restart the data in database
    // await list.deleteMany({});
    
    await list.insertMany(initData.data);
    console.log("Data Was initialized !");
};

initDB();
