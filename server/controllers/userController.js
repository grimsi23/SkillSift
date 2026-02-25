const User = require("../models/User");

exports.getDashboard = async(req,res) => {
    try{
        const user = await User.findById(req.user.id).select("-password");

        res.json({
            success: true,
            data: user,
        });
    }catch(error){
        res.json({
            success: false,
            message: error.message,
        })
    }
}