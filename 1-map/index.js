const people = [
  {
    name: 'bob',
    age: 20,
    position: 'developer',
  },
  {
    name: 'anna',
    age: 25,
    position: 'designer',
  },
  {
    name: 'susy',
    age: 30,
    position: 'the boss',
  },
  {
    name: 'john',
    age: 26,
    position: 'intern',
  },
];

// returns a new array
// does not change the size of original array (unlike filter)
// uses values from original array when making new one


const ages = people.map(item=>item.age*2)
console.log(ages)

const newPeople = people.map(item=>{
    return{
        name:item.name.toUpperCase(),
        age:item.age + 20

    }
})

console.log(newPeople)


const names = newPeople.map(item=>`<h2>${item.name}</h2>`)
console.log(names)
const result = document.querySelector("#result")
result.innerHTML = names.join('')