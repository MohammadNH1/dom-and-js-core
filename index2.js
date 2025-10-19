// dom event listener

const button2 = document.querySelector(".btn-2");
console.log(button2);
button2.addEventListener("click", () => {
  alert("hello from dom 2");
});

const button3 = document.querySelector(".btn-3");
console.log(button3);
const box3 = document.querySelector("#box-3");
console.log(box3);
button3.addEventListener("click", () => {
  if (!box3.classList.contains("box-3")) {
    box3.classList.add("box-3");
  } else {
    box3.classList.remove("box-3");
  }
});



// event bubling and event propagation
// event bubling is by default ->  child to parent
// event propagation -> parent to child
// event propagation : when we make the third argument to true 
// element.addEventListener('click',()=>{
// console.log('clicked')   
//},true)
// stop propagation
// element.addEventListener('click',(e)=>{
// e.stopPropagation()
// console.log('clicked')   
//},true)


// event bubling 
// child to parent -> button clicked > div 2 > div 1 > document > window
// window.addEventListener('click',()=>{
//     console.log('window')
// })
// document.addEventListener('click',()=>{
// console.log('document')
// })

// document.querySelector('.div1').addEventListener('click',()=>{
//     console.log('div 1')
// })

// document.querySelector('.div2').addEventListener('click',()=>{
//     console.log('div 2')
// })

// document.querySelector('.btn').addEventListener('click',()=>{
//     console.log('button clicked')
// })



// event propagation
// parent to child -> window > document> div 1 > div 2 > button clicked
// stop propagation

// window.addEventListener('click',()=>{
//     console.log('window')
// },true)
// document.addEventListener('click',()=>{
// console.log('document')
// },true)

// document.querySelector('.div1').addEventListener('click',()=>{
//     console.log('div 1')
// },true)

// document.querySelector('.div2').addEventListener('click',(e)=>{
//     e.stopPropagation()
//     console.log('div 2')
// },true)

// document.querySelector('.btn').addEventListener('click',()=>{
//     console.log('button clicked')
// },true)



// window.addEventListener('click',()=>{
//     console.log('window')
// },true)
// document.addEventListener('click',()=>{
// console.log('document')
// },true)

// document.querySelector('.div1').addEventListener('click',()=>{
//     console.log('div 1')
// },true)

// document.querySelector('.div2').addEventListener('click',()=>{
//     console.log('div 2')
// },true)

// document.querySelector('.btn').addEventListener('click',()=>{
//     console.log('button clicked')
// },true)



// event delegation
// add event to the parent element and it will bubble the event to it's child element
document.querySelector('.sports').addEventListener('click',(e)=>{
    console.log(e.target)
    if(e.target.matches('li')){
        e.target.style.backgroundColor = 'yellow'
    }
})