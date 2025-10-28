// Create an object
let person = {
  name: "Satheesh",
  age: 21,
  
  // Method
  sayHello: function() {
    console.log("Hello, my name is " + this.name + " and I am " + this.age + " years old.");
  }
};

// Access object properties
console.log("Name:", person.name); // Output: Satheesh
console.log("Age:", person.age);   // Output: 25

//  Modify object properties
person.name = "Arun";
person.age = 26;

console.log("Updated Name:", person.name); // Output: Arun
console.log("Updated Age:", person.age);   // Output: 26

// Call object method
person.sayHello();