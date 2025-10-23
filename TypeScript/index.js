var age = 20;
//UNION,
var count = '20';
// TUPLE unions + array
var mixed = ["hello"];
var mixed2 = ['hello', 1, 'he'];
//Primitatives
var mixed3 = 1;
var obj = {
    name: 'Jhon Doe',
    father_Name: 'Jhon Sr'
};
var obj2 = {
    name: 'Jhon Doe',
    father_Name: 'Jhon Sr',
    ages: 10,
};
//narrowing 
// let array : number[] = [10 , 10 , 10] 
var array = 2;
var sum = function (value) {
    if (typeof value === 'number') {
        return "No array to sum , the value is ".concat(value);
    }
    else {
        return value.reduce(function (acc, curr) { return acc + curr; });
    }
};
var result = sum(array);
console.log(result);
