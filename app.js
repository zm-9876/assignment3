// Global Scope 


var firstVar = "Global Var"
let firstLet = "Global Let"
const firstConst = "Global Const"
console.log(firstVar)
console.log(firstLet)
console.log(firstConst)
// We Can Easily Access Varibales That Are Declared Globally to anywhere


// Function Scope 


function secondScope() {
var secondVar = "Function Var"
let secondLet = "Function Let"
const secondConst = "Function Const"
}
secondScope()
console.log(secondVar)
console.log(secondLet)
console.log(secondConst)
// Function scope variables can only works inside the function, not outside the function.


// Block Scope


if (true) {
var thirdVar = "Block Var"
let thirdLet = "Block Let"
const thirdConst = "Block Const"
}
console.log(thirdVar)
console.log(thirdLet)
 console.log(thirdConst)
// Block scope variables can only works inside the block statement, not outside the statement.
// Explaination:
// var is global scoped or function scoped, but not block scoped.
// let is global scoped, function scoped, and block scoped.
// const is global scoped, function scoped, and block scoped, but cannot be reassigned.


// Hoisting with var: 


console.log(name)
var name = "Zain ul Abideen"
// Output: Undefiend


// Hoisting with let and const: 


console.log(age);
let age = 27;
console.log(city);
const city = "Karachi";
ReferenceError
// You get a ReferenceError because the variable is not ready yet.


// Re-declaration:


Var 
var name = "Muhammad Ibrahim"
var name = "Zain ul Abideen"
console.log(name);

Let 
let age = 20;
let age = 27;
console.log(age)
// SyntaxError: Identifier 'age' has already been declared

Const 
const city = "Lahore"
const city = "Karachi"
console.log(city)
// SyntaxError: Identifier 'city' has already been declared
// Explaination: var allows re-declaration, but let and const do not.


// Re-assignment:


Var 

var name = "Zain ul"
name = "Abideen"
console.log(name)
// Output: Zain ul Abideen

Let

let age = 20
age = 17
console.log(age)
Output: 17

Const

const city = "Lahore"
city = "Karachi"
console.log(city)
// Output: TypeError: Assignment to constant variable.
// Explaination: var and let can be reassigned, but const cannot


// Temporal Dead Zone (TDZ):


{
    console.log(age)
    let age = 17
}
// Output: ReferenceError: Cannot access 'age' before initialization

{
    console.log(city)
    const city = "Karachi"
}
// Output: ReferenceError: Cannot access 'city' before initialization
// Explaination: let and const variables are known by JavaScript, but they are not active yet until the declaration line runs. TDZ means the variable exists, but cannot be used yet.


// When to use var, let, and const: 


const name = "Zain ul Abideen"
const total = 500
let marksGet = 273
let percentage = (marksGet / total) * 100;
let grade;
var result;
if (percentage >= 80) {
    grade = "A+";
} else if (percentage >= 70) {
    grade = "A";
} else if (percentage >= 60) {
    grade = "B";
} else if (percentage >= 50) {
    grade = "C";
} else {
    grade = "Fail"
}
if (percentage >= 50) {
    result = "PASS"
} else {
    result = "FAIL"
}
console.log("Student Name:" + name)
console.log("Total Marks:" + total)
console.log("Obtained Marks:" + marksGet)
console.log("Percentage:" + percentage + "%")
console.log("Result:" + result)

// Output: 
// Student Name:Zain ul Abideen
// Total Marks:500
// Obtained Marks:273
// Percentage:54.6%
// Result:PASS
// Explaination: Using all type of variables at once


// String Interpolation:


const fistName = "Zain ul"
const lastName = "Abideen"
const fullName = `${fistName} ${lastName}`
console.log(fullName)
// Output: Zain ul Abideen

// Multi-line Strings: 


const shopName = "Buraq Foods"
const shopAddress = `Shop No. 7
Street 2
Karachi, Pakistan
`;
console.log(shopName);
console.log(shopAddress);

// Output:Buraq Foods
// Shop No. 7
// Street 2
// Karachi, Pakistan



// Simple Expressions: 


const number1 = 25
const number2 = 25
const sumFigure = `${number1 + number2}`
console.log(sumFigure)
// Output: 50


// Function Calls: 


function add(a, b) {
  return a + b;
}
console.log(`The sum is ${add(10, 40)}`);
// Output: The sum is 50


