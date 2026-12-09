const marvel_heroes = ["thor", "spiderman", "ironman"]
const dc_heroes = ["superman", "flash", "batman"]


// marvel_heroes.push(dc_heroes)
// console.log(marvel_heroes)
// console.log(marvel_heroes[3][1])

const allHeroes = marvel_heroes.concat(dc_heroes)
console.log(allHeroes)


// spread operators : ...
const allHero = [...marvel_heroes, ...dc_heroes]
console.log(allHero)



// flat method : method creates a new array with all sub-array elements concatenated into it recursively up to a specified depth. It does not mutate the original array.

const anotherArray = [1,2,3,[4,5,6], 7,[6,7,[8,9, 10]]]
const usableArray = anotherArray.flat(Infinity)
console.log(usableArray)


// convert string to array

console.log(Array.isArray("Asmit"))
console.log(Array.from("Asmit"))

// make array from multiple elements

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2,score3))
