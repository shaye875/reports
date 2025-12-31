import { isInformation,isTypes } from "../utils/validation.js"
import { insertOne } from "./qeries.js"

export async function checkIfWriteReport(report){
    const keys = ["fieldCode","location","threatLevel","description","confirmed"]
    const ifInformation = isInformation(keys,report)
    if(ifInformation === false){
        return {"false":"missing information"}
    }
    const typeKeys = {"fieldCode":"","location":"","threatLevel":1,"description":"","confirmed":true}
    const ifTypes = isTypes(typeKeys,report)
    if(ifTypes === false){
        return {"false":"one or more types not good"}
    }
    const result = await insertOne({
        fieldCode:report.fieldCode,
        location:report.location,
        threatLevel:report.threatLevel,
        description:report.description,
        timestamp:new Date(),
        confirmed:report.confirmed
    })
    return result
}