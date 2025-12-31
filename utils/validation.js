export function isInformation(keys, obj) {
    let count = 0
    for (let keyObj in obj) {
        for (let keyKeys of keys) {
            if (String(keyObj).toLowerCase() === String(keyKeys).toLowerCase()) {
                if (keyObj !== keyKeys) {
                    obj[keyKeys] = obj[keyObj]
                    delete obj[keyObj]
                }
                count += 1
            }
        }
    }
    if (count === keys.length) {
        return true
    }
    return false
}

export function isTypes(objKeysTypes,obj){
    let count = 0
        for(let key in obj){
            if(typeof(obj[key]) === typeof(objKeysTypes[key])){
                count+=1
            }
        }
    if(count === Object.keys(objKeysTypes).length){
        return true
    }
    return false
}
