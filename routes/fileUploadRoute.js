import express from 'express';
import { uploadFile,fileuploadForm } from '../controller/fileUploadController.js';
import upload from '../middleware/fileUploadMiddleware.js';

const route = express.Router();

route.post("/upload",upload.single("myFile"),uploadFile);
route.get("/",fileuploadForm);


export default route