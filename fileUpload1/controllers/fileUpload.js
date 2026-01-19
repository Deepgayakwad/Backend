const File = require("..models/File");
const cloudinary = require("cloudinary").v2;


// localfileupload -> handler function
// we uploading the file into server


exports.localFileUpload = async(req,res) =>{
        try{
              // fetch the file  from request 
              const file = req.files.file;
              console.log("fiel aa gayi hai",file);


              // create path for server to store the file 
              let path = __dirname + "/files/" + Data.now() + `.${file.name.split('.')[1]}`;
                //  __dirname gives the path of current working directory
              console.log("path->",path);

               // moving the file into this path
              file.mv(path,(err) =>{
                   console.log(err);
              });

               // create a successful responce
              res.json({
                 success:true,
                 message:"local file uploaded successfully",
              })
        }
        catch(error){
             console.log(error);
        }
}


function isFileTypeSupported(type,supportedTypes){
     return supportedTypes.inclues(type);
}

async function uploadFileToCloudinary(file,folder){
      const options = {folder};
        options.resource_type = "auto";    // IMP line for file upload
       return await cloudinary.uploader.upload(file.tempFilePath,options);
}

// image upload ka handler
exports.imageUpload = async(req,res)=>{
       try{
              // data fetch 
              const {name,tags,email} = req.body;
              console.log(name,tags,email);

              const file = req.files.imageFile;
              console.log(file); 


              // validation 
              const supportedTypes = ["jpg","jpeg","png"];
              const fileType = file.name.split('.')[1].toLowerCase();

              if(!isFileTypeSupported(fileType,supportedTypes)){
                   return res.status(400).json({
                       success:false,
                       message:"file format is not supported",
                   })
              }

              //  file format supported hai then cloundinary pe upload karna hai
            
                const responce = await uploadFileToCloudinary(file,"codehelp");
                console.log(responce);

                //db me entry save karni hai
                const fileData = await File.create({
                    name,
                    tags,
                    email,
                    imageUrl:responce.secure_url,
                })

               res.json({
                     success:true,
                     imageUrl:responce.secure_url,
                     message:"image successfully uploaded",
                    
               })


       }
       catch(error){
            console.log(error);
            res.status(400).json({
               success:false,
               message:"something went wrong",
            });
       }
}


// video upload ka handler
exports.videoUpload = async (req,res) =>{
     try{
           // data fetch 
              const {name,tags,email} = req.body;
              console.log(name,tags,email);

                 // videoFile is key when video file is send 
              const file = req.files.videoFile;

               // validation 
              const supportedTypes = ["mp4","mov"];
              const fileType = file.name.split('.')[1].toLowerCase();

              console.log("file Type",fileType);

              if(!isFileTypeSupported(fileType,supportedTypes)){
                   return res.status(400).json({
                       success:false,
                       message:"file format is not supported",
                   })
              }


              //  file format supported hai then cloundinary pe upload karna hai
               console.log("uploaded to codehelp");
                const responce = await uploadFileToCloudinary(file,"codehelp");
                console.log(responce);


                //db me entry save karni hai
                const fileData = await File.create({
                    name,
                    tags,
                    email,
                    imageUrl:responce.secure_url,
                })

               res.json({
                     success:true,
                     imageUrl:responce.secure_url,
                     message:"video successfully uploaded",
                    
               })
     }
     catch(error){
            res.status(400).json({
                success:false,
                message:"something went wrong",
            })
     }
}


exports.imageSizeReducer = async (req,res)=>{
         try{

               // data fetch 
              const {name,tags,email} = req.body;
              console.log(name,tags,email);

                 // videoFile is key when video file is send 
              const file = req.files.videoFile;

               // validation 
              const supportedTypes = ["mp4","mov"];
              const fileType = file.name.split('.')[1].toLowerCase();

              console.log("file Type",fileType);

              if(!isFileTypeSupported(fileType,supportedTypes)){
                   return res.status(400).json({
                       success:false,
                       message:"file format is not supported",
                   })
              }


              //  file format supported hai then cloundinary pe upload karna hai
               console.log("uploaded to codehelp");
                const responce = await uploadFileToCloudinary(file,"codehelp");
                console.log(responce);


                //db me entry save karni hai
                const fileData = await File.create({
                    name,
                    tags,
                    email,
                    imageUrl:responce.secure_url,
                })

               res.json({
                     success:true,
                     imageUrl:responce.secure_url,
                     message:"video successfully uploaded",
                    
               })

         }
         catch(error){
               res.status(400).json({
                success:false,
                message:"something went wrong",
            })
         }
}





