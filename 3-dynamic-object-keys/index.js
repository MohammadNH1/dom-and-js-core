const person = ['hello', 'great'];

const newPerson = person.map(item=>{
  if(item==='hello'){
    return item.toUpperCase()
  }
  return item;
})


console.log(newPerson)