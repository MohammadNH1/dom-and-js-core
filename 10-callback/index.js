// split = make the array
// join = remove the array
//console.log('kelly'.split('').reverse().join(''))


const makeUpperCase = (value)=>{
  console.log(value.toUpperCase())
  return value.toUpperCase()
}

const reverseString = (value)=>{
  console.log(value.split('').reverse().join(''))
  return value.split('').reverse().join('')
}


const handleName = (name,cb)=>{
  const fullName = `${name} smith`
  cb(fullName)
}

handleName("bob",makeUpperCase)
handleName("Dahl",reverseString)