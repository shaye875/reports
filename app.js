import express from 'express'
import { reports } from './report/router.js'

const app = express()

app.use(express.json())

app.use("/reports",reports)

app.listen(3000,()=>{
    console.log("server run");
})