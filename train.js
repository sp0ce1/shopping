
/*
B-TASK (NodeJS)

Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.
*/




function countDigits(data) {
    let count = 0;
    for (let i = 0; i < data.length; i++) {
        if ()
        if i = 
    } 
}

console.log(countDigits(sadh7876))




function countDigits(str) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (!isNaN(str[i])) {
            count++;
        }
    }

    return count;
}

console.log(countDigits("ad2a54y79wet0sfgb9")); // 7








function countDigits(str) {
    return str.split("") // stringni arrayga aylantiradi
        .filter(belgi => belgi >= "0" && belgi <= "9")
        .length; // filtrlangan array uzunligi = raqamlar soni
}

console.log(countDigits("ad2a54y79wet0sfgb9")); // 7