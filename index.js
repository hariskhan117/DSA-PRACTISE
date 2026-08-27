// Varilable Declaration
// var can be hoisted but its value defined
// let and const can be hoisted TDZ Temporal Dead Zone but its value can not use Refrence Error
// console.log(a);
// var a = 100;

// console.log(a);
// let a = 100;

// It can be hoisted

// app();
// function app() {
//   console.log("Hello world");
// }

// it can not be hoisted its Type error can not access before initialization

// const app = () => {
//   console.log("hello world");
// };
// app();

// this methods

// function app() {
//   const user = {
//     name: "Haris",
//     age: 19,
//     wellcomeMsg() {
//       this.age = 40;
//       user.name = "Hammad";
//       console.log(this.bind);
//     },
//   };
//   user.wellcomeMsg();
// }
// const fn = app(bind);

// IIFE immediately invoked function expression

// (function app() {
//   console.log("haris");
// })();
// ((name) => {
//   name = "hammad";
//   console.log(`IFFI without function ${name}`);
// })();

// const app = () => {
//   const db = () => {
//     console.log("Hello World 1");
//   };
//   const db2 = async () => {
//     console.log("Hello world 2");
//   };
//   const db3 = () => {
//     setTimeout(() => {
//       console.log("hello world 3");
//       clearTimeout(1000);
//     });
//   };
//   const db4 = () => {
//     console.log("Hello world 4");
//   };
//   db();
//   db2();
//   db3();
//   db4();
// };
// app();

// function app() {
//   console.log("app");
// }

// function scope() {
//   console.log("hello world");
// }

// app();

// var a = 30;
// console.log(a);

// function app() {
//   var a = 10;
//   console.log("world ", a);
// }

// const Arr = [10, [20, 30], 40];

// const data = Arr.find((item) => item > 5);
// console.log(data);

// // event loop

// const app = () => {
//   const obj = {
//     id: 1,
//     name: "haris",
//     wellcomeMsg: function () {
//       // this.name = "hammad";
//       console.log(`${this.name} logged in`);
//     },
//   };
//   obj.wellcomeMsg();
// };
// app();

// IIFE Immediately Invokked function Expresion

// (function app() {
//   console.log("hello world");
// })();
// (() => {
//   console.log("hello world");
// })();

// const getProducts = async () => {
//   try {
//     const response = await fetch("https://fakestoreapi.com/products");
//     const data = await response.json();
//     console.log("Products", data);
//   } catch (error) {
//     console.log(error);
//   }
// };
// getProducts();

// EVENT LOOP
// 1) CALL STACK
// 2)MICROTASK QUEUE
// 3) MACROTASK QUEUE CALL BACK QUEUE

// const app = () => {
//   const app1 = () => {
//     console.log("A");
//   };
//   const app2 = async () => {
//     const data = await "Haris";
//     console.log(data);
//   };
//   const app3 = () => {
//     setTimeout(() => {
//       console.log("B");
//     }, 0);
//   };
//   const app4 = () => {
//     console.log("D");
//   };
//   app1();
//   app2();
//   app3();
//   app4();
// };

// app();

// HOF HIGH ORDER FUNCTION
// HOF WOH FUNCTION HOTA HAI JO :
// 1) EK FUNCTION KO PARAMETER MA ACCEPT KRTA HA
// 2) YA FUNCTION RETURN KRTA
// 3) YA DONO
// SIMPLE FUNCTION THAT WORK WITH OTHER FUNCTION = HOF

// 1) Function AS ARGUMENT

// function greet(name) {
//   return `Hello ${name}`;
// }

// function processUser(callback) {
//   console.log(callback("haris"));
// }
// processUser(greet);

// 2) FUNCTION RETURNING ANOTHER FUNCTION

// function Outer() {
//   return function inner() {
//     console.log("I am inner function");
//   };
// }
// const fn = Outer();
// fn();

// function reverseString(str) {
//   return str.split("").reverse().join("");
// }

// console.log(reverseString("hello"));
// function isPalindrome(str) {
//   const reversed = str.split("").reverse().join("");
//   return str === reversed;
// }

// console.log(isPalindrome("goo"));

// const arr = [10, 50, 20, 90, 30];
// arr.
// const arr = [1, 2, 2, 3, 4, 4];

// const arr = [10, 50, 20, 90, 30];

// function secondLargest(arr) {
//   const unique = [...new Set(arr)];
//   unique.sort((a, b) => b - a);
//   return unique[1];
// }

// console.log(secondLargest(arr));

// find second largest number in array

// const arr = [10, 50, 20, 90, 30];

// function secondLargest(arr) {
//   let max = -Infinity;
//   let secondMax = -Infinity;
//   for (let num of arr) {
//     if (num > max) {
//       secondMax = max;
//       max = num;
//     } else if (num > secondMax && num !== max) {
//       secondMax = num;
//     }
//   }
//   return secondMax;
// }

// console.log(secondLargest(arr));

// function isPalindrome(str) {
//   const reverseVal = str.split("").reverse().join("");
//   return str === reverseVal;
// }

// console.log(isPalindrome("wow"));

// const app = () => {
//   const time = setTimeout(() => {
//     console.log("do some thing in every 2 second");
//   }, 1000);
// };
// app();

// const isPalindrome = (str) => {
//   return str.split("").reverse().join("");
// };

// console.log(isPalindrome("Hello"));

// console.log(isPalindrome(arr));

// Scope chain and lexical Environment

