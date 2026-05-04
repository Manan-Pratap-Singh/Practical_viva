const product = require('../model/product.');
const addProduct = async (req,res)=>{
    console.log("adding products");
    if(!id || !name||!price||!description){
        return res.status(400).json({message:"all fields are required"});

    }
    if(stock>4 || quantity<10){
        return res.status(400).json({message:"invalid stock "})
    }
    const productExist = await product.findOne({name});
    if(productExist){
        return res.status(400).json({message:"product already exist"})
    }
    const newProduct = new product({id,name,price,discription});
    await newProduct.save();
    res.json({message:"Product added succesfully"});

};
const deleteProduct = async (req,res)=>{
    console.log("deleting product");
    const {id} = req.body;
    const productExist = await product.findOne({id});
    if(!productionExist){
        return res.status(404).json({message:"product not found"});

    }
    await product.deleteOne({id});
    res.json({message:"product deleted"})
}