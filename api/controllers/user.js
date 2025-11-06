const User = require("../models/User");

const getUsers =async(req,res) => {
    const user =await User.findAll()
    res.json(user);
}

module.exports ={
    getUsers
};