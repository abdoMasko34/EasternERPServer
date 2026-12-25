// const items = [
//   {
//     id: "cmle6u0b10000j0wx88ng4z16",
//     name: "عبدو مسكو ",
//     phoneNumber: "09343434",
//     givedPayments: [],
//     recivedPayments: [
//       {
//         id: "cmle6vgyn0001yvwxez1zbkql",
//         date: "2026-01-05",
//         paymentAmount: 1650,
//       },
//     ],
//     debts: [],
//   },
//   {
//     id: "cmk1fnm7i0001vrwx4idw1rgc",
//     name: "احمد كربشك",
//     givedPayments: [],
//     recivedPayments: [
//       {
//         id: "cmk1fnm7j0002vrwxd5t33op3",
//         date: "2026-01-05",
//         paymentAmount: 1680,
//       },
//       {},
//     ],
//     debts: [],
//   },
// ];

// let filteredAccounts = items.filter((acc) => {
//   let name = "";
//   let phoneNumber = "09";
//   if (name && !acc.name.toLowerCase().includes(name.toLowerCase()))
//     return false;
//   if (phoneNumber && !acc.phoneNumber?.includes(phoneNumber))
//     return false;

//   return true;
// });

// console.log(filteredAccounts);

const arr = [10, 20, 30];

let sum = arr.reduce((a, b) => a + b);

console.log(sum);
