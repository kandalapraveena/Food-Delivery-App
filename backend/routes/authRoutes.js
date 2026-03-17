const express = require("express");
const router = express.Router();

const bcrypt = require("bcryptjs");
const User = require("../models/User");


// Register
router.post("/register", async (req,res)=>{

const {name,email,password} = req.body;

const hashPassword = await bcrypt.hash(password,10);

const user = new User({
name,
email,
password:hashPassword
});

await user.save();

res.json({msg:"Registered Successfully"});

});


// Login
router.post("/login", async (req,res)=>{

const {email,password} = req.body;

const user = await User.findOne({email});

if(!user){
return res.json({msg:"User not found"});
}

const match = await bcrypt.compare(password,user.password);

if(!match){
return res.json({msg:"Wrong password"});
}

res.json({msg:"Login success"});

});


module.exports = router;