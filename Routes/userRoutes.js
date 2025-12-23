const express = require('express');
const router = express.Router();
const users = [];

router.get('/hello', (req, res) => {
    res.send("Hello Mes Amis");
});

router.get('/users', (req, res) => {
    if (users.length === 0) {
        return res.status(404).send('Aucun user');
    }
    res.status(200).send(users);
});


let nextUserId=0;
router.post("/users/add", (req, res) => {
    const newUser={
        id: nextUserId++,
        ...req.body
    }
    users.push(newUser);
    res.status(200).send("Ajout avec succès");
});


router.delete("/users/delete/:idu",(req,res)=>{
    const {idu}=req.params;
    const findUserIndex=users.findIndex((u)=>u.id==idu);
    if (findUserIndex==-1)
       { return res.status(400).send('id introuvable');}
    users.splice(findUserIndex,1);
    res.status(200).send('user est supprimé avec succes!');})

router.patch("/users/Update/:idu",(req,res)=>{
    const {idu}=req.params;
    const userIndex=users.findIndex((u)=>u.id==idu);
    if (userIndex==-1){ return res.status(400).send("user introuvable");}
    users[userIndex]={
        ...users[userIndex],
        ...req.body};
    res.status(200).send("MAJ avec succés!")
    
});

module.exports=router;