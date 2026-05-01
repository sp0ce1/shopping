/* Callback function

Define - qismida callback keladi.
Call -- qismida callback ga bog'langan function keladi.

*/

// Synchronous function:
//Define
function division (a, b, callback) { 
    if (b === 0) { 
        callback("not devided by zero", null);
} else {
    callback(null, a % b);

    } 
}

//Call
 division(10, 3, function (err, data) {
if (err) console.log("ERROR:",err);
else {
    console.log("RESULT:", data);
    console.log("....");

    division(10, 4, function (err, data) {
        if (err) console.log("ERROR:",err);
        else {
            console.log("RESULT:", data);
            console.log("....");

            division(20, 7, function (err, data) {
                if (err) console.log("ERROR:",err);
                else {
                    console.log("RESULT:", data);
                    console.log("....");
                }
                });
        }
        });
}
});


//asynchronous function:
// callback:
// function division (a,b, callback) {
//     if (b===0) callback("zero not divided");
//     else { 
//         callback(null, a % b);
//     }
// }

// division(10,1, function (err, data) {
//     if (err) console.log("ERROR:", err);
//     else {
//         console.log("RESULT:",data);
//     }
// });
