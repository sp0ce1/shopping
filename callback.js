/* Callback function
  define             call
 callback          function

Define - qismida callback keladi.
Call -- qismida callback ga bog'langan function keladi.

*/

// Synchronous function:
//Define
// function division (a, b, callback) { 
//     if (b === 0) { 
//         callback("not devided by zero", null);
// } else {
//     callback(null, a % b);

//     } 
// }

// //Call
//  division(7, 2, function (err, data) {
// if (err) console.log("ERROR:",err);
// else {
//     console.log("RESULT:", data);
//     console.log("....");
// }
// });


//asynchronous function:
// callback:
// function division (a,b, callback) {
//     if (b===0) callback("zero not divided");
//     else { 
//         callback(null, a % b);
//     }
// }

// division(10,0, function (err, data) {
//     if (err) console.log("ERROR:", err);
//     else {
//         console.log("RESULT:",data);
//     }
// });

