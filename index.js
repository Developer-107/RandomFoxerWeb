import express from "express";
import axios from "axios";

const app = express();
const port = 3000;

app.use(express.static("public"));


app.get("/", async (req, res) => {
    const response = await axios.get("https://randomfox.ca/floof/");
    const img = response.data.image;
    console.log(img);
    res.render("index.ejs", {
        img: img,
    })
})


app.listen(port, () => {
    console.log("Server started on port", port);
})