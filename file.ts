// interface user {
//   name: string;
//   role: string;
//   customer: number;
//   id: number;
// }

// const user: user = {
//   name: "haris",
//   role: "admin",
//   customer: 1,
//   id: 1,
// };

// function App(arr: user) {
//   return arr;
// }

// console.log(App(user.name));

// const serve = (chai: "medium" | "large" | "small" | number) => {
//   if (chai === "small") return "half cutting chai";
//   if (chai === "medium") return "cutting chai";
//   if (chai === "large") return "full  chai";
//   return `${chai} liter pepsi`;
// };

// console.log(serve("medium"));

// const orders = ["20", "30", "40", "40"];

// let currentOrders: string | undefined;
// for (let order of orders) {
//   if (order === "1") {
//     currentOrders = order;
//   }
// }
// console.log(currentOrders);

// let number: string | number = 20;
// number = " haris";
// console.log(number);

// const eventLoop = () => {
//   const res = async () => {
//     await console.log("async task");
//   };
//   setTimeout(() => {
//     console.log("do some thing in 2 sec");
//   }, 2000);
//   const hello = () => {
//     console.log("hello world");
//   };
//   hello();
//   res();
// };

// const result = eventLoop();
// console.log(result);
// // console.log(eventLoop);

// const data = [
//   {
//     id: 1,
//     name: "haris khan",
//   },
//   {
//     id: 2,
//     name: "haris ",
//   },
//   {
//     id: 3,
//     name: " khan",
//   },
// ];

// // for (let i = 0; i < data.length; i++) {
// //   console.log(data[i]);
// // }
// const result = data.filter((i) => ({
//   ...i,
//   id: i.id.toFixed,
// }));
// console.log(result);

// for (const user of data) {
//   // console.log(user);
//   if (user.id > 2) {
//     const result = { ...user, name: user.id.toFixed(2) };
//     console.log(result);
//   }
// }

// function Tet(name: string) {
//   if (!name) {
//     return;
//   }
//   const response = data.filter((f) => f.name.includes(name));
//   return response;
// }
// console.log(Tet("ha"));

// const num = [2, 7, 11, 15];
// const target = num[0] + num[1];
// console.log(target);

// const nums = [4, 7, 2, 9, 7, 3, 2, 8, 9];

// function Searching(search: number) {
//   let data = nums;
//   if (search <= data.length && search >= 0) {
//     alert(data[search]);
//   } else {
//     alert("Please Enter Valid Format");
//   }
// }
// console.log(Searching(9));

// function dupValue(nums: number[]) {
//   let tarhet = 7;
//   for (let i = 0; i > nums.length; i++) {
//     console.log(i);
//     if (i === tarhet) {
//       return tarhet;
//     }
//   }
//   return tarhet;
// }

// console.log(dupValue(nums));

// const data = [10, 20, 30, 40, 50, 60];
// let el = 70;
// let position = 2;

// for (let i = data.length; i >= 0; i--) {
//   console.log(data);
// }

// const data = [10, 20, 30, 40, 50];
// let newPostion = 2;
// let el = 70;
// for (let i = data.length - 1; i >= 0; i--) {
//   // console.log(data[i]);
//   if (i >= newPostion) {
//     data[i + 1] = data[i];
//     if (i == newPostion) {
//       data[i] = el;
//     }
//     console.log(data);
//   }
// }
const features = [
  {
    id: "64a8d7b1-b3dd-4970-b327-b5f74f18dbb6",
    name: "QR CODE",
    isActive: true,
    optionGroups: [
      {
        id: "541116bc-8a85-40fd-af17-db8cc9a37732",
        label: "COLOR VARIANT",
        sortOrder: 0,
        dependsOnValueId: null,
        values: [
          {
            id: "e21a42b4-b880-4e93-94cb-c825081049c0",
            label: "STATIC",
            sortOrder: 0,
          },
          {
            id: "9bcfb7f5-7bb3-4b0f-8a4a-ecc1295847c0",
            label: "DYNAMIC",
            sortOrder: 1,
          },
        ],
      },
    ],
  },
];

const rows: Array<
  | { type: "feature"; id: string; label: string; disabled: boolean }
  | { type: "group"; id: string; label: string; disabled: boolean }
  | {
      type: "value";
      id: string;
      label: string;
      valueId: string;
      groupId: string;
      disabled: boolean;
    }
> = [];

(features || []).forEach((feature) => {
  const sortedGroup = [...(feature.optionGroups || [])].sort(
    (a, b) => (a.sortOrder || 0) - (b.sortOrder || 0),
  );
  // console.log(sortedGroup);

  const validGroup = sortedGroup.filter((group) => {
    const parentID = group?.dependsOnValueId;
    const hasNoDependency =
      parentID === null || parentID === undefined || parentID === "";
    return hasNoDependency || parentID;
  });
  console.log(validGroup);
});
