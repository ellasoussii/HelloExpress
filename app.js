const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const userRouter=require("./Routes/userRoutes");

app.use(userRouter)
app.listen(PORT, () => {
    console.log(`Serveur sur le port ${PORT}`);
});