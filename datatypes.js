"use strict";
let name="sneha"
let age=18;
let isLoggedIn=false;

let a = 25;        // number
let b = "25";      // string

console.log(a + 5);   // 30
console.log(b + 5);   // "255" (concatenation, addition nahi!)

let naam = "Sneha";
console.log(`Hello ${name}`);   // Hello Sneha

let city = "bengaluru";
console.log(city);     // bengaluru (variable ki value)
console.log("city");   // city (sirf text)

//  Primitive

//  7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const is_LoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

// const bigNumber = 3456543576654356754n

// Reference (Non primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];
let myObj = {
    name: "hitesh",
    age: 22,
}

const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof anotherId);