// Creating a Tagged Template: 


function greets(strings){
console.log(strings)
}
greets`Hey there, Welcome`
output: ["Hey there, Welcome"]


// Formatting: 


function makeUpper(strings) {
  console.log(strings[0].toUpperCase());
}
makeUpper`hello javascript`;
// Output: HELLO JAVASCRIPT


// Conditional Logic: 


const currentHour = 15;
const message = `Good ${currentHour < 12 ? "Morning" : "Afternoon"}`;
console.log(message);
// Output: Good Afternoon

// Loops within Template Literals: 


let shopList = ["Mobile", "Laptop", "Computer", "Xbox", "Play Station"]
let htmlList = `<ul>${shopList.map(function(item){
    return `<li>${item}</li>`;
}).join("")}</ul>`
console.log(htmlList)


// Escaping Backticks:


let check = `This is a backtick character: \``;
console.log(check);


// Nested Template Literals: 


let studentName = "Zain";
let subject = "JavaScript";
let marks = 90;
let resultCard = `
<div>
  <h2>Student Result</h2>
  ${`
    <p>Name: ${studentName}</p>
    <p>Subject: ${subject}</p>
    ${`
      <p>Marks: ${marks}</p>
      <p>Status: ${marks >= 50 ? "Pass" : "Fail"}</p>
    `}
  `}
</div>
`;
console.log(resultCard);


// Simple Condition: 


let age = 13;
let canVote = age >= 18 ? "Yes" : "No";
console.log(canVote);


// Even or Odd:


let number = 11;
let evenOrOdd = number % 2 === 0 ? "Even" : "Odd";
console.log(evenOrOdd);


// Grade Evaluation:


let score = 7
let grade = score >= 90 ? "A+" :
score >= 80 ? "A" :
score >= 70 ? "B+" :
score >= 60 ? "B" :
score >= 50 ? "C" : "F"
console.log(grade)


// Login Status:


let loggedIn = false
let statusMessage = loggedIn === true ? "Welcome Back" : "Please Login"
console.log(statusMessage)


// Discount Eligibility:


let isMember = true
let purchaseAmmount = 5499
let discount = isMember === true && purchaseAmmount > 100 ? purchaseAmmount * 0.10 : 0
console.log(discount)


// Determine Max Value:


function maxValue(a, b){
    return a > b ? a : b
}
let result = maxValue(50,70)
console.log(result)


// Greeting Message:


function greet (name){
    return name ? "Hello, " + name + "!" : "Hello, Guest"
}
console.log(greet("Daniyal"))
console.log(greet(""))
console.log(greet())


// Mapping Values:


let numbers = [10, 20, 30, 40, 50]
let newNumber = numbers.map(function (numbers) {
    return numbers % 2 === 0 ? numbers * 2 : number * 3
})
console.log(newNumber)


// Filtering Values:


let subs = ["Cat", "Sheep", "Horse", "Hen", "Monkey", "Deer", "Ostrich", "Kiwi", "Dog"]
let filterWords = subs.filter(function(subs){
    return subs.length > 3 ? true : false
})
console.log(filterWords)


// Copying an Array:


let originalArray = [10, 20, 30, 40, 50]
let copiedArray = [...originalArray]
console.log(originalArray)
console.log(copiedArray)
console.log(originalArray === copiedArray)


// Merging Arrays:


let arr1 = [10, 20, 30, 40, 50]
let arr2 = [60, 70, 80, 90, 100]
let mixArray = [...arr1, ...arr2]
console.log(mixArray)


// Adding Elements to an Array:


let prevNumbers = [30, 40, 50, 60]
let updateNumbers = [10, 20, ...prevNumbers, 70]
console.log(updateNumbers)


// Copying an Object:


let prevObject = {
    name: "Zain",
    age: 17,
    city: "Karachi"
}
let updateObject = {...prevObject}
console.log(prevObject)
console.log(updateObject)
console.log(prevObject === updateObject)


// Merging Objects:


let prevPerson = {
    name: "Zain",
    age: 15,
    city: "Karachi"
}
let updatePerson = {
    age: 17,
    city: "Karachi",
    country: "Pakistan"
}
let mergeObject = {...prevPerson, ...updatePerson}
console.log(mergeObject)


// Updating Object Properties:


