//abstraction, inheritence, encapsulation, polimorphism

// //abstraction
// class Person {
//     constructor(name, age) {
//         this.name = name
//         this.age = age
//     }
//     getName() {
//         return this.name
//     }
// }

// // inheritence
// class Worker extends Person {
//     constructor(name, age, profession, salary) {
//         super(name, age)
//         this.profession = profession
//         this.salary = salary
//     }
// }

// let newWorker = new Worker("Jasur", 12, "IT", 300)
// console.log(newWorker);

//encapsulation
// class BankAccount {
//   #balance = 400;
//   constructor(name, age, money) {
//     this.name = name
//     this.age = age
//     this.money = money
//   }

//   getBalance() {
//     return this.#balance
//   }
// }
// let account = new BankAccount("ali", 23, 80)
// console.log(account.getBalance());

// class Animal {
//   constructor(name) {
//     this.name = name;
//   }

//   speak() {
//     return `${this.name} makes a sound`;
//   }
// }

// class Dog extends Animal {
//   constructor(name) {
//     super(name);
//   }

//   speak() {
//     return `${this.name} barks`;
//   }
// }

// const dog1 = new Dog("Buddy");
// // const dog2 = new Dog("Simba")
// console.log(dog1.speak());

// const price = "45$"
// let res = price.replace("$", "%")
// console.log(res); //45%

// const plane = "Boeing720"
// let res = plane.startsWith("Boe") //shu harflar bilan boshlanganini tekshiradi
// let res2 = plane.endsWith("720")  //shu harflar bilan tugaganini tekshiradi
// console.log(res);
// console.log(res2);

// const planesAirport = function(n) {
//     console.log(`Umumiy ${n} samolyot mavjud ${'✈️'.repeat(n)}`);
// }
// planesAirport(5) //Umumiy 5 samolyot mavjud ✈️✈️✈️✈️✈️

// let arr = [12, 44, 33, 143, 76]
// let result = arr.some((a) => a > 33)
// let result2 = arr.every((a) => a > 10)

// console.log(result);
// console.log(result2);

// let arr = [12, [[[44]]], 33, [143], 76]
// console.log(arr.flat(3)); //har bir arrayni 3marta deyishimiz 3ta arraydan boshatadi
// console.log(arr.flat(Infinity)); //qancha ichma ichlikdan boshatish kerak bolsa hammasini arrdan chiqaradi

//amaliyot
//1-masala
// class Animal {
//   constructor(name, species) {
//     this.name = name;
//     this.species = species;
//   }
//   speak() {
//     return "Bu hayvon ovoz chiqaryapti";
//   }
// }

// class Dog extends Animal {
//     constructor(name, species){
//         super(name, species)
//     }
//     speak() {
//         return "Woof🐶"
//     }
// }

// class Cat extends Animal {
//     constructor(name, species) {
//         super(name, species)
//     }
//     speak() {
//         return "Meow🐱"
//     }
// }

// class Lion extends Animal{
//     constructor(name, species) {
//         super(name, species)
//     }
//     speak() {
//         return "Roar🦁"
//     }
// }

// const dog = new Dog("Rex", "Dog")
// const cat = new Cat("Mimi", "Cat")
// const lion = new Lion("Simba", "Lion")

// console.log(cat.species, cat.name, cat.speak());

//2-masala
// class Product {
//   constructor(name, price, category) {
//     this.name = name;
//     this.price = price;
//     this.category = category;
//   }
// }

// class ProductFilter {
//   constructor(products) {
//     this.products = products;
//   }

//   FilterByPrice(min, max) {
//     return this.products.filter(
//       (product) => product.price >= min && product.price <= max);
//   }

//   FilterByCategory(category) {
//     return this.products.filter((product) => product.category === category)
//   }

//   CheapProducts(limit) {
//     return this.products.filter((product) => product.price <= limit)
//   }
// }

// const products = [
//   new Product("iPhone 14", 1200, "phone"),
//   new Product("Samsung S23", 1000, "phone"),
//   new Product("MacBook Air", 1500, "laptop"),
//   new Product("HP Laptop", 900, "laptop"),
//   new Product("AirPods", 200, "accessory")
// ]

// const filter = new ProductFilter(products)

// console.log(filter.FilterByPrice(500, 1200))

// console.log(filter.FilterByCategory("phone"))

// console.log(filter.CheapProducts(300))

//3-masala
// class User {
//   constructor(username, password) {
//     this.username = username;
//     this.password = password;
//     this.isLoggedIn = false
//   }
//   Login(username, password) {
//     if (this.username === username && this.password === password) {
//         this.isLoggedIn = true
//         return "Login muvaffaqiyatli✅"
//     }else{
//         return "Username yoki parol noto'g'ri❌"
//     }
//   }

//   Logout() {
//     if (this.isLoggedIn) {
//         this.isLoggedIn = false
//         return "Logout qilindi👋"
//     }
//   }
// }

// const user1 = new User("Jaloliddin", "12345")

// console.log(user1.Login("Jaloliddin", "12345"));

