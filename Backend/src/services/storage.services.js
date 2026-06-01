const ImageKit = require("@imagekit/nodejs")

const client = new ImageKit({
    privateKey:process.env.IMAGE_PRIVATEKEY,

})

async function uploadFile(buffer){
    const result = await client.files.upload({
        file:buffer.toString("base64"),
        fileName:"image.jpg"
    })
    return result;
}
module.exports = uploadFile;