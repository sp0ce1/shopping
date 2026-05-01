 /*
     Asynchronous function: Callback vs Async vs Promise

      DEFINE:               CALL:
      callback             function
      async/await          catch/then
      promise              catch/then

*/


// //Define
// function division (a, b, callback) { 
//     if (b === 0) { 
//         callback("not devided by zero", null);
// } else {
//     callback(null, a % b);

//     } 
// }

// console.log("passed here A")

// //Call
//  division(10,3, function (err, data) {
// if (err) console.log("ERROR:",err);
// else {
//     setInterval(function() {
//         console.log("passed here B")
//         console.log("RESULT:", data);
//         console.log("....");
//     },  2000);

// }
// });

// console.log("passed here C")




// asyn -------------------------------- 

//   async function division (a, b) { 
//     if (b === 0) { 
//         throw new ERROR("not devided by zero");
// } else {
//     return a % b;
//     } 
// }

//  division(10,3).then(data => {
//     console.log("Result:", data);
//     console.log("......")
//  }).catch(err => {
//     console.log("Error division:", err);
//  })






// promise -------------------------------- 

function division (a, b) { 
    return new Promise((resolve, reject) => {
        if (b === 0) { 
            reject("not devided by zero");
    } else {
        setInterval(function() {
            resolve( a % b);
        }, 5000);
        } 
    })
}

 division(10,3).then(data => {
    console.log("Result:", data);
    console.log("......")

    division(10, 4).then(data => {
        console.log("Result:", data);
        console.log("......")

        division(20,7).then(data => {
            console.log("Result:", data);
            console.log("......")
         }).catch(err => {
            console.log("Error division:", err);
         });
     }).catch(err => {
        console.log("Error division:", err);
     });
 }).catch(err => {
    console.log("Error division:", err);
 });
