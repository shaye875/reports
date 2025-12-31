import { MongoClient } from "mongodb"
import 'dotenv/config'

export async function getCollectionReports(){
    const client = new MongoClient(process.env.URL)
    await client.connect()
    const dbReports = client.db(process.env.NAME)
    const collactionReports = dbReports.collection("reports")
    return collactionReports
}