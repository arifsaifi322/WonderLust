const express = require("express");
const app = express();
const posts = require("./Routes/post.js");
const user = require("./Routes/user.js");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");

const sessionOptions = ({
        secret : "mySecretString",
        resave : false,
        saveUninitialized : true
});



app.use(session(sessionOptions));
app.use(flash());
app.use((req,res,next)=>{
    res.locals.errMsg = req.flash("error");
    res.locals.msg = req.flash("success");
    next();
})

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));



app.get("/register",(req,res)=>{
    let {name = "anonymous"} = req.query;
    req.session.name = name;

    if(req.session.name == "anonymous"){
        req.flash("error","user not registered!");
    }else{
        req.flash("success","user registered sucessfully!");
    }
    res.redirect("/hello");
})

app.get("/hello",(req,res)=>{
    res.render("flash.ejs",{name : req.session.name});
})




// 2

// app.get("/reqCount",(req,res)=>{
    
//     if (req.session.count) {
//         req.session.count ++ ;
//     }else{
//             req.session.count = 1;
//     }
//     res.send(`your request count is ${req.session.count}`);
// })



// 1


// app.get("/test",(req,res)=>{
//     res.send("working...")
// })

let port = 3000
app.listen(port,(req,res)=>{
    console.log("App running : ",port);
})

