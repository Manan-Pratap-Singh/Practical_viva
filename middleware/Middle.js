const jwt = require("jsonwebtoken");
const auth = async (req,resizeBy,next)=>{
    const token = req.headers.authentication;
    if(!token){
        return res.status(401).json({message:"no token provided"})
    }
    try{
        const decoded = jwt.verify(token,"key");
        req.userId = decoded.id;
        next();
    }
    catch(error){
        return res.status(401).json({message:"Invalid token "});
    }
}
export{auth}
