const express = require("express");
const app = express();

//Middleware de journalistaion
const loggerMiddleware = (req,res, next) => {
    const now = new Date();
    const date = new.toLocaleDateString();
    const time = new.toLocaleDateString();
    console.log(`[$(date) $(time)] $(req.method) $(req.path) $(req.parent)`);
    next()   
};

//Utiliser la middleware dans l' application
app.use('/exercice1', loggerMiddleware);

//Exemple de routes rour tester le middleware
app.get("/",(req,res) =>{
    res.send("Exercice1 !");}
);

app.get("/exercice1",(req,res) =>{
    res.send("un deuxieme API");
})

app.listen(3000,() => {
    console.log("serveur démarré sur le port 3000");
});