// console.log(user1.Logout());

// console.log(user1.Login("jalol", "123"));

//4-masala
// class Flight {
//     constructor(flightNumber, dapartureTime, destination, totalSeats) {
//         this.flightNumber = flightNumber
//         this.dapartureTime = dapartureTime
//         this.destination = destination
//         this.totalSeats = totalSeats
//         this.bookedSeats = 0
//     }

//     bookSeat() {
//         if (this.bookedSeats < this.totalSeats) {
//             this.bookesSeats++
//             return "Joy muvaffaqiyatli band qilindi✅"
//         }
//     }

//     cancelSeat() {
//         if (this.bookedSeats > 0) {
//             this.bookedSeats--
//             return "Band qilingan joy bekor qilindi"
//         }else{
//             return "Bekor qilindagan joy yo'q"
//         }
//     }

//     getAvailableSeats() {
//         return this.totalSeats - this.bookedSeats
//     }
// }

// const flight1 = new Flight(
//     "UZ101",
//     "2026-01-10 14:30",
//     "Istanbul",
//     5
// )

// console.log(flight1.bookSeat());
// console.log(flight1.getAvailableSeats());
// console.log(flight1.cancelSeat());
// console.log(flight1.flightNumber);
// console.log(flight1.dapartureTime);
// console.log(flight1.destination);

//5-masala
// class Course {
//   constructor(courseName, courseCode) {
//     this.courseName = courseName;
//     this.courseCode = courseCode;
//     this.students = [];
//   }

//   addStudent(studentName) {
//     if (this.students.includes(studentName)) {
//       return "Bu talaba allaqachon kursda";
//     }
//     this.students.push(studentName);
//     return `${studentName} kursga qo'shildi`;
//   }

//   removeStudents(studentName) {
//     const index = this.students.indexOf(studentName);

//     if (index === -1) {
//       return "bunday talaba topilmadi";
//     }

//     this.students.splice(index, 1);
//     return `${studentName} kursdan o'chirildi`;
//   }
// }

// const jsCourse = new Course("Java script", "XN102")

// console.log(jsCourse.addStudent("Jaloliddin"))
// console.log(jsCourse.addStudent("Ali"))
// console.log(jsCourse.addStudent("Jaloliddin"))

// console.log(jsCourse.removeStudents("Ali"))
// console.log(jsCourse.removeStudents("Vali"))

// console.log(jsCourse.students)

//6-masala
// class Wallet {
//     #balance
//     constructor(initialBalance) {
//         this.#balance = initialBalance
//     }

//     addFunds(amount) {
//         if(this.#balance <= 0) return "Noto'g'ri summa"
//         this.#balance += amount
//         return `${amount} so'm qo'shildi. Balans: ${this.#balance} so'm`
//     }

//     spendFunds(amount) {
//         if(this.#balance <= 0) return "Noto'g'ri summa"
//         if(amount > this.#balance) return "Balansda yetarli mablag mavjud emas"
//         this.#balance -= amount
//         return `${amount} so'm yechildi. Balansda ${this.#balance} so'm qoldi`
//     }

//     getBalance() {
//        return `Hisobingizda ${this.#balance} so'm bor`
//     }
// }

// const myWallet = new Wallet(800)
// console.log(myWallet.addFunds(200));
// console.log(myWallet.spendFunds(500));
// console.log(myWallet.getBalance())

//7-masala
// class Notification {
//   constructor(message) {
//     this.message = message
//     this.date = new Date()  
//   }

//   sendNotification() {
//     return `[${this.date.toLocaleString()}] Notification: ${this.message} ✅`
//   }

//   clearNotification() {
//     this.message = ""
//     this.date = null
//     return "Notification cleared 🗑️"
//   }
// }


// const notif1 = new Notification(
//   "Salom sizni kirib kelgan yangi yil bilan tabriklayman"
// );
// console.log(notif1.sendNotification());
// console.log(notif1.clearNotification());



//////////////////////////////////////////////////////////////////////////////



// const nums = [1, 2, 3]
// const squares = nums.map((n) => n * 2)
// console.log(squares);

// const nums = [-1, 2, -3, 4, -6] 
// const filter = nums.filter(n => n > 0 && n % 2 === 0)
// console.log(filter);

// const nums = [2, 3, 4]
// const reduce = nums.reduce((a, b) => a * b)
// console.log(reduce);

// const users = [
//   { name: "Ali", age: 17 },
//   { name: "Vali", age: 20 }
// ]
// const find = users.find((u) => u.age > 17)
// console.log(find);

// const nums = [1, 3, -5]
// const some = nums.some((n) => n < 0)
// console.log(some);

// let str = "macbook windows anddd hell"
// let every = str.split(" ").every((w) => w.length > 3)
// console.log(every);

// const fruits = ["apple", "banana"]
// console.log(fruits.includes("apple"));

// let words = "olma anor nok shaftoli banan"
// let sort = words.split(" ").sort((a, b) => b.length - a.length)
// console.log(sort);