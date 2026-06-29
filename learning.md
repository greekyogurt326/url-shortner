npm init -y
npm i @types/node @types/express@4.x -D
npm i express@4.x

setting up the server
const  express=require('express')
const app=express();
const PORT=process.env.PORT??8000;
app.get('/',(req,res)=>{
    return res.json({status:"server is up and running"})

})
app.listen(PORT,()=>{
    console.log(`server is ruuning on PORT ${PORT}`)
})

setting up a script
"scripts": {
    "dev": "node --watch index"
  },
  npm run dev

//he used docker but i am gonna use supabase 

//setting drizzle
npm i drizzle-orm@rc pg dotenv
npm i -D drizzle-kit@rc tsx @types/pg

create a db folder and a file and do this 
require('dotenv').config()
const { drizzle } =require( 'drizzle-orm/node-postgres');
const db = drizzle(process.env.DATABASE_URL);
module.exports=db