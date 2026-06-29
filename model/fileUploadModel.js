import mongoose from "mongoose";


const fileUploadSchema = new mongoose.Schema({
    fileName : String,
    filemimeType : String
});

export const fileUploadModel = mongoose.model('files',fileUploadSchema);