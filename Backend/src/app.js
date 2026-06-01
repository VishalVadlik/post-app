const express = require("express");
const postModel = require("./model/post.model");
const uploadFile = require("./services/storage.services")
const cors = require("cors")
const multer = require("multer");
const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() })

app.post("/create-post", upload.single("image"), async (req, res) => {
    // console.log(req.body)
    // // for checking purpose
    // console.log(req.file)

    const result = await uploadFile(req.file.buffer)
    console.log(result)  //upload img in imgkit 

    const post = await postModel.create({
        image:result.url,
        caption:req.body.caption
    })

    return res.status(201).json({
        message: "post created succesfully",
        post
    })
})

app.get("/posts", async (req, res) => {
    const post = await postModel.find()

    return res.status(200).json({
        message: "post fetch succesfully ",
        post
    })
})

app.delete("/post/:id", async (req, res) => {

    const post = await postModel.findByIdAndDelete(req.params.id)

    return res.status(200).json({
        message: "Post deleted successfully",
        post
    })

})
app.patch("/post/:id", upload.single("image"), async (req, res) => {

    const id = req.params.id
    const caption = req.body.caption

    const result = await uploadFile(req.file.buffer)

    await postModel.findOneAndUpdate({ _id: id }, { caption: caption, image: result.url })

    res.status(200).json({
        message: "post updated successfully"
       
    })

})


module.exports = app;