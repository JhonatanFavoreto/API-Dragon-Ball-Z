import express from "express";
import dotenv from "dotenv";
import personagesRoutes from "./src/routes/personagensRoutes.js"

const app = express();

app.use(express.json());

dotenv.config();
const serverPort = process.env.PORT || 3001;

app.get("/", (req, res) => {
    res.send("GOKUUUUUUUUUUUUUUUUU");
});

app.use("/personagens", personagesRoutes)

app.listen(serverPort, () => {
    console.log(`🟠 O servidor do GOKU está rodando em: http://localhost:${serverPort}`);
})