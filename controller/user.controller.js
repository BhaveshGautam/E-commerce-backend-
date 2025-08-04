const Users = require("../model/user.schema");

const getUser=async(req,res)=>{
    try{
        const{id}=req.user;
        const user=await Users.findById(id);
        res.status(200).json({meassage:"user fetched successfully",user})
    }
    catch(error){
        res.status(400).json({message:error.message})
    }
}

const updateUser=async(req,res)=>{
    try{
        const {id}=req.user;
        const user =await Users.findByIdAndUpdate(id,req.body);
        res.status(200).json({meassage:"user updated successfully",user})

    }
    catch(error){
        res.status(400).json({message:error.message})

    }
}
// add functions for toggle cart and toggle favourites
module.exports={getUser,updateUser}