let person = {
    name: "Zain",
    age: 17,
    city: "Lahore",
}
let updatePerson = {
    ...person,
    city: "Karachi",
    email: "zm271524@gmail.com",
    country: "Pakistan"
}
console.log(updatePerson)


// Passing Array Elements as Arguments:


function sum(a, b, c) {
    return a + b + c
}
let numbers = [10, 20, 30]
let result = sum(...numbers)
console.log(result)


// Combining Multiple Arrays:


function combineArray(array1, array2, array3){
    let combineArray = [...array1,...array2,...array3]
    return combineArray
}
let result = combineArray([10,20],[30,40],[50,60])
console.log(result)


// Rest Parameter with Spread Operator:


function multiply(number, ...values) {
    let result = values.map(function (value) {
        return value * number
    })
    return result
}
let answer = multiply(2, 10, 20, 30)
console.log(answer)


// Spread Operator with Nested Structures:


let nestedArr = [
    [1, 2], [3, 4], [5, [6, 7], 8]
]
let copiedArr = [...nestedArr]
copiedArr[0][0] = 100
copiedArr[2][1][0] = 600
console.log("Original Array", nestedArr)
console.log("Copied Array", copiedArr)


// Sum Function:


function sum (...numbers){
    let total = 0
    for(let i =0;i <numbers.length; i++){
        total =total + numbers[i]
    }return total
}
console.log(sum(10,20))
console.log(sum(5,10,15))
console.log(sum(1,2,3,4,5))


// Average Function:


let average = (...numbers) => {
    let total = 0
    numbers.forEach((numbers) => {
        total = total + numbers;
    })
    let result = total / numbers.length
    return result
}
console.log(average(10, 20))
console.log(average(5, 10, 15))
console.log(average(2, 4, 6, 8))


// First And Rest:


let numbers = [10, 20, 30, 40, 50]
let [first, ...rest] = numbers
console.log(first)
console.log(rest)


// Skip And Rest:


let colors = ["Red", "Blue", "Green", "Yellow", "Black"]
let[, , ...remainingColors] = colors
console.log(remainingColors)


// Basic Destructuring:


let person = {
    name: "Zain",
    age:17,
    email:"zm271524@gmail.com",
    city:"Karachi"
}
let {name,email, ...rest} = person
console.log(name)
console.log(email)
console.log(rest)


// Nested Destructuring:


let student = {
    id: 1001,
    name: "Zain",
    grades: [85, 88, 90],
    info: {
        age: 17,
        major: "Computer Science"
    }
}
let {
    id, name, info: { major }, ...rest
} = student
console.log(id)
console.log(name)
console.log(major)
console.log(rest)


// Filter Even Numbers:


function filterEven(...numbers) {
    let evenNumbers = numbers.filter(function (number) {
        return number % 2 === 0
    })
    return evenNumbers
}
console.log(filterEven(1, 2, 3, 4, 5, 6))
console.log(filterEven(10, 15, 20, 25, 30))
console.log(filterEven(7, 9, 11))


// Combine and Sort Arrays:


function combineAndSort(...arrays) {
    let combineArray = []
    arrays.forEach(function (array) {
        combineArray = [...combineArray, ...array]
    })
    combineArray.sort(function (a, b) {
        return a - b
    })
    return combineArray
}
console.log(combineAndSort([3, 1], [5, 2], [4, 6]))
console.log(combineAndSort([10, 8], [7, 9]))


// Basic Destructuring:


let person = {
    name: "Zain ul Abideen",
    age: 17,
    city:"Karachi"
}
let {name,age,city} = person
console.log(name)
console.log(age)
console.log(city)


// Remaining Variables


let car = {
    make: "Mazda",
    model: "RX-7",
    year:1993
}
let { make: carMake, model: carModel, year: carYear } = car
console.log(carMake)
console.log(carModel)
console.log(carYear)


// Default Values


let settings = {
    theme: "Creative Black"
}
let {theme, language = "English"} = settings
console.log(theme)
console.log(language)


// Arrary Of Arrays


let nestedArray = [
    [1, 2],
    [3, 4],
    [5, 6]
]
let [[a], [b], [c]] = nestedArray
console.log(a)
console.log(b)
console.log(c)


// Object Within An Object 


