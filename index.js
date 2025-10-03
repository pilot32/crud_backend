const express = require("express");
const app = express();

app.use(express.json());

app.use(express.urlencoded({
    extended:true
}))
    const personData = [];
const port = 3000;
app.listen(port,()=>{
    console.log(`server is running on ${port}`);
});
//POST API for  gettiong the data 
//---------------------------------------POST API-----------------------------------------------------


app.post("/api/add_person", (req, res) => {
    console.log("Request body:", req.body);
    const pdata = {
        "id": personData.length + 1,
        "pname": req.body.name,
        "page": req.body.age,
        "pgender": req.body.gender,
    };
    personData.push(pdata);
    console.log("Current person data:", personData);
    res.status(200).send({
        "status_code": 200,
        "message": "Person data added successfully",
        "person": pdata
    });
})
// GET API for getting the data 
//---------------------------------------GET API-----------------------------------------------------


app.get("/api/get_person",(req,res)=>{
    if(personData.length>0){
        res.status(200).send({
            'status_code': 200,
            'person': personData,

        })
    }
    else{
        res.status(200).send({
            'status_code': 200,
            'person': [],

        })
    }
});