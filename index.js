const  express=require('express')
const userRoutes=require('./routes/user.routes')
const app=express();
const PORT=process.env.PORT??8000;


app.use(express.json());
app.get('/',(req,res)=>{
    return res.json({status:"server is up and running"})
})
app.use('/user',userRoutes)
app.listen(PORT,()=>{
    console.log(`server is ruuning on PORT ${PORT}`)
})