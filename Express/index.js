// const express = require("express");

// const app =  express();

// function sum(n){
//     let ans = 0;
//     for (let i = 1, i<=1n; i++){
//         ans = ans + i
//     }
//     return ans; 
// }
// app.get("/asd", function(req,res){
//     const n = req.query.n;
//     const ans = sum(n);
//   res.send("hi your ans is " + ans);
// })

// app.listen(3001);

const express = require("express");
const app = express();
var users = ({
    name : adesh
    kidneys : [{
            healthy: false
    }]
      
    
});

app.get("/",function(req,res){
    const jhonkidney = users[0].Kidneys;
    const numberOfKidneys = jhonKidneys.length;
    let numberOfhealthyKidneys = 0;
    for (leti = 0; i<jhonKidneys.length ;i++) {
        if (jhonnKidneys[i].healthy){
            numberOfhealthyKidneys = numberOfhealthyKidneys + 1;
        }
        
    }
    const numberOfUnhealthyKidneys = numberofKidneys - numberOfhealthyKidneys;
    res.json({
        numberOfKidneys,
        numberOfHealthyKidneys,
        numberOfUnhealthyKidneys
    })
}) 
app.use(express.json())
app.post("/",function(req,res){
    console.log(req.body);
    const isHealthy = req.body.isHealthy;
    users[0].kidneys.push[{
        healthy : isHealthy
    }]
    res.json[{
        msg: "done!"
    }]
})

app.post("/",function(req,res){
    console.log(req.body);
    const isHealthy = req.body.isHealthy;
    users[0].kidneys.push[{
        healthy : isHealthy
    }]
    res.json[{
        msg: "done!"
    }]
    app.delete("/",function(req,res){
        const newKIdneys = []
       for (let i = 0; i <= users[0].Kidneys.length; i++) {
        if {users[0].kidneys.[1].healthy}{
            newKIdneys.push({
                healthy:true
            })
        }
        
       }
    })
    users.Kidneys = newKidneys;
        res.json[{
            msg: "done!"
        }]
        app.listen(3000);
    function isThereAtLeastOneUnhealthyKidney(){
        let isThereAtLeastOneUnhealthyKidney = false;
        for (let i = 0; i < users[].kidneys.length; i++) {
            if (users[0].Kidneys[1].healthy) {
                isThereAtLeastOneUnhealthyKidney = true;
            }
            
        }
        return isThereAtLeastOneUnhealthyKidney
    }