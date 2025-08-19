const mongoose = require("mongoose");
const {type} = require("os");

const listSchema = new mongoose.Schema({
    title : {
        type :String
    },description : {
        type : String
    }, image: {
        filename: {
            type: String,
            default: "listingimage" // or any default filename you want
        },
        url: {
            type: String,
            default: "https://www.pnrrealty.in/admin/include/upload/project/5b4f2c4fdf2b6no-image.jpg",
            set: v => v === "" 
                ? "https://www.pnrrealty.in/admin/include/upload/project/5b4f2c4fdf2b6no-image.jpg"
                : v
        }
    },price : {
        type : Number,
    },location : {
        type : String
    },country : {
        type : String
    }
})

let List = new mongoose.model("List",listSchema);
module.exports = List;