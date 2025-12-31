import { checkIfWriteReport } from './post.js'
import { selectByThreatLeve,updateConfirmed,deleteById,selectById,selectByEgent} from './qeries.js'
import express from 'express'

export const reports = express()

reports.post("/",async(req,res)=>{
  
  const body = req.body
  const result = await checkIfWriteReport(body)
  console.log(result);
  for(let key in result){
    if(key === "false"){
        if(result[key] === "missing information"){
            res.status(409)
            res.json(result)
        }else{
            res.status(401)
            res.json(result)
        }
    }
    res.json(result.insertedId)
  }
})

reports.get("/high",async(req,res)=>{
   const result = await selectByThreatLeve(3)
   res.json(result)
})

reports.get("/:id",async(req,res)=>{
    const {id} = req.params
    const result = await selectById(id)
    res.json(result)
})

reports.get("/agent/:fieldCode",async(req,res)=>{
    const {fieldCode} = req.params
    const result = await selectByEgent(fieldCode)
    res.json(result)
})

reports.put("/:id",async(req,res)=>{
    const {id} = req.params
    const result = await updateConfirmed(id)
    res.json(result)
})

reports.delete("/:id",async(req,res)=>{
    const {id} = req.params
    const result = await deleteById(id)
    res.json(result)
})