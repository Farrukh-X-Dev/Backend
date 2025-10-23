//Generics

let hello: string = 'Hello world'
let number: number = 10
let obj: { name: string, age: number } = { name: 'Jhon', age: 20 }

function Wrap<T>(arg: T): T[] {
    return [arg]
}
let array = Wrap<string>(hello)
let array2 = Wrap<number>(number)
let array3 = Wrap<object>(obj)
//  console.log(array , array2 , array3);

//Generics + interfaces

interface CheckCar {
    length: number
}

let car: string = 'Ferrari'
let NameLength = <T extends CheckCar>(arg: T): number => {
    return arg.length
}
let carLength = NameLength<string>(car)
// console.log(carLength);


//Generics + interfaces + Api + Try Catch + error handling

interface ApiResponse {
    id: number,
    title: string,
    price: number,
    description: string,
    rating: {
        rate: number
        count: number
    }
}

let fetchApi = async<T>(url: string): Promise<T> => {
    try{
        let response = await fetch(url)
        let res: T = await response.json()
        return res
    }catch(error){
        console.log('got error' , error);
        
    }
}
fetchApi<ApiResponse[]>('https://fakestoreapi.com/products/')
    .then((data) => {
        // console.log('Promise Fulfiled ', data.map((elem) => elem.rating.count));
    })

// enum 
enum Author {
    FOUNDER = 'Farrukh',
    CO_FOUNDER = 'Rehman'
}
let welcome = (name : Author) => {
    return console.log(name);
}
welcome(Author.FOUNDER)