// function app() {
//   var a = 10;
//   app2();
//   function app2() {
//     console.log(a);
//   }
// }

// app();

// const num = [10, 20, 30];
// function app(num) {
//   let total = 0;
//   for (let i = 0; i < num.length; i++) {
//     total += num[i];
//   }
//   return total;
// }

// const counter = app(num);
// console.log(counter);

// const app = () => {
//   for (var i = 0; i <= 5; i++) {
//     (function (x) {
//       setTimeout(() => {
//         console.log(x);
//       }, x * 1000);
//     })(i);
//   }
// };
// app();

// const app = () => {
//   for (let i = 0; i <= 5; i++) {
//     setTimeout(() => {
//       console.log("hello :", i);
//     }, i * 1000);
//   }
// };
// app();

//  <DatePickerModal
//         value={registerationDate}
//         visible={showRegisterationDate}
//         onClose={() => setShowRegisterationDate(false)}
//         onConfirm={setRegisterationDatel}
//         maximumDate={new Date()}
//       />
//    <Input
//             value={dayjs(registerationDate).format("DD/MM/YY")}
//             label="Registration Date"
//             placeholder="DD/MM/YY"
//             editable={false}
//             onRightIconPress={() => setShowRegisterationDate(true)}
//             required
//             rightIcon="calendar-outline"
//           />
// import { BorderRadius, Colors, Spacing, Typography } from '@/constants/theme';
// import { Ionicons } from '@expo/vector-icons';
// import React from 'react';
// import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// interface InputProps {
//   label: string;
//   placeholder?: string;
//   value?: string;
//   onChangeText?: (text: string) => void;
//   keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'numeric';
//   required?: boolean;
//   icon?: keyof typeof Ionicons.glyphMap;
//   rightIcon?: keyof typeof Ionicons.glyphMap;
//   onRightIconPress?: () => void;
//   multiline?: boolean;
//   editable?: boolean;
//   style?: any;
// }

// export function Input({
//   label,
//   placeholder,
//   value,
//   onChangeText,
//   keyboardType = 'default',
//   required,
//   icon,
//   rightIcon,
//   onRightIconPress,
//   multiline = false,
//   editable = true,
//   style,
// }: InputProps) {
//   return (
//     <View style={[styles.container, style]}>
//       <View style={styles.labelRow}>
//         {icon && <Ionicons name={icon} size={14} color={Colors.textSecondary} style={styles.labelIcon} />}
//         <Text style={styles.label}>{label}</Text>
//         {required && <Text style={styles.required}>*</Text>}
//       </View>
//       <View style={styles.inputWrapper}>
//         <TextInput
//           style={[styles.input, multiline && styles.multilineInput]}
//           placeholder={placeholder}
//           value={value}
//           onChangeText={onChangeText}
//           keyboardType={keyboardType}
//           placeholderTextColor={Colors.textTertiary}
//           multiline={multiline}
//           editable={editable}
//         />
//         {rightIcon && (
//           <TouchableOpacity onPress={onRightIconPress} style={styles.rightIconBtn}>
//             <Ionicons name={rightIcon} size={18} color={Colors.textSecondary} />
//           </TouchableOpacity>
//         )}
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     marginBottom: Spacing.base,
//   },
//   labelRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: Spacing.sm,
//   },
//   labelIcon: {
//     marginRight: 4,
//   },
//   label: {
//     fontSize: Typography.sizes.normal,
//     fontWeight: Typography.weights.semibold,
//     color: Colors.text,
//   },
//   required: {
//     color: Colors.danger,
//     marginLeft: 2,
//   },
//   inputWrapper: {
//     position: 'relative',
//   },
//   input: {
//     backgroundColor: Colors.background,
//     height: 48,
//     borderRadius: BorderRadius.base,
//     paddingHorizontal: Spacing.base,
//     fontSize: Typography.sizes.lg,
//     color: Colors.text,
//     borderWidth: 1,
//     borderColor: Colors.border,
//   },
//   multilineInput: {
//     height: 100,
//     paddingTop: 12,
//     textAlignVertical: 'top',
//   },
//   rightIconBtn: {
//     position: 'absolute',
//     right: 12,
//     top: 14,
//     padding: 4,
//   },
// });
// import DateTimePicker, {
//     DateTimePickerEvent,
// } from "@react-native-community/datetimepicker";

// export interface DatePickerProps {
//   visible: boolean;
//   value: Date;
//   onClose: () => void;
//   onConfirm: (date: Date) => void;
//   minimumDate?: Date;
//   maximumDate?: Date;
//   mode?: "date" | "time" | "datetime";
//   display?: "default" | "spinner" | "calendar" | "clock";
//   is24Hour?: boolean;
// }
// export function DatePickerModal({
//   visible,
//   value,
//   onClose,
//   onConfirm,
//   maximumDate,
//   minimumDate,
//   mode = "date",
//   display = "default",
//   is24Hour = false,
// }: DatePickerProps) {
//   if (!visible) return null;
//   const handleChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
//     if (event.type === "dismissed") {
//       return false;
//     }
//     if (selectedDate) {
//       onConfirm(selectedDate);
//     }
//     onClose();
//   };
//   return (
//     <DateTimePicker
//       value={value}
//       mode={mode}
//       display={display}
//       minimumDate={minimumDate}
//       maximumDate={maximumDate}
//       is24Hour={is24Hour}
//       onChange={handleChange}
//     />
//   );
// }

