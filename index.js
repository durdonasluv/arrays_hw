// easy
// 1-task
// const narxlar = [12000, 8500, 23000, 4000, 15500];
// let total = 0
// for (let price of narxlar) {
//     total += price
// }

// console.log(total);

// 2-task
// const baholar = [5, 3, 4, 2, 5, 4, 3, 5];
// let count = 0
// for (let score of baholar) {
//     if (score === 4 || score === 5) {
//         count += 1
//     }
// }

// console.log(count);

// 3-task
// const harorat = [31, 34, 29, 37, 35, 30, 33];
// let max = harorat[0]

// for (let temp of harorat) {
//     if (temp > max) {
//         max = temp
//     }
// }

// console.log(max);

// 4-task
// const oylik = 350000;
// const telefon = 2000000;

// let oylik = 350000;
// let telefon = 2000000;

// let count_month = 0

// while (telefon>=0) {
//     telefon -= oylik
//     count_month += 1
// }

// console.log(count_month);


// 5-task
// const talaba = { ism: "Dilnoza", yosh: 19, shahar: "Samarqand" };

// for (let key in talaba) {
//     console.log(key + ": " + talaba[key]);
// }

// medium
// 6-task
// const ombor = { non: 25, sut: 0, tuxum: 120, shakar: 0, guruch: 14 };
// const new_ombor = []


// for (let key in ombor) {
//     if (ombor[key] === 0) {
//         new_ombor.push(key)
//     }
// }

// console.log(new_ombor);

// 7-task; each trip 5000 + 2000 sum per km
// const safarlar = [3, 7, 12, 2, 5];  // km

// for (let safar of safarlar) {
//     console.log(`Total trip cost ${safar * 2000 + 5000} for ${safar}km`);
// }

// 8-task
// const kontaktlar = [
//   { ism: "Aziz", tel: "90-111-22-33" },
//   { ism: "Malika", tel: "91-444-55-66" },
//   { ism: "Sardor", tel: "93-777-88-99" }
// ];

// let user_input = prompt("Enter contact name:")

// for (const kontakt of kontaktlar) {
//     if (user_input === kontakt.ism) {
//         alert(kontakt.tel)
//         break;
//     }
//     else {
//         alert("There is no such contact")
//         break
//     }
// }

// 9-task
// const kupyuralar = [100000, 50000, 10000, 5000, 1000];
// let summa = 287000;
// let i = 0
// while (summa <= 0) {
// }

// 10-task
// const ovozlar = ["Anvar","Lola","Anvar","Bek","Lola","Anvar"];
// let ovozlar_1 = {}

// for (let name of ovozlar) {
//     if (ovozlar_1[name]) {
//         ovozlar_1[name] ++
//     } else {
//         ovozlar_1[name] = 1
//     }
// }

// let maxValue = 0
// let maxName = ""
// for (const key in ovozlar_1) {
//     if (ovozlar_1[key] > maxValue) {
//         maxValue = ovozlar_1[key]
//         maxName = key
//     }
// }

// console.log(maxName);





