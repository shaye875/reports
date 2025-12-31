import { ObjectId } from "mongodb"
import { getCollectionReports } from "../data/dbReports.js"

const collectionReports = await getCollectionReports()

export async function insertOne(report){
    const result = await collectionReports.insertOne(report)
    return result
}

export async function selectByThreatLeve(min){
    const result = await collectionReports.find({"threatLevel":{$gte:min}}).toArray()
    return result
}

export async function updateConfirmed(id){
    const result = await collectionReports.updateOne({_id:new ObjectId(id)},{$set:{"confirmed":true}})
    return result
}

export async function deleteById(id){
    const result = await collectionReports.deleteOne({_id:new ObjectId(id)})
    return result
}

export async function selectById(id){
    const result = await collectionReports.findOne({_id:new ObjectId(id)})
    return result
}

export async function selectByEgent(egent){
    const result = await collectionReports.find({fieldCode:egent}).toArray()
    return result
}