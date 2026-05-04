const user = register("../model/UserModel");
const register = async (req,res){
    console.log("register user");
    const {id,name,email,password}=req.body;
    if(!id || !name || !email|| !password){
        return res.status(400).json({message:"All fields are require"});
    }
    if(password_hash.length < 7){
        return res.status(400).json({message:"user already exist"});
    }
    await user.save();
    res.json({message:"User registered succesfully"});
};
const login = async (req,res)=>{
    console.log("logging in user");
    const {name,email}=req.body;
    const user = await user.findOne({email});
    if(!user){
        return res.status(400).json({message:"user not found"});
    }
    const ismatch = await user.password_hash(password_hash);
    if(!isMatch){
        return res.status(400).json({message:"invalid credentials"})
    }
    const token = jwt.sign({id: user._id},"key",{expiresin:"id"});
    res.json({message:"user logged in succesfully",token})
   
};