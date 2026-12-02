// ======== Задание 1 ========
// function pickPropArray(arr, prop){
//     return arr.map(obj => obj[prop]).filter(val => val !== undefined);
// }

// const students = [
//    { name: 'Павел', age: 20 },
//    { name: 'Иван', age: 20 },
//    { name: 'Эдем', age: 20 },
//    { name: 'Денис', age: 20 },
//    { name: 'Виктория', age: 20 },
//    { age: 40 },
// ];

// const result = pickPropArray(students, 'name');

// console.log('Задание 1:', result); 
// [ 'Павел', 'Иван', 'Эдем', 'Денис', 'Виктория' ]

// // ======== Задание 2 ========

// function createCounter() {
//     let count = 0;
//     return function () {
//         count += 1;
//         console.log(count);
//     }
// }

// const counter1 = createCounter()
// counter1() // 1
// counter1() // 2

// const counter2 = createCounter()
// counter2() // 1
// counter2() // 2

// // ======== Задание 3 ========
// function spinWords(str) {
//     return str.split(' ').map(word => {

//             if (word.length >= 5) {
//                 return word.split('').reverse().join(''); // Переворот строки
//             }
//             return word; // Иначе оставляем как есть
//         }).join(' '); // Собираем обратно в строку
// }

// const result1 = spinWords( "Привет от Legacy" )
// console.log(result1) // тевирП от ycageL

// const result2 = spinWords( "This is a test" )
// console.log(result2) // This is a test


// // ======== Задание 4 ========
// function getSumOfTwo(nums, target) {

//     const map = new Map();
    
//     for (let i = 0; i < nums.length; i++) {
//         const duo = target - nums[i];
        
//         if (map.has(duo)) {
//             return [map.get(duo), i];
//         }
        
//         if (!map.has(nums[i])) {
//             map.set(nums[i], i);
//         }
//     }
//     return [];
// }

// console.log('Задание 4:', getSumOfTwo([2, 7, 11, 15], 9)); // [0, 1]

// ======== Задание 5 ========
function LongPref(mas) {
    if (mas.length === 0) return "";
    let pref = mas[0];
    
    for (let i = 1; i < mas.length; i++) {
        // Пока слово не заканчивается на pref, отрезаем первую букву
        while (!mas[i].endsWith(pref)) {
            pref = pref.substring(1); 
            if (pref === "") return "";
        }
    }
    return pref.length >= 2 ? pref : "";
}

console.log('Задание 5:', LongPref(["цветок","поток","хлопок"])); // "ок"
console.log('Задание 5:', LongPref(["собака","гоночная машина","машина"])); // ""

// "цветок".lastIndexOf("ок")   // 4
// "цветок".lastIndexOf("цвет") // 0
// "цветок".lastIndexOf("xxx")  // -1