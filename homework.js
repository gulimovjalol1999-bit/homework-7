//1-masala
// class Person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   greet() {
//     return `Salom mening ismim ${this.name}, yoshim ${this.age}da`;
//   }
// }

// const person1 = new Person("Ali", 17);

// console.log(person1.greet());

//2-masala
// class BankAccount {
//     #balance
//     constructor(initialBalance) {
//         this.#balance = initialBalance
//     }

//     deposit(amount) {
//         this.#balance += amount
//         return `Hisob to'ldirildi yangi balans:${this.#balance}`
//     }

//     withDraw(amount) {
//         if (this.#balance >= amount) {
//             this.#balance -= amount
//             return `Hisobdan ${amount} sum yechildi hozirgi hisob:${this.#balance}`
//         }else{
//             return "Hisobda yetarli mablag yo'q"
//         }
//     }

//     getBalance() {
//         return this.#balance
//     }
// }

// const account = new BankAccount(400)

// console.log(account.getBalance());

// console.log(account.deposit(100));

// console.log(account.withDraw(100));

//3-masala
// class Rectangle {
//     constructor(width, length) {
//         this.width = width
//         this.length = length
//     }

//     area() {
//         return `area = ${this.width * this.length}`
//     }

//     perimetr() {
//         return `Perimetr = ${2 * (this.width + this.length)}`
//     }
// }

// const rectangle = new Rectangle(10, 7)

// console.log(rectangle.area());

// console.log(rectangle.perimetr());

//4-masala
// class Student {
//     constructor(name, id, grades) {
//         this.name = name
//         this.id = id
//         this.grades = grades
//     }

//     calculateAverage() {
//         let sum = 0
//         for (let grade of this.grades) {
//             sum += grade
//         }
//         return (sum / this.grades.length).toFixed(2)
//     }
// }

// const student = new Student("Ali", "id43575", [5, 4, 5, 4, 5, 5, 5,])

// console.log(student.calculateAverage());

//5-masala
// class Clock {
//   constructor() {
//     this.currentTime = new Date();

//     setInterval(() => {
//       this.currentTime = new Date();
//     }, 1000);
//   }

//   displayTime() {
//     const hours = String(this.currentTime.getHours()).padStart(2, "0");
//     const minutes = String(this.currentTime.getMinutes()).padStart(2, "0");
//     const seconds = String(this.currentTime.getSeconds()).padStart(2, "0");

//     return `${hours}:${minutes}:${seconds}`;
//   }
// }

// const clock = new Clock();

// setInterval(() => {
//   console.log(clock.displayTime());
// }, 1000);

//6-masala
// class Employee {
//   constructor(name, position, salary) {
//     this.name = name;
//     this.position = position;
//     this.salary = salary;
//   }

//   giveRaise(percentage) {
//     if (percentage > 0) {
//       const raiseAmount = this.salary * (percentage / 100);
//       this.salary += raiseAmount;
//       return `${this.name}ning maoshi ${percentage}% ga oshirildi. yangi maosh ${this.salary}`;
//     } else {
//       return "Foiz musbat bolishi kerak";
//     }
//   }
// }

// const employee = new Employee("Erkebulan", "mma", 10000);

// console.log(employee.giveRaise(30));


//7-masala
// class Order {
//   constructor() {
//     this.items = []
//   }

//   addItem(item, quantity) {
//     if (quantity <= 0) {
//       console.log("Miqdor 0 dan katta bo‘lishi kerak")
//       return
//     }

//     const existingItem = this.items.find(
//       (i) => i.item.name === item.name
//     )

//     if (existingItem) {
//       existingItem.quantity += quantity
//     } else {
//       this.items.push({ item, quantity })
//     }
//   }

//   removeItem(item) {
//     this.items = this.items.filter(
//       (i) => i.item.name !== item.name
//     )
//   }

//   calculateTotal() {
//     return this.items.reduce((total, i) => {
//       return total + i.item.price * i.quantity
//     }, 0)
//   }
// }

// const order = new Order()

// const apple = { name: "Apple", price: 2 }
// const banana = { name: "Banana", price: 1 }

// order.addItem(apple, 3)
// order.addItem(banana, 5)
// order.addItem(apple, 2)

// console.log(order.calculateTotal())

// order.removeItem(banana)

// console.log(order.calculateTotal()) 


//8-masala
// class Calculator {
//     add(a, b) {
//         return a + b
//     }

//     subtract(a, b) {
//         return a - b
//     }

//     multiply(a, b) {
//         return a * b
//     }

//     divide(a, b) {
//         if (b === 0) {
//             return 0
//         }
//         return a / b
//     }
// }

// const calculator = new Calculator()

// console.log(calculator.divide(2, 0));


//9-masala
// class Stack {
//   constructor() {
//     this.items = []
//   }

//   push(value) {
//     this.items.push(value)
//   }

//   pop() {
//     if (this.isEmpty()) {
//       return "Stack bo‘sh"
//     }
//     return this.items.pop()
//   }

//   isEmpty() {
//     return this.items.length === 0
//   }
// }


// const stack = new Stack()
// console.log(stack.isEmpty()) 

// stack.push(10)
// stack.push(20)
// stack.push(30)

// console.log(stack.pop())     
// console.log(stack.pop())     
// console.log(stack.isEmpty())


//10-masala
// class Wehicle {
//     constructor(speed) {
//         this.speed = speed
//     }
// }

// class Car extends Wehicle {
//     constructor(speed, fuel){
//         super(speed)
//         this.fuel = fuel
//     }
// }

// const BMW = new Car(300, "Petrol")

// console.log(BMW.speed);
// console.log(BMW.fuel);







