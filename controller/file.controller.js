
const path = require("path");
const FileModel = require('../model/file.model')
const fs = require("fs")


const createFile= async (req ,res)=>{
    try{
        const file = (req.file)
        const payload ={
            path:(file.destination + file.filename),
            filename:req.body.filename,
            size:file.size,
            type:file.mimetype.split('/')[0],
        }
        console.log(payload)
        const newFile = await FileModel.create(payload)
        res.status(200).json({message:"file uploaded sucessfully"})
    }
    catch(err)
    {
        res.status(500).json({message:err})
    }
}

const fetchFile = async (req , res)=>{
    const file = await FileModel.find()
    res.status(200).json(file)
}

const deleteFile=async(req ,res)=>{
 try{
    const { id }=req.params
    const file = await FileModel.findByIdAndDelete(id)
    
    if(!file)
        return res.status(404).json({message:"file doesnot exist"})
        fs.unlinkSync(file.path)
        res.status(200).json(file)
 }
 catch(err)
 {
    res.status(500).json(err)
 }
}

const downloadFile =async(req ,res)=>{
    try{
        const {id} = req.params
        const file = await FileModel.findById(id)

        if(!file)
            return res.status(404).json({message:'File not found'})
        
        const root = process.cwd()
        const filePath = path.join(root , file.path)

        res.setHeader('Content_Disposition' ,`attachment ; filename="${file.filename}"`)

        res.sendFile(filePath , (err)=>{
            if(err)
            {
                res.status(404).json({message:'file not found'})
            }
        })
    }
    catch(err)
    {
        res.status(500).json(err)
    }
}

module.exports ={
    createFile,
    fetchFile,
    deleteFile,
    downloadFile
}