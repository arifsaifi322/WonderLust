const express = require("express");
const mongoose = require("mongoose");
const list = require("./modules/lists.js");
const path = require("path");
var methodOverride = require('method-override');
const ejsMate = require('ejs-mate');


// const List = require("./modules/lists.js");
const app = express();


let mongoUrl = "mongodb://127.0.0.1:27017/AirBnB";

app.engine("ejs",ejsMate);
app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"views/listings"));
app.use(express.static(path.join(__dirname,"public")));
app.use(methodOverride('_method'));
app.use(express.urlencoded({extended : true}));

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


let port = 8080;
app.listen(port,()=>{
    console.log("App's Running on port : ",port);
})


// <---------------------------apis---------------------------->





// get all 
app.get("/list",async(req,res)=>{
    let AllLists = await list.find();
    res.render("home.ejs",{AllLists});
})


// get All (List) : 
app.get ("/list/ol",async(req,res)=>{
    let AllLists = await list.find();
    res.render("list.ejs",{AllLists});
})

 
// Add new post(create)
app.post("/list",async(req,res,next)=>{
    try{
        let {title,description,imageUrl,price,location,country} = req.body;
        
        await list.create({
        title,
        description,
        image : {
            filename : imageUrl,
            url : imageUrl
        },
        price,
        location,
        country
    });

    // let e1 = new list(req.body.listings);
    // await e1.save();

    res.redirect("/list")
    }catch(err){
        next(err);
    }
})



// Error handeling 
app.use((err,req,res,next)=>{
    console.log("This is error  : ",err);
    res.send("Something went Wrong!");
})



// Read by Id (Read)
app.get("/list/:id",async(req,res)=>{
    let {id} = req.params;
    // console.log(id);
    let data = await list.findById(id);
    // await List

    // console.log(data);
    res.render("show.ejs",{data});
})



// Update 
            
app.patch("/list/edit/:id", async(req,res)=>{
    let {id} = req.params;
    // console.log(id);
    let{title,description,imageName,imageUrl,price,location,country} = req.body;
    await list.findById(id);
    await list.updateOne({_id : id},{
        title,
        description,
        image : {
            filename : imageName,
            url : imageUrl
        },
        price,
        location,
        country
        })
    res.redirect("/list");
})

// delete by id
app.delete("/list/delete/:id",async(req,res)=>{
    let {id} = req.params;
    await list.deleteOne({_id : id});
    res.redirect("/list")
})

// <-----------------------links------------------------------->

app.get("/",(req,res)=>{
    // console.log()
    res.send("yeas app is working just fine!")
})



// find and redirect to edit page
app.get("/list/edit/:id",async(q,s)=>{
    let {id} = q.params;
    let data = await list.findById(id);
    // console.log(data);
    s.render("edit.ejs",{data});
})



// redirect to new post
app.get("/list/new/newform",(req,res)=>{
    // console.log("redirecting")
    res.render("new.ejs");
})


// app.get("/list/:id", async (req, res) => {
//     try {
//         let { id } = req.params;

//         // Use findById (short & safe)
//         let data = await List.findById(id);

//         if (!data) {
//             return res.status(404).send("List not found");
//         }

//         res.render("one.ejs", { data });

//     } catch (err) {
//         console.error("Error fetching single list:", err);
//         res.status(500).send("Server Error");
//     }
// });


// app.get("/list/:id", async (req, res) => {
//     try {
//         const id = req.params.id;
//         const list = await list.findById(id);

//         if (!list) {
//             return res.status(404).send("List not found");
//         }

//         // if you want to render an EJS page
//         res.render("show", { list });

//         // or if it's API only:
//         // res.json(list);

//     } catch (err) {
//         console.error("Error:", err);
//         res.status(500).send("Server Error");
//     }
// });


// app.get("/testing",(req,res)=>{
    
//     let l1 = new list ({
//         title : "My new Villa",
//         description : "by the beach",
//         price : 1200,
//         location : "Aicher",
//         country : "India"
//     })
//     l1.save()
//     .then((res)=>{
//         console.log(res)
//     })
//     .catch()
//     console.log(l1);
// })