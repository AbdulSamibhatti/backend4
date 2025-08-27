const express = require("express");
const app = express();
// Require UUID
const { v4: uuidv4 } = require('uuid');
// Require Method override
const methodOverride = require("method-override");
app.use(methodOverride("_method")); 



const path = require("path");


app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

app.use(express.urlencoded({extended : true}));

let port = 8080;



let posts = [
    {
        id: uuidv4(),
        username: "Abdul sami",
        content: "I love coding"
    },
     {
        id: uuidv4(),
        username: "Abdul Wahab",
        content: "I love Playing"
    },
     {
        id: uuidv4(),
        username: "Abdul Khan",
        content: "I got interenship"
    }
];
// GET request



app.get("/posts",(req,res)=>{
    res.render("index.ejs", {posts});
});


// Post request

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});
app.post("/posts",(req,res)=>{
    let {username, content} = req.body;
    let id = uuidv4();
    posts.push({id,username,content});
    // res.send("Post request working");
    res.redirect("/posts")

});


// GET request with id

app.get("/posts/:id",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p)=>id === p.id);
    res.render("show.ejs",{post});
});



// Patch/PUT

app.patch("/posts/:id",(req,res)=>{
    let {id} = req.params;
    let newContent = req.body.content;
    let post = posts.find((p)=>id === p.id);
    post.content = newContent;
    console.log(post)
    // res.send("Patch request working");
    res.redirect("/posts");
});

// Edit route

app.get("/posts/:id/edit",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p)=>id === p.id);
    res.render("edit.ejs", {post});
});


// Delete Route

app.delete("/posts/:id",(req,res)=>{
    let {id} = req.params;
    
    posts = posts.filter((p)=>id !== p.id);
    res.redirect("/posts");

    

    
    
})


app.listen(port, ()=>{
    console.log(`App listen on port no ${port}`);
})


