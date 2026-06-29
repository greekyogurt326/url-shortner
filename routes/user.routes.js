const express=require('express')
const router=express.Router();
const jwt=require('jsonwebtoken')
const { signUpPostRequestBodySchema,loginPostRequestBodySchema } = require('../validations/request.validation')
const {hashedPasswordWithSalt}=require('../utils/hash')
const {getUserByEmail}=require('../services/user.services')



router.post('/signup',async(req,res)=>{
    const validationResult=await signUpPostRequestBodySchema.safeParseAsync(req.body);
    if(validationResult.error){
        return res.status(400).json({error:validationResult.error.message})
    }
    
    const {firstname,lastname,email,password}=validationResult.data;
    
    const existingUser=getUserByEmail(email);
    
    if(existingUser) return res.status(400).status({message:'already a user'})

    
    
    const {salt,password:hashedPassword}=hashedPasswordWithSalt(password)
    
    
    const [user]=await db.insert(userTable).values({
        firstname,
        lastname,
        email,
        password:hashedPassword,
        salt

    }).returning({id:userTable.id})

    return res.status(201).json({data:{userId:user.id}})
})

router.post('/login',async(req,res)=>{
    const validationResult=await loginPostRequestBodySchema.safeParseAsync(req.boy)
    if(validationResult.error){
        return res.status(400).json({error:validationResult.error})
    }
    const {email,password}=validationResult;
    const user=await getUserByEmail(email);
    if(!user) return res.status(404).json({message:`user with email ${email} doesnt exists` });

    const {password:hashedPassword}=hashedPasswordWithSalt(password,user.salt)
    if(user.password!==password) return res.status(400).status({error:'password doesnt mathch'})
    const token=jwt.sign({id:user.id},process.env.JWT_SECRET)
    return res.json({token})

    
})
module.exports=router