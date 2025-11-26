// let promise = new Promise((resolve, reject) => {
//     console.log("I am a promise");
//     resolve("by alok");
// });

// let promise = new Promise((resolve, reject) => {
//     console.log("I am a promise");
//     reject("some error occurred");
// });


// function getData(dataId, getNestData) {
//     return new Promise((resolve, reject) => {
//       setTimeout(() => {
//         console.log("data", dataId);
//         resolve("success");
//         if (getNestData) {
//             getNestData();
//         }
//       }, 2000);
//     }); 
// }


// const getPromise = () => {
//     return new Promise((resolve, reject) => {
//     console.log("I am a promise");
//     // resolve("sucess");
//     reject("network error")
// });
// }

// let promise = getPromise();
// promise.then((res) => {
//     console.log("promise fulfilled", res);
// });

// promise.catch((err) => {
//     console.log("rejected", err);
// });


// Promise Chain

/* function asyncFunc1() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log("data1");
        resolve("success");
      }, 4000);
    }); 
}

function asyncFunc2() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log("data2");
        resolve("success");
      }, 4000);
    }); 
}

console.log("fetching data1......");
asyncFunc1().then((res) => {
  console.log("fetching data2......");
  asyncFunc2().then((res) => {});
}); */


function getData(dataId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log("data", dataId);
        resolve("success");
      }, 2000);
    }); 
}

// Promise chain

// getData(1).then((res) => {
//     console.log(res);
//     getData(2).then((res) => {
//      console.log(res);
//     });
// });

console.log("getting data1.....");
getData(1)
  .then((res) => {
    console.log("getting data2.....");
      return getData(2);
 })
 .then((res) => {
    console.log("getting data3.....");
      return getData(3);
  })
  .then((res) => {
     console.log(res);
  });