let person = {
    username: "Zain ul Abideen",
    details: {
        age: 17,
        email: "zm271524@gmail.com",
        address: "124 Blah And Blah Street"
    }
}
let { username, details: { email, address } } = person
console.log(username)
console.log(email)
console.log(address)


// Mix of Arrays and Objects:


let staff = {
    id: 1001,
    info: [
        {name: "Alice"},
        {age: 25},
        {city: "Texas"},
        {country: "America"}

    ]
}
let { id, info: [{ name }, { age }] } = staff
console.log(id)
console.log(name)
console.log(age)


// Array Parameters:


function printCoordinates ([x,y]){
    console.log(x)
    console.log(y)
}
printCoordinates([10,20])
printCoordinates([5,15])


// Object Parameters:


function displayUser({ name, age }) {
    console.log(name)
    console.log(age)
}
displayUser({ name: "Zain ul Abideen", age: 17 })


// List Property Names:


let book = {
    title: "Harry Potter",
    author:"J.K. Rowling",
    year: 2001
}
let PropertyNames = Object.keys(book)
console.log(PropertyNames)


// Count Properties:


let student = {
    name: "Zain ul Abideen",
    age: 17,
    grade: "A+",
    institute: "SAIMS"
}
let PropertyNames =  Object.keys(student)
let numberOfProperties = PropertyNames.length
console.log(numberOfProperties)


// Iterate Over Keys


let product = {
    name: "Laptop",
    price: 50000,
    make: "Dell",
    model: "X1 Carbon",
    category: "Electronics"
}
let keys = Object.keys(product)
keys.forEach(function(key){
    console.log(key + ":" + product[key])
})


// List Property Value


let movie = {
    title: "HangOver",
    director: "Todd Phillips",
    year: 2009,
    genre: "Comedy/Adventure"
}
let values = Object.values(movie)
console.log(values)


// Sum Values:


let scores = {
    math: 90,
    science: 90,
    english: 90
}
let values = Object.values(scores)
let sum = 0
values.forEach(function(value){
    sum = sum + value
})
console.log(sum)


// Iterate Over Values:


let user ={
    username: "Zain ul Abideen",
    email: "zm271524@gmail.com",
    location: "Karachi"
}
let values = Object.values(user)
values.forEach(function(value){
    console.log(value)
})


// List Entries


let car = {
    make: "Mazda",
    model: "RX-7",
    year: 1993
}
let entries = Object.entries(car)
console.log(entries)


// Convert Object to Array


let person = {
    firstName: "Zain ul",
    lastName: "Abideen",
    age: 17
}
let personArray = Object.entries(person)
console.log(personArray) 


// Iterate Over Entries:


let settings = {
    theme: "Dark",
    notification: true,
    privacy: "public"
}
let entries = Object.entries(settings)
entries.forEach(function(entry){
    console.log(entry[0] + ":" + entry[1])
})


// Filter Keys:


let inventory = {
    apples: 15,
    bananas: 6,
    grapes: 12,
    oranges: 20,
    kiwi: 1
}
let keys = Object.keys(inventory)
let filteredKeys = keys.filter(function (key) {
    return inventory[key] > 10
})
console.log(filteredKeys)


// Transform Values:


let temperature = {
    morning: 40,
    afternoon: 8,
    evening: 15
}
let entries = Object.entries(temperature)
let fahrenheitEntries = entries.map(function (entry) {
    let key = entry[0]
    let value = entry[1]
    let fahrenheit = (value * 9 / 5) + 32
    return[key, fahrenheit]
})
let newTemperatures = Object.fromEntries(fahrenheitEntries)
console.log(newTemperatures)


// Key-Value Swap:


let roles = {
    admin: "Muhammad Ali",
    editor: "Abdul Kabeer",
    viewer: "Syed Sameer"
}
let entries = Object.entries(roles)
let swappedEntries = entries.map(function (entry) {
    let key = entry[0]
    let value = entry[1]
    return [value, key]
})
let swappedObject = Object.fromEntries(swappedEntries)
console.log(swappedObject)


// Filter and Map:


let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
function filterAndMap(array, filterFunction, mapFunction){
    let filterArray = array.filter(filterFunction)
    let mappedArray = filterArray.map(mapFunction)
    return mappedArray
}
let result = filterAndMap(
    numbers,function(number){
        return number % 2 !==0
    },function(number){
        return number * number
    }
)
console.log(result)


