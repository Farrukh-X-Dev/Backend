let age : number = 20

//UNION,
let count : number | string = '20'

// TUPLE unions + array
let mixed : string[] | number[] = ["hello"]
let mixed2 : (string | number | number)[] = ['hello' , 1 , 'he']


// ALIASES tuples + unions + shortening

type StringOrNum = string | number 
//Primitatives
let mixed3 : StringOrNum = 1

// Object 
type StrObject = {
    name : string
    father_Name : string
}
let obj : StrObject = {
    name : 'Jhon Doe',
    father_Name : 'Jhon Sr'
}

// Interfaces 
interface StrObject2 {
    name : string
    father_Name : string
}
interface NumObject extends StrObject2  {
    ages : number
    heights?: number
}
let obj2  : NumObject = {
    name : 'Jhon Doe',
    father_Name : 'Jhon Sr',
    ages : 10,
}
//narrowing 

let array : number[] = [10 , 10 , 10] 
// let array = 2
let sum = ( value : number[] | number ) : number | string => {
    if(typeof value === 'number'){
        return `No array to sum , the value is ${value}`
    }else{
        return value.reduce((acc , curr) => acc + curr)
    }
}

let result = sum(array)
console.log(result);

