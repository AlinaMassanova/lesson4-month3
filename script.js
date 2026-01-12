let numbers = [0, 1, 2, 3, 4, 5];
numbers.push(6);
console.log(numbers);
numbers.shift();
console.log(numbers); 

console.log(
    numbers.filter((el) => {
        return el % 2 === 0
    })
)

numbers2 = numbers.map((el) => {
    return el * 5
})
console.log(numbers2);

console.log(
    numbers2.reduce((prev, curr) => {
        return prev + curr
    }, 0) / numbers2.length
);

console.log(numbers2.sort((a, b) => a - b));





const celebrities = [
    { name: "Tom Hanks", age: 64 , role: "actor"},
    { name: "Billie Eilish", age: 16, role: "singer"},
    { name: "Beyoncé", age: 40 , role: "singer"},
    { name: "Oprah Winfrey", age: 67 , role: "tv host"},
    { name: "Leonardo DiCaprio", age: 47 , role: "actor"},
    { name: "Serena Williams", age: 39 , role: "athlete"},
    { name: "Adele", age: 33 , role: "singer"},
    { name: "Dwayne Johnson", age: 49 , role: "actor"},
    { name: "Taylor Swift", age: 31 , role: "singer"},
    { name: "Chris Hemsworth", age: 38 , role: "actor"}
]

console.log(
    celebrities.map((el) => {
        return el.name
    })
)


console.log(
    celebrities.map((el) => {
        return el.name + " is a " + el.role
    })
)

celebrities.sort((a, b) => a.age - b.age)
const oldest = celebrities[celebrities.length - 1]
const youngest = celebrities[0]
console.log(oldest.age - youngest.age);


console.log(
    celebrities.every((el) => {
        return el.age < 18
    })
)


console.log(
    celebrities.filter((el) => {
        return el.age > 20
    })
)

