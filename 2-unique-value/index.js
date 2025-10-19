const menu = [
  {
    name: 'pancakes',
    category: 'breakfast',
  },
  {
    name: 'burger',
    category: 'lunch',
  },
  {
    name: 'steak',
    category: 'dinner',
  },
  {
    name: 'bacon',
    category: 'breakfast',
  },
  {
    name: 'eggs',
    category: 'breakfast',
  },
  {
    name: 'pasta',
    category: 'dinner',
  },
  
];


// const categories = ['all', ...new Set(menu.map((item) => item.category))];
// map - get all instances
// new Set - narrow down
// ['all',...] - turn it back to array

// challange is to return the unique value of category
const categories = [...new Set(menu.map(item=>item.category))]
console.log(categories)
const result = document.querySelector('#result')
result.innerHTML = categories.map(item=>`<button>${item}</button>`).join('')



// new

// const newMenu = menu.map((item,index)=>{
//  return{
//   name:item.name,
//   price:20+index,
//   category:item.category.toUpperCase()
//  }
// })

// console.log(newMenu)