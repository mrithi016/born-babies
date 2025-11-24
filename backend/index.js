const express=require('express')
const cors=require('cors')
const port=7200
const app=express()
app.use(cors())
app.use(express.json())


const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = "mongodb+srv://mrithika1905051_db_user:mrithi123@cluster0.ipcvn0f.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

   const school=client.db("student").collection("teacher")

   app.post("/update",async(req,res)=>{
    const data=req.body;
    const result=await school.insertOne(data);
    res.send(result);
   })
    
   app.get("/getdata",async(req,res)=>{
    const sdata=school.find()
    const result=await sdata.toArray();
    res.send(result);
   })

   app.get("/getdata/:id",async(req,res)=>{
    const para=req.params.id;
    const obj={_id:new ObjectId(para)}
    const sdata=await school.findOne(obj);
    res.send(sdata);
   })

   app.delete("/delete/:id",async(req,res)=>{
    const para1=req.params.id;
    const obj={_id:new ObjectId(para1)}
    const sdata=await school.deleteOne(obj);
    res.send(sdata);
   })

  app.patch("/editdata/:id",async(req,res)=>{
    const para2=req.params.id;
    const obj={_id:new ObjectId(para2)};
    const data=req.body;
    const editdata={$set:{
        ...data
    }}
    const options={upsert:true}
    const result=await school.updateOne(obj,editdata,options)
    res.send(result)
  })


    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);



app.listen(port,()=>{
  console.log("listenng to port",port)
})