// Sort And Reduce


let words = ["Apple", "Banana", "Cherry", "Peach"]
function sortAndReduce(array, sortFunction, reduceFunction) {
    let sortedArray = array.sort(sortFunction)
    let finalString = sortedArray.reduce(reduceFunction)
    return finalString
}
let result = sortAndReduce(
    words,
    function (a, b) {
        return a.localeCompare(b)
    }, function (total, word) {
        return total + " " + word
    }
)
console.log(result)


// Simple Callback:


function greet (name, callback){
    let message ="Hello, " + name + "!"
    callback(message)
}
function printGreeting(message){
    console.log(message)
}
greet("Daniyal", printGreeting)


// Asynchronous Callback:


function fetchData(callback) {
    setTimeout(function () {
        let data = {
            name: "Zain ul Abideen",
            age: 17
        }
        callback(data)
    }, 3000)
}
function displayData(data) {
    console.log(data)
}
fetchData(displayData)


// Simple Arrow Function:


const add = (a, b) => {
    return a + b
}
console.log(add(3, 5))


// Arrow Function with Array Methods:


let numbers = [1, 2, 3, 4, 5]
let squaredNumbers = numbers.map((number) => {
    return number * number
})
console.log(squaredNumbers)


// Variable Scope:


let outer = () => {
    let x = 10
    let inner = () => {
        console.log(x)
    }
    inner()
}
outer()


// Closure:


let createrCounter = () => {
    let counter = 0
    return ()=> {
        counter++
        console.log(counter)
    }
}
let counter1 = createrCounter()
let counter2 = createrCounter()
counter1()
counter1()
counter1()
counter2()
counter2()
counter2()


// Simple Default Parameters:


let greet = (name, greeting = "Hello") => {
    console.log(greeting + ", " + name)
}
greet("Abideen")
greet("Zain ul", "Welcome")


// Default Parameters with Other Arguments:


let calculateArea = (width = 10, height = 5) => {
    return width * height
}
console.log(calculateArea())
console.log(calculateArea(20, 10))
console.log(calculateArea(15))


// Square Numbers:


let numbers = [1, 2, 3, 4, 5]
let squaredNumbers = numbers.map((number) =>{
    return number * number
})
console.log(squaredNumbers)


// Convert to Uppercase:


let words = ["apple", "banana", "cherry"]
let upperCaseWords = words.map((word) => {
    return word.toUpperCase()
})
console.log(upperCaseWords)


// Filter Even Numbers:


let numbers = [1,2,3,4,5,6,7,8,9,10]
let evenNumbers = numbers.filter((number) =>{
    return number % 2===0 
})
console.log(evenNumbers)


// Filter Long Words:


let words = ["Apple", "Banana", "Cherry", "Date", "Kiwi","Peach"]
let longWords = words.filter((word) => {
    return word.length > 5
})
console.log(longWords)


// Log Numbers:


let numbers = [1, 2, 3, 4, 5]
numbers.forEach((number) => {
    console.log(number)
})


// Log Words Lengths:


let words = ["Apple", "Banana", "Cherry", "Date", "Kiwi", "Peach"]
words.forEach((word) => {
    console.log(word.length)
})


// Sum of Numbers:


let numbers = [1,2,3,4,5]
let sum = numbers.reduce((total,number)=>{
    return total + number
}, 0)
console.log(sum)


// Concatenate Strings:


let words =["Hello", "World", "This","Is","JavaScript"]
let sentence = words.reduce((total, word)=> {
    return total + " " + word
})
console.log(sentence)


// Check For Even Number:


let numbers =[1,3,5,7,8]
let hasEvenNumber = numbers.some((number) =>{
    return number % 2 === 0
})
console.log(hasEvenNumber)


// Check For Long Word


let words = ["Apple", "Banana", "Cherry", "Kiwi", "Peach", "Watermelon", "Mango"]
let hasLongWord = words.some((word) => {
    return word.length > 5
})
console.log(hasLongWord)


// Check All Even Numbers:


let numbers = [2, 4, 6, 8, 10]
let checkEvenNumber = numbers.every((number) => {
    return number % 2 === 0
})
console.log(checkEvenNumber)


// Check All Long Words:


let words = ["Elephant","Giraffe","Hippopotamus"]
let checkLongWords = words.every((word)=>{
    return word.length > 5
})
console.log(checkLongWords)


