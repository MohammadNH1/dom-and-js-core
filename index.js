// dom manipulation

// get element by id
// const header = document.getElementById("main-header")
// console.log(header)


// get element by class name

// const listItems = document.getElementsByClassName('list-items')
// console.log(listItems)


// get element by tag name

// const listItems = document.getElementsByTagName('ul')
// console.log(listItems)


// query selector

// const container = document.querySelector('div')
// console.log(container)
// const header = document.querySelector('#main-header')
// console.log(header)
// const listItems = document.querySelector('.list-items')
// console.log(listItems)


// query selector all

// const allContainer = document.querySelectorAll('div')
// console.log(allContainer)

/////////////////////////////////////////// element meaning html attribute meaning css class /////////////////////

// style an element

// const header = document.querySelector('#main-header')
// console.log(header)
// header.style.color= 'blue'
// header.style.fontSize = '26px'

// const listItems = document.querySelectorAll('.list-items')
// console.log(listItems)

// for(let i=0; i<listItems.length; i++){
//     listItems[i].style.color = 'red';
// }



// create an element 


// const container = document.querySelector('.container')
// const h2 = document.createElement('h2')
// container.append(h2)



const ul = document.querySelector('ul')
// create element
const li = document.createElement('li')
// add element
ul.append(li)

// modify the text
// const firstItem = document.querySelector('.list-items')
// console.log(firstItem.innerText)
// console.log(firstItem.textContent)
// console.log(firstItem.innerHTML)
// firstItem.innerHTML = 'The witch'

li.innerText = 'X Men'


// modifing elements attributes and classess
// li.setAttribute('id','main-header')
// li.removeAttribute('id')

li.classList.add('list-items')
//li.classList.remove('list-items')

//console.log(li.classList.contains('list-items'))


// remove element

li.remove()

