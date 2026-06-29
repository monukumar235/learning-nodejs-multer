import { fileUploadModel } from "../model/fileUploadModel.js"; 

export const uploadFile = async (req,res)=>{
    try {
        if(!req.body){
            res.status(500).send("request body can not be empty..")
        }
        console.log(req.file);
        const data = new fileUploadModel({
            fileName : req.file.originalname,
            filemimeType : req.file.mimetype
        });
        const result =await data.save();
        res.status(200).send({message : "File Uploaded SuccessFully",
            success : true,
            data : result
        });
    } catch (error) {
        res.status(500).json({
            message : "File has not been uploaded..",
            success : false
        })
    }
}

export const fileuploadForm = (req,res)=>{
    try{
        res.render('index',{});
    }catch(error){
        res.send("error",error);
    }
}