// Find First Even Number:


let numbers = [1, 3, 5, 7, 8]
let findEven = numbers.find((number) => {
    return number % 2 === 0
})
console.log(findEven)


// Find Long Word:


let words = ["Apple","Banana","Cherry", "Peach"]
let findLong = words.find((words)=>{
    return words.length > 5
})
console.log(findLong)


// Find Index of First Even Number:


let numbers = [1, 3, 5, 7, 8]
let findNumber = numbers.findIndex((number) => {
    return number % 2 === 0
})
console.log(findNumber)


// Find Index Of Long Word:


let words = ["Apple", "Cherry", "Peach", "Kiwi", "Watermelon", "Banana"]
let findWord = words.findIndex((word) => {
    return word.length > 5
})
console.log(findWord)


// Simple Promise:


let delay = (milliseconds) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve()
        }, milliseconds)
    })
}
delay(2000).then(() => {
    console.log("Hello World")
})


// Promise Chain:


let fetchData = () => {
    return new Promise((resolve) => {
        let data = {
            name: "Zain ul Abideen",
            age: 17
        }
        resolve(data)
    })
}
fetchData().then((data) => {
    console.log(data)
})


// Error Handling:


let fetchUserData = () => {
    return new Promise((resolve, reject) => {
        let user = {
            name: "Zain ul Abideen"
        }
        if (user.age) {
            resolve(user)
        } else {
            reject("Error: Age Property Is Missing")
        }
    })
}
fetchUserData().then((user) => {
    console.log(user)
}).catch((error) => {
    console.log(error)
})


// Simulate Network Request:


let getWeather = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let isError = true
            if (isError) {
                reject("Error: Weather Data Could Not Be Fetched")
            } else {
                let weather = {
                    city: "Karachi",
                    temperature: 32,
                    condition: "Sunny"
                }
                resolve(weather)
            }
        }, 1000)
    })
}
getWeather().then((weather) => {
    console.log("Weather Data:", weather)
})
    .catch((error) => {
        console.log(error)
    })


// Simple Async Function:


let delay = (milliseconds) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve()
        }, milliseconds)
    })
}
let greetMessage = async () => {
    await delay(2000)
    console.log("Hello World")
}
greetMessage()


// Fetch Data with async/await:


let fetchUserData = () => {
    return new Promise((resolve, reject) => {
        let user = {
            name: "Zain ul Abideen",
            age: 17
        }
        if (user.age) {
            resolve(user)
        } else {
            reject("Error: Age Is Missing")
        }
    })
}
let getUserData = async () => {
    try {
        let user = await fetchUserData()
        console.log("User Data:", user)
    } catch (error) {
        console.log(error)
    }
}
getUserData()


// Fetch and Process Data:


let fetchUser = () => {
    return new Promise((resolve) => {
        let user = {
            name: "Zain ul Abideen",
            age: 17
        };
        resolve(user);
    });
};
let fetchPosts = () => {
    return new Promise((resolve) => {
        let posts = [
            "Feeling Cow Cow",
            "Going Jameel Memon",
            "Fav Superbikes"
        ]
        resolve(posts)
    })
}
let getUserAndPost = async () => {
    let user = await fetchUser()
    let posts = await fetchPosts(user)
    console.log("User:", user)
    console.log("Posts:", posts)
}
getUserAndPost()


// Error Handling in async/await:


let fetchUser = () => {
    return new Promise((resolve, reject) => {
        let user = null
        if (user) {
            resolve(user)
        } else {
            reject("Error: User Data Not Found")
        }
    })
}
let getUserInfo = async () => {
    try {
        let user = await fetchUser()
        console.log("User Data:", user)
    } catch (error) {
        console.log(error)
    }
}
getUserInfo()


// Simulate API Calls


let apiCall = (data) => {
    return new Promise((resolve, reject) => {
        let delay = Math.floor(Math.random() * 3000) + 1000
        setTimeout(() => {
            resolve(data)
        }, delay)
    })
}
let getData = async () => {
    try {
        let result1 = await apiCall("First API Data")
        console.log(result1)
        let result2 = await apiCall("Second API Data")
        console.log(result2)
        let result3 = await apiCall("Third API Data")
        console.log(result3)

    } catch (error) {
        console.log("Error:", error)
    }
}
getData()