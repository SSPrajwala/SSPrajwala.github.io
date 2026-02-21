// //same value willbe returned

// const products = ["Desktop","Laptop","Mouse","Keyboard","Printer"]
// const newArray = products.map((value)=>{
//     return value
// })
// console.log(newArray)


// Modified value is returned
// const numebers = [5,7,3,2]
// const newArray = numebers.map((value=>{
//     return value + 2
// }))
// console.log(newArray)

// //same value but after filter is returned
// const numbers = [5,7,3,2]
// const newArray = numbers.filter((value)=>{
//     return value > 3

// })
// console.log(newArray)

//first matching  value is returned
const rollnumber = [35,37,33,22]
const result = rollnumber.find((value)=>{
    return value === 35

})
console.log(result)