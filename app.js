let express=require('express');
let app=express();
let path=require('path');
app.set('view engine','ejs');
app.set('views',path.join(__dirname,"views"));

let obj={
    id:1222
}

/*let todo=[
    "coding",
    "go to market",
    "reading book",
    "go to gym",
    "drink water"
]*/
let t1={
    "user Id": 1,
    "id": 1,
    "title": "delectus aut autem",
    "completed": false
}
app.get('/t1',(req,res)=>{
    res.render("index",{t1});
})

/*app.get('/todos',(req,res)=>{
    res.render("index",{todo});
})

app.get('/product/:categ',(req,res)=>{
    console.log(req.params);
    res.render("this is a/product/categ route");
})*/





app.listen(3000,()=>{
    console.log('app is running at port 3000')
})


//http://lo