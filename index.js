// function outer() {
//     let x = "hello"
//
//     return function inner() {
//         let name = "John"
//         console.log(x + " " + name)
//     }
// }
// let fn = outer()
// fn()


//2

// let user = {
//     name : "John",
//     address: {
//         city : "Tashkent",
//     }
// }
// let copy = {...user}
// console.log(copy.address)
// copy.address.city = "Samarkand"

//3

// let obj = {
//     a: 1,
//     b: { c: 2 }
// }
//
// let copy = JSON.parse(JSON.stringify(obj))
// obj.b.c = 1000
// console.log(obj.b.c)


//4
//
//
// let a = [1, 2];
// let b = [3, 4];
// let javobi = [...a , ...b]
// console.log(javobi);

//5

// function sum(...a){
//         return a.reduce((a, sum)=>a + sum)
// }
//
// console.log(sum(1,2,3,4))

//homework

//3

// function createMultiplier(n) {
//     return function(x) {
//         return x * n
//     }
// }
//
// let double = createMultiplier(2)
// let triple = createMultiplier(3)
//
// console.log(double(5))
// console.log(triple(5))


//4

//
// let user = {
//     name: "ali",
//     skills: ["js", "html"]
// }
// let copy = {
//     skills: [...user.skills]
// }
// copy.skills.push("css")
//
// console.log(user.skills)

//5
//
// let obj = {
//     a: 1,
//     b: { c: 2 }
// }
// let copy = { ...obj}
//
// copy.b = {...obj.b}
// copy.b.c = 123
//
// console.log(obj.b.c)

//6
// let data = {
//     users: [
//         { name: "Ali" },
//         { name: "Vali" }
//     ]
// }
// let copy = { ...data }
//
// copy.users = [...data.users]
// copy.users[0] = { ...data.users[0] }
// copy.users[1] = { ...data.users[1] }
// copy.users[0].name = "Test"
//
// console.log(data.users[0].name)


//7


// let a = { name: "ali" }
// let b = { age: 25 }
// let result = { ...a, ...b }
// console.log(result)


//8


// let arr = [1,2,3]
// let newArr = [...arr, 4]
// console.log(newArr)


//9
// let user =  {
//     name: "ali",
//     address: {
//         city: "Tashkent"
//     }
// }
//
// let copy =  {...user}
// copy.address = {...user.address}
// copy.address.city = "qashqadaryo"
// console.log(user.address.city)

//10
//idk

//11
// let user = {
//     name: 'John Doe',
//     age: 25,
//     city: 'Tashkent'
// }
// let {name, ...rest} = user
// console.log(name)
// console.log(rest)


//12
function removeFirst(...nums) {
    let jami = nums.slice(1)
    return jami
}

console.log(removeFirst(1,2,3,4))