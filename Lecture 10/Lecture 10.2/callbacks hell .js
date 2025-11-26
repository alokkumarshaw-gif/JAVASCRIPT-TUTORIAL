// const alok = () => {
//     console.log("Alok");
// };

// setTimeout(alok /*(callback) */, 5000);


// Nested

/* let age = 20;
if (age >= 18) {
    if (age >= 60) {
        console.log("senior");
    } else {
        console.log("middle");
        
    }
} else {
   console.log("child"); 
} */


// Callback Hell

function getData(dataId, getNestData) {
    // 2s
    setTimeout(() => {
        console.log("data", dataId);
        if (getNestData) {
            getNestData();
        }
    }, 2000);
}
                          // (callback hell)
getData(1, () => {
    console.log("getting data2 ....");
    getData(2, () => {
    console.log("getting data3 ....");
        getData(3, () => {
    console.log("getting data4 ....");
            getData(4);
        });
    });
});