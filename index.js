import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app=express();
const port=3000;
app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static("public"));

//home rout
app.get("/",(req,res)=>{
    res.render("index.ejs",{content:"Jokes will appear here...",selectedNumber:1});
});

app.post("/getjock",async(req,res)=>{
    const key=req.body["area"];
    const jokeNumber=req.body["numbers"];

    console.log(key);
    console.log(jokeNumber);
    try{
        const response=await axios.get(`https://v2.jokeapi.dev/joke/${key}?format=txt&blacklistFlags=nsfw,sexist&type=single&lang=en&amount=${jokeNumber}`);

        const joke=response.data;

        console.log(response.data);
        res.render("index.ejs",{content:joke,selectedNumber:jokeNumber})

    }catch(error){
        console.log(error);
        res.render("index.ejs",{content:"Server error"})
    }
});


app.listen (port, ()=>{
console.log(`getJocks app is running on port ${port}...`);
});