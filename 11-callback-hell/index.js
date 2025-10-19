// callback hell

setTimeout(() => {
  console.log("step 1 start");
  setTimeout(() => {
    console.log("step 2 start");
    setTimeout(() => {
      console.log("step 3 start");

      setTimeout(() => {
        console.log("step 4 done!");
      }, 1000);
    }, 1000);
  }, 1000);
}, 1000);




// solution
// const delay = (ms)=>{
//     return new Promise((resolve)=>setTimeout(resolve,ms))
// }


// const steps = async ()=>{
//     await delay(1000)
//     console.log('step 1 start')
//     await delay(1000)
//     console.log('step 2 start')
//     await delay(1000)
//     console.log('step 3 start')
//     await delay(1000)
//     console.log('step 4 done!')
// }

// steps()