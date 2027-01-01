'use strict';
// Assignment
// JavaScript Fundamentals - part 1
// var, let, const
/*
const country = 'India';
const continent = 'Asia';
let population = 160;

console.log(country);
console.log(continent);
console.log(population);

// Data type
// 1.

const isIsland = false;
let language;

console.log(typeof isIsland);
console.log(typeof population);
console.log(typeof country);
console.log(typeof continent);
console.log(typeof language);

language = 'English';
// isIsland = true;
// BAsic Operators

const halfpopulation = population / 2;
population++;
console.log(halfpopulation);

const finlandPop = 11;
console.log(population > finlandPop);
console.log(population > 33);

const description = country + ' is in ' + continent + ',' + ' and its ' + population + ' million people speak ' + language;
console.log(description);

// String and Template Literals

const description2 = `${country} is in ${continent}, and its ${population} million people speak ${language}`;
console.log(description2);

// Takind Decision: if/else Statement
if (population > 33) {
    console.log(`${country}'s populatiion is above average`);
} else {
    console.log(`${country}'s population is ${33 - population} million below average`);
}

// Type conversion and coercion

console.log('9' - '5'); // -> 4
console.log('19' - '13' + '17'); // -> 617
console.log('19' - '13' + 17); // -> 23
console.log('123' < 57); // -> false
console.log(5 + 6 + '4' + 9 - 4 - 2); // -> 1143

// Equality Operatirs: == vs ===
// const numNeighbours = Number(prompt('How many neighbour countries does your contry have?'));

// if (numNeighbours === 1) { // here === help to avoid type coercion
//     console.log('only 1 border!');
// } else if (numNeighbours > 1) {
//     console.log('more than 1 border');
// } else {
//     console.log('No border');
// }

// Logical Operators

if (language == 'English' && population < 50 && !isIsland) {
    console.log(`You should live ${country} :)`);
} else {
    console.log(`${country} does not meet your criteria :(`);
}

// the Switch Statement

// const language = 'English'

switch (language) {
    case 'Mandarin':
        console.log('MOST number of native speakers!');
        break;
    case 'Spanish':
        console.log('2nd place in number of native speakers');
        break;
    case 'English':
        console.log('3rd place');
        break;
    case 'Hindi':
        console.log('Number 4');
        break;
    case 'Arabic':
        console.log('5th most spoken language');
        break;
    default:
        console.log('Great language too :D');
        break;
}

// The onditional (Ternary) Operator

console.log(`${country}'s population is ${population > 33 ? 'above' : 'below'} average`);



// JavaScript Fundamental part - 2
// Functions

function describeCountry(country, populatiion, capaitalCity) {
    return `${country} has ${populatiion} million people and its capital city is ${capaitalCity}`
}

console.log(describeCountry('India', 160, 'New Delhi'));

const descPortugal = describeCountry('Portugal', 10, 'Lisbon');

const descGermany = describeCountry('Germany', 83, 'Berlin');
const descFinland = describeCountry('Finland', 6, 'Helsinki');

console.log(descPortugal, descGermany, descFinland);

// Function Declarations vs. Expressions


// function declarartion
function percentageOfWorld1(population) {
    return (population / 7900) * 100;
}

console.log(percentageOfWorld1(1600));
console.log(percentageOfWorld1(1441));
console.log(percentageOfWorld1(13));

// function expression
const percentageOfWorld2 = function (population) {
    return (population / 7900) * 100;
}

console.log(percentageOfWorld2(1600));
console.log(percentageOfWorld2(1441));
console.log(percentageOfWorld2(13));

// Arrow function

const percentageOfWorld3 = population => (population / 7900) * 100;

console.log(percentageOfWorld3(1700));

function describePopulation(country, population) {
    return `${country} has ${population} millions people, which is about ${Math.trunc(percentageOfWorld3(population))} % of the world`;
}

console.log(describePopulation('India', 1650));

// Introduction to Arrays

const populations = [1600, 1380, 14, 56]

console.log(populations.length === 4);

const percentages = [
    percentageOfWorld1(populations[0]),
    percentageOfWorld1(populations[1]),
    percentageOfWorld1(populations[2]),
    percentageOfWorld1(populations[3])
];

// for (let index = 0; index < populations.length; index++) {
//     percentages.push(percentageOfWorld1(populations[index]));
// }

console.log(percentages);

// .. basic arrays oprations

const neighbours = ['Pakistan', 'China', 'Nepal', 'Afganistan'];

neighbours.push('Utopia');
console.log(neighbours);

neighbours.pop();
console.log(neighbours);

if (!neighbours.includes('Germany')) {
    console.log('Probably not a central european country :D');
}

neighbours[neighbours.indexOf('Pakistan')] = 'Balochistan';
console.log(neighbours);

// Introduction to Objects

const myCountry = {
    country: 'India',
    capital: 'New Delhi',
    language: 'Hindi',
    populations: 1700,
    neighbours: ['Pakistan', 'China', 'Nepal', 'Afganistan']
}

// console.log(`${myCountry.country} has ${myCountry.populations} million ${myCountry['language']}-speaking people, ${myCountry.neighbours.length} neighbouring countries and a capital called ${myCountry.capital}`);

myCountry.populations += 2;
console.log(myCountry);

myCountry['populations'] -= 2;
console.log(myCountry);

myCountry.describe = function () {
    console.log(`${this.country} has ${this.populations} million ${this['language']}-speaking people, ${this.neighbours.length} neighbouring countries and a capital called ${this.capital}`);
}

myCountry.describe();

myCountry.cheakIsland = function () {
    this.isIsland = this.neighbours.length === 0 ? true : false;
}

myCountry.cheakIsland();
console.log(myCountry);

//  Iteration: The for Loop

for (let i = 1; i <= 50; i++) {
    console.log(`Voter number ${i} is currently voting`);
}

//  Looping Arrays, Breaking and Continuing
const percentages2 = [];

for (let i = 0; i < populations.length; i++) {
    percentages2.push(percentageOfWorld1(populations[i]));
}
console.log(percentages2);

// Looping Backwards and Loops in Loops

const listOfNeighbours = [['Canada', 'Mexico'], ['Spain'], ['Norway', 'Sweden', 'Russia']];

for (let i = 0; i < listOfNeighbours.length; i++) {
    for (let j = 0; j < listOfNeighbours[i].length; j++) {
        console.log(`Neighbour: ${listOfNeighbours[i][j]}`);
    }
}

//  The while Loop

const percentages3 = [];

let i = 0;
while (i < populations.length) {
    percentages3.push(percentageOfWorld1(populations[i]));
    i++;
}


console.log(percentages3);

// coding challenge #1

function BMI(mass, height) {
  return mass / height ** 2;
}

const BMIMark = BMI(78, 1.69);
const BMIJohn = BMI(92, 1.95);

const markHigherBMI = BMIMark > BMIJohn;

console.log(markHigherBMI);

// coding challenge #2
if (markHigherBMI) {
  console.log(`Mark's BMI (${BMIMark}) is higher than John's (${BMIJohn})`);
} else {
  console.log(`John's BMI (${BMIJohn}) is higher than Mark's (${BMIMark})`);
}

// Coding challenge #3
const avgDolphine = (97 + 112 + 101) / 3;
const avgKoalas = (109 + 95 + 123) / 3;
console.log(avgDolphine, avgKoalas);

if (avgDolphine > 100 && avgKoalas > 100 && avgDolphine > avgKoalas) {
  console.log("Dolphines win");
} else if (avgDolphine > 100 && avgKoalas > 100 && avgDolphine < avgKoalas) {
  console.log("koalas win");
} else if (avgDolphine > 100 && avgKoalas > 100 && avgDolphine === avgKoalas) {
  console.log("Its a draw");
} else {
  console.log("No one wins :(");
}

// Coding challenge #4

// const bill = prompt("Enter the bill amount");
const bill = 246;

const tip = 50 <= bill <= 300 ? bill * 0.15 : bill * 0.2;
console.log(tip);

const totalBill = bill + tip;
console.log();

// Coding Challenge #1

const calcAvg = (s1, s2, s3) => {
  return (s1 + s2 + s3) / 3;
};

const avgDol = calcAvg(85, 54, 41);
const avgKoals = calcAvg(23, 34, 27);

const cheakWinner = (avgDol, avgKoals) => {
  if (avgDol >= 2 * avgKoals) {
    console.log(`Dolphins win (${avgDol} vs. ${avgKoals})`);
  } else if (avgKoals >= 2 * avgDol) {
    console.log(`Koalas win (${avgKoals} vs. ${avgDol})`);
  } else {
    console.log("no one wins :)");
  }
};

cheakWinner(avgDol, avgKoals);

// Coding Challenge #2

const clacTip = (bill) => {
  return 50 <= bill <= 300 ? bill * 0.15 : bill * 0.2;
};

const bills = [125, 555, 44];
const tips = [];
// const tips = [clacTip(125), clacTip(555), clacTip(44)];

for (let index = 0; index < bills.length; index++) {
  tips.push(clacTip(bills[index]));
}
console.log(tips);

const total = [];
for (let index = 0; index < bills.length; index++) {
  total.push(bills[index] + tips[index]);
}

// Challenge #3

const Mark = {
  fullName: "Mark Miller",
  mass: 92,
  height: 1.95,
  calcBMI: function () {
    this.BMI = this.mass / this.height ** 2;
    return this.BMI;
  },
};
Mark.calcBMI();
console.log(Mark);

const john = {
  fullName: "John Smith",
  mass: 70,
  height: 1.65,
  calcBMI: function () {
    this.BMI = this.mass / this.height ** 2;
    return this.BMI;
  },
};
john.calcBMI();
console.log(john);

console.log(
  `${Mark.fullName}'s BMI(${Mark.BMI}) is ${Mark.BMI > john.BMI ? "higher" : "lower"} than the ${john.fullName}'s (${john.BMI})`,
);

// Challenge #4
const clacTip = (bill) => {
  return 50 <= bill <= 300 ? bill * 0.15 : bill * 0.2;
};

const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 53];
const tips = [];
const totals = [];

for (let i = 0; i < bills.length; i++) {
  tips.push(clacTip(bills[i]));
  totals.push(bills[i] + clacTip(bills[i]));
}
console.log(tips, totals);

const calcAvgerage = function (arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return sum / arr.length;
};

console.log(calcAvgerage(totals));

// Developer Skills & Editor Setup
//  Coding Challenge #1

const printForecast = (arr) => {
  let str = "";
  for (let i = 0; i < arr.length; i++) {
    str += `... ${arr[i]}ºC in ${i + 1} days`;
  }
  return str;
};
console.log(printForecast([17, 21, 23, -5, 34, 13]));


// scoping concepts

function clacAge(birthYear){
  const age = 2037 - birthYear;

  function printAge() {
    const output = `${firstName}, you are ${age}, born in ${birthYear}`;
    console.log(output);

    if(birthYear >= 1981 && birthYear <= 1996){
      var millenial = true;
      // creating new variable with same name as outer scope's variable
      const firstName ='Steven';

      // reassigning outer scope's variable 
      output = 'NEW OUTPUT';

      const str = `Oh, and you're a millenial ${firstName}`;
      console.log(str);

      function add(a, b){
        return a + b;
      }
    }
    // console.log(str); it will not execute b/c it is outside the scope of if block
    console.log(millenial);
    // console.log(add(2,3)); we cann't call the function outside the block in strict mode
    console.log(output);
  }
  printAge();
  return age;
}

const firstName = 'Shubham';

// hoisting
// variables
// console.log(me); undefined
// console.log(job); error
// console.log(year); error

var me = 'Jonas';
let job = 'Teacher';
const year = 1991;

//functions
console.log(addDecl(3, 4)); // we get 5 as it has hoisting 
// console.log(addExpr(2,3)); show error
// console.log(addArrow(2,4)); show error


function addDecl(a, b) {
  return a + b;
}

const addExpr = function (a, b) {
  return a + b;
}

const addArrow = (a, b) => a + b;

// example
if (!numProducts) deleteShoppingCart(); // it will execute the function b/c hoisting sets the value of var to to undefined

var numProducts = 10;

function deleteShoppingCart() {
  console.log('All Product deleted');
}

// this keyword
console.log(this); // this will point to window object

const calcAvg = function (birthyear) {
  console.log(2037 - birthyear);
  console.log(this); // undefined
};
calcAvg(2006);

const calcAvgArr = birthyear => {
  console.log(2037 - birthyear);
  console.log(this); // window object
};
calcAvg(2004);

const jonas = {
  year: 1991,
  calcAge: function () {
    console.log(this); // point to jonas object
    // here this keyword point to jonas b/c calcAge is calling by jonas object
    console.log(2037 - this.year);
  },
};

jonas.calcAge();

const matilda = {
  year: 2017,
};

matilda.calcAge = jonas.calcAge;
matilda.calcAge();

const f = jonas.calcAge;
f(); // it is simple function call so this is not defined

// regular function vs arrow function

const jonas = {
  firstName: 'Jonas',
  year: 1991,
  calcAge: function () {
    console.log(this);
    console.log(2037 - this.year);
  },
  greet: () => console.log(`hey, ${this.firstName}`),
  // above this is undefined b/c of arrow function this keyword points to its surrounding function or object that is windows
};

jonas.greet();

const jonas = {
  firstName: 'Jonas',
  year: 1991,
  calcAge: function () {
    console.log(this);
    console.log(2037 - this.year);

    // solution 1
    // const self = this
    // const isMillenial = function () {
    //   console.log(self);
    //   console.log(self.year >= 1981 && self.year <= 1996);
    //   // console.log(this.year >= 1981 && this.year <= 1996);

    // }


    // solutyion 2
    const isMillenial = () => {
      console.log(this);
      console.log(this.year >= 1981 && this.year <= 1996);
      // console.log(this.year >= 1981 && this.year <= 1996);

    };
    isMillenial();
  },
};
jonas.calcAge();

// Object reference

const jessica = {
  firstName: 'Jessica',
  lastName: 'Williams',
  age: 27,
};

// const marriedJessica = jessica;
// marriedJessica.lastName = 'Tiwari';

function marryPerson(originalPerson, newLastName) {
  originalPerson.lastName = newLastName;
  return originalPerson;
}

const marriedJessica = marryPerson(jessica, 'Devis');

console.log(marriedJessica.lastName);
console.log(jessica.lastName);
// both gives tiwari


const jessica1 = {
  firstName: 'Jessica',
  lastName: 'Williams',
  age: 27,
  family: ['Bob', 'Alice'],
};

// shallow copy
const jessicaCopy = { ...jessica1 };
jessicaCopy.lastName = 'Davis';

jessicaCopy.family.push('Alan');
jessicaCopy.family.push('Alena');

console.log('Before', jessica1);
console.log('After', jessicaCopy);

// Deep copy/clone

const jessicaClone = structuredClone(jessica1);
jessicaClone.family.push('Alan');
jessicaClone.family.push('Alena');

console.log('Original:' , jessica1);
console.log('clone:', jessicaClone);

const weekDays = ['mon', 'tues', 'wed', 'thu', 'fri', 'sat'];
const openingHours = {
    [weekDays[2]]: {
      open: 12,
      close: 22,
    },
    [weekDays[4]]: {
      open: 11,
      close: 23,
    },
    [weekDays[5]]: {
      open: 0, // open 24 hours
      close: 24,
    },
};

const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto', 'Mashroom Masala'],
  // ES6 enhanc
  openingHours,

  order(starterIndex, mainMenuIndex){
    return[this.starterMenu[starterIndex], this.mainMenu[mainMenuIndex]];
  },

  orderDelivery({starterIndex = 1, mainIndex = 0, time = '20:00', address,}) {
    console.log(`Order Received! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will be delivered to ${address} at ${time}`);
  },

  orderPasta(ing1, ing2, ing3){
    console.log(`Here is your delicious pasta with ${ing1}, ${ing2} and ${ing3}`);
  },

  orderPizza(mainIngredient, ...otherIngredients){
    const [main, others] = [mainIngredient, otherIngredients];
    console.log(main);
    console.log(others);
  },
};
// Working with string part :- 3

// split and join
console.log('a+very+nice+string'.split('+'));
console.log('Shubham Tiwari'.split(' '));

const [firstName, lastName] = 'Jonas Schmedtmann'.split(' ');

const newName = ['Mr.', firstName, lastName.toUpperCase()].join(' ');
console.log(newName);

const capitalName = function(name){
  const names = name.split(' ');
  const namesUpper = [];

  for (const word of names) {
    // namesUpper.push(word[0].toUpperCase() + word.slice(1));

    namesUpper.push(word.replace(word[0], word[0].toUpperCase()));
  }
  console.log(namesUpper.join(' '));
}

capitalName('jessica ann smith davis');

// padding

const message = 'Go to gate 23';
console.log(message.padStart(20, '*').padEnd(30, '*'));


const maskedCard = function(num){
  const str = num + '';
  const last = str.slice(-4);
  return last.padStart(str.length,'*');
};

console.log(maskedCard(5676474753568795));
console.log(maskedCard(458987564));



/*
////////////////////////////////////////
// Working with string part 2
// Fix capitalization in name
const passenger = 'jOnAS';
const passengerLower = passenger.toLowerCase();
const passengerCorrect =
  passengerLower[0].toUpperCase() + passengerLower.slice(1);

console.log(passengerCorrect);

// cheak email
const email = 'hello@shubh.io';
const loginEmail = '   Hello@Shubh.Io \n';
const lowerEmail = loginEmail.toLowerCase();
const trimmedEmail = loginEmail.trim();
console.log(trimmedEmail);

const normalizedEmail = loginEmail.toLowerCase().trim();
console.log(normalizedEmail);

// replacing
const priceGB = '288,97£';
const priceUS = priceGB.replace('£', '$');
console.log(priceUS);

const announcement =
  'All passengers come to bording door 23. Boarding door 23!';

console.log(announcement.replace('door', 'gate'));
console.log(announcement.replaceAll('door', 'gate'));

// Booleans
const plane = 'A32neo';
console.log(plane.includes('A320'));

// practise exercise

const cheakBaggage = function(items){
  const baggage = items.toLowerCase();

  if(baggage.includes('knife') || baggage.includes('gun')){
    console.log('You are not allowed on board');
  }else{
    console.log('Welcome aboard!');
  }
};

cheakBaggage('I have a laptop, some food and a pocket Knife');
cheakBaggage('Socks and camera');
cheakBaggage('Got some snacks and a gun for protection');


////////////////////////////////////
// working with string part - 1

const airline = 'TAP Air Portugal';
// const plane = 'A232';

console.log(plane[0]);
console.log(plane[1]);
console.log('A454e'[4]);

console.log(airline.length);

console.log(airline.indexOf('r'));
console.log(airline.lastIndexOf('r'));

console.log(airline.slice(4));
console.log(airline.slice(4, 7));

console.log(airline.slice(0, airline.indexOf(' ')));
console.log(airline.slice(airline.lastIndexOf(' ') + 1));

console.log(airline.slice(-3));
console.log(airline.slice(1, -3));

const cheakMiddleSeat = function (seat) {
  // B and E are middle

  const s = seat.slice(-1);
  if (s === 'B' || s === 'E') console.log('You got the middle seat');
  else console.log('You got lucky');
};

cheakMiddleSeat('11B');
cheakMiddleSeat('14C');
cheakMiddleSeat('1E');

console.log(airline.toLowerCase());
console.log(airline.toUpperCase());

////////////////////////////////
// MAps
const question = new Map([
  ['question', 'Whst is the best programming language in the world'],
  [1, 'C'],
  [2, 'Java'],
  [3, 'JavaScript'],
  ['correct', 3],
  [true, 'Correct'],
  [false, 'Try again!'],
]);
console.log(question);

//Convert Object to map
console.log(Object.entries(openingHours));

const hoursMap = new Map(Object.entries(openingHours));
console.log(hoursMap);


//Quiz App
console.log(question.get('question'));
for (const [key, value] of question){
  if(typeof key === 'number'){
    console.log(`Answer ${key}: ${value}`);
  }
}
const answer = Number(prompt("Your answer"));
console.log(answer);

// if (answer === 3) {
//   console.log(question.get(true));
// } else {
//   console.log(question.get(false));
// }

// answer === question.get("correct")
//   ? console.log(question.get(true))
//   : console.log(question.get(false));

console.log(question.get(answer === question.get("correct")));

// Convert map to array
console.log([...question]);
console.log(question.entries());
console.log([...question.keys()]);
console.log([...question.values()]);




/////////////////////////////////////
//maps
const rest = new Map();

rest.set('name', 'Classico Italiano');
rest.set(1, 'Firenze, Italy');

console.log(rest.set(2, 'Lisbon, Portugal'));

rest
  .set("categories", ["Italian", "Pizeria", "Vehetaian", "Organic"])
  .set("open", 11)
  .set("close", 23)
  .set(true, "We are open :D")
  .set(false, "We are closed :(");

console.log(rest.set("name"));
console.log(rest.get(true));
console.log(rest.get(1));

const time = 21;
rest.get(time > rest.get("open") && time < rest.get("close"));

console.log(rest.has("categories"));
rest.delete(2);
console.log(rest);
console.log(rest.size);

const arr = [1, 2];
rest.set(arr, "Test");
rest.set(document.querySelector("h1"), "Heading");
console.log(rest);
console.log(rest.size);

console.log(rest.get(arr));


//////////////////////////////////
// New Operations to make Sets Useful

const italianFoods = new Set([
  'pasta',
  'gnocchi',
  'tomatoes',
  'olive oil',
  'garlic',
  'basil',
]);

const mexicanFood = new Set([
  'tortillas',
  'beans',
  'rice',
  'tomatoes',
  'avocado',
  'garlic',
]);

const commonFoods = italianFoods.intersection(mexicanFood);
console.log(commonFoods);
console.log([...commonFoods]);

const italianMexicanFusion = italianFoods.union(mexicanFood);
console.log('Union:', italianMexicanFusion);

console.log([...new Set([...italianFoods, ...mexicanFood])]);

const uniqueItalianFood = italianFoods.difference(mexicanFood);
console.log('Differnce italian', uniqueItalianFood);

const uniqueItalianAndMexicanFood = italianFoods.symmetricDifference(mexicanFood);
console.log(uniqueItalianAndMexicanFood);


////////////////////////////////////
// sets

const ordersSet = new Set([
  'Pizza',
  'Pizza',
  'Pasta',
  'Risotto',
  'Pasta',
  'Pizza',
]);
console.log(ordersSet);

console.log(new Set('Jonas'));

console.log(ordersSet.size);
console.log(ordersSet.has('Pizza'));
console.log(ordersSet.has('Bread'));
ordersSet.add('Garlic Bread');
ordersSet.add('Garlic Bread');

ordersSet.delete('Risotto');
console.log(ordersSet);

for(const order of ordersSet) console.log(order);

// Example
const staff = ['Waiter', 'Chef', 'Waiter', 'Manager', 'Chef', 'Waiter'];
const staffUnique = [...new Set(staff)];
console.log(staffUnique);


//////////////////////////////////////
// Propety NAMES
const properties = Object.keys(openingHours);
console.log(properties);

let openStr = `We are open ${properties.length} days: `;

for(const day of properties){
  openStr += `${day}, `;
}

console.log(openStr);

// Property Values
const values = Object.values(openingHours);
console.log(values);

// Entire object
const entries = Object.entries(openingHours);
console.log(entries);
for (const [key, {open, close}] of entries){
  console.log(`On ${key} we open at ${open} and close at ${close}`);
}



///////////////////////////////////\
// Optional chaining
if(restaurant.openingHours && restaurant.openingHours.mon)
  console.log(restaurant.openingHours.mon.open);

  // WITH optional chaining

console.log(restaurant.openingHours.mon?.open);
console.log(restaurant.openingHours?.mon?.open);

// Example
const days = ['mon', 'tues', 'wed', 'thu', 'fri', 'sat'];

for(const day of days){
  const open = restaurant.openingHours[day]?.open ?? 'closed'
  console.log(`On ${day}, we open at ${open}`);
}


restaurant.orderDelivery({
  time: '22:30',
  address: 'Delhi',
  mainIndex: 2,
  starterIndex: 2,
})
////////////////////////
// for-of loop`

const menu = [...restaurant.mainMenu, ...restaurant.starterMenu];

for(let i of menu) console.log(i);

for(const [i, el] of menu.entries()) console.log(`${i + 1}: ${el}`);


//////////////////////////
//Destructing Objects

const {name, openingHours, categories} = restaurant;
console.log(name, openingHours, categories);

// Giving default values

const {menu = [], starterMenu: starter = []} = restaurant;

console.log(menu, starter);

// mutating variables

let a = 234;
let b =343;

const obj = {a: 3, b: 4, c:6};

({a, b} = obj);

console.log(a, b);

//nested object

const {fri: {open: o, close: c}} = openingHours;
console.log(o, c);


//////////////////////
// Destructing Arrrays
const arr = [1, 2, 3];
const a = arr[0];
const b = arr[1];
const c = arr[2];

const [x, y, z] = arr;
console.log(x, y, z);
let [main, , secondary] = restaurant.categories;
console.log(main, secondary);
// switching variables
[main, secondary] = [secondary, main];
console.log(main, secondary);

const [starter, mainCourse] = restaurant.order(2, 0);
console.log(starter, mainCourse);

//defult values
const [p=1,q=1,r=1] = [2,4];
console.log(p,q,r);

// Spread operator

const arr = [6,7,8];

const badNewArr = [1,2,3,arr[0], arr[1], arr[2]];
console.log(badNewArr);

const newArr = [1, 2, ...arr];
console.log(newArr);

const newMenu = [...restaurant.mainMenu, 'Gnocci'];
console.log(newMenu);

// copy arrays
const mainMenuCopy = [...restaurant.mainMenu];

//join 2 arrays
const menu = [...restaurant.mainMenu, ...restaurant.starterMenu];
console.log(menu);

const str = 'Shubham';
const letters = [...str, ' ', 'S.'];
console.log(letters);
console.log(...str);

const ingredients = [prompt('Let\'s make pasta!, Ingredient 1?'), prompt('Ingredient 2?'), prompt('Ingredient 3?')];

console.log(ingredients);

restaurant.orderPasta(...ingredients);

// objects
const newRestaurant = { foundedIn: 1998, ...restaurant, founder: 'Guiseppe'};
console.log(newRestaurant);

const restaurantCopy = {...restaurant};
restaurantCopy.name = 'Ristorante Roma';
console.log(restaurantCopy.name);
console.log(restaurant.name);



//SPREAD, b/c on RIGHT side of = 
const arry = [1, 2, ...[3,4]];
// REST, because on Left side of =
const [a, b, ...others] = [1, 2, 3, 4, 5,];
console.log(a, b, others);

const {sat, ...weekdays} = restaurant.openingHours;
console.log(weekdays);

const add = function(...num){
  let sum = 0;
  for(let i = 0; i < num.length; i++){
    sum += num[i];
  }
  console.log(sum);
}

add(1,23,4);
add(4,5,6,7,8,9,3);
add(91,35,6,7,8,9,8,7,564)

const x =[2,4,5,6];
add(...x);

console.log('----OR----');
// Use ANY data type, return ANY data type,short-circuiting

console.log(3 || 'Jonas');
console.log('' || 'jonas');
console.log(true || 0);
console.log(undefined || null);

console.log(undefined || 0 || '' || 'Hello' || 23 || null);

restaurant.guests = 23;
const guest1 = restaurant.guests ? restaurant.guests : 10;
console.log(guest1);

const guest2 = restaurant.guests || 10;
console.log(guest2);

console.log('----AND----');

console.log(0 && 'Jonas');
console.log(7 && 'Jonas');
console.log('hello' && 23 && null && 0);

// Practise example
if(restaurant.orderPizza){
  restaurant.orderPizza('mushroom', 'spinach');
}

restaurant.orderPizza && restaurant.orderPizza('mushroom', 'spinach', 'tomato');

restaurant.numGuests = 0;
const guests = restaurant.numGuests || 10;
console.log(guests);

// Nullish: null and undefined (NOT 0 or '')

const guestCorrect = restaurant.numGuests ?? 10;
console.log(guestCorrect);

// Logical assignment operator

const rest1 = {
  name: 'Capri',
  numGuests: 0,
};

const rest2 = {
  name: 'La Pizza',
  owner: 'Giovanni Rossi',
};

// OR assignment operator
// rest1.numGuests = rest1.numGuests || 10;
// rest2.numGuests = rest2.numGuests || 10;
// rest1.numGuests ||= 10;
// rest2.numGuests ||= 10;

// nullish assignment operator(null or undefined)
rest1.numGuests ??= 10;
rest2.numGuests ??= 10;




// rest2.owner = rest2.owner && '<ANYONMUS>'
// rest1.owner = rest1.owner || '<ANYONMUS>'

// AND assignment operator
rest2.owner &&= '<ANYONMUS>'
rest1.owner &&= '<ANYONMUS>'


console.log(rest1);
console.log(rest2);



////////////////////////////////////////

// More About function
// Default parameters

const bookings = [];

const createBooking = function (
  flightNum,
  numPassemgers = 1,
  price = 190 * numPassemgers,
) {
  const booking = {
    flightNum,
    numPassemgers,
    price,
  };
  console.log(booking);
  bookings.push(booking);
};

createBooking('LH123');
createBooking('LH123', 2, 880);
createBooking('LH123', 2);
createBooking('LH123', 5);


const flight = 'LH121';
const jonas = {
  name: 'Jonas Schmedtmann',
  passport: 44564642343,
};

const cheakIn = function (flightNum, passenger) {
  flightNum = 'LH999';
  passenger.name = 'Mr. ' + passenger.name;

  if (passenger.passport === 44564642343) {
    // alert('Cheaked In!');
  } else {
    alert('Wrong passport');
  }
};

cheakIn(flight, jonas);
console.log(flight);
console.log(jonas);


// Is the same as doing

const newPassport = function(person){
  person.passport = Math.trunc(Math.random() * 10000000000);
}

newPassport(jonas);
cheakIn(flight, jonas)

////////////////////////////////

const oneWord = function(str){
  return str.replace(/ /g,'').toLowerCase();
};

const upperFirstWord = function(str){
  const [first, ...other] = str.split(' ');
  return [first.toUpperCase(), ...other].join(' ');
};

// Higher order function

const transformer = function(str, fn){
  console.log(`Original string: ${str}`);
  console.log(`Transformed string: ${fn(str)}`);
  console.log(`transformed by: ${fn.name}`);
}

transformer('JavaScript is the best!', upperFirstWord);

transformer('JavaScript is the best!', oneWord);

// JS use callbacks all the time
const high5 = function() {
  console.log('👋');
}

document.body.addEventListener('click', high5);

['shubh', 'ram', 'sam'].forEach(high5)


///////////////////
// Functions returning function

const greet = function(greeting) {
  return function(name) {
    console.log(`${greeting} ${name}`);
  }
}

const greeterHey = greet('Hey');
greeterHey('jonas');
greeterHey('Shubh');

const greetArrow = greeting => name => console.log(`${greeting} ${name}`);

greetArrow('Hello')('Shubham');


///////////////////////////////////////
// the call and apply method

const airIndia = {
  airline: 'AirIndia',
  iataCode: 'AI',
  booking: [],
  book(flightNum, name) {
    console.log(`${name} booked a seat on ${this.iataCode}${flightNum}`);

    this.booking.push({ flight: `${this.airline}${flightNum}`, name });
  },
};

airIndia.book(232, 'Shubham Tiwari');
airIndia.book(324, 'John Smith');
console.log(airIndia);

const eurowings = {
  airline: 'EuroWings',
  iataCode: 'EW',
  booking: [],
};

const book = airIndia.book;

// does not work
// book(23, 'Shubh')

book.call(eurowings, 23, 'Sarah Williams');
console.log(eurowings);

book.call(airIndia, 23, 'Sarah Williams');
console.log(airIndia);

const swiss = {
  airline: 'Swiss Air Lines',
  iataCode: 'LX',
  booking: [],
};

book.call(swiss, 23, 'Shubham');
console.log(swiss);

// Apply method

const flightData = [583, 'George Cooper'];
book.apply(swiss, flightData);
console.log(swiss);

book.call(swiss, ...flightData);

// Bind method

const bookEW = book.bind(eurowings);
const bookLH = book.bind(airIndia);
const bookLX = book.bind(swiss);

bookEW(23, 'Sharah');

const bookEW23 = book.bind(airIndia, 23);
bookEW23('Shubham');
bookEW23('Martha Cooper');

// with event listner

airIndia.planes = 300;
airIndia.buyNewPlane = function(){
  console.log(this);

  this.planes++;
  console.log(this.planes);
};

document
  .querySelector('.buy')
  .addEventListener('click', airIndia.buyNewPlane.bind(airIndia));

// partial application

const addTax = (rate, value) => value + value * rate;

console.log(0.5, 477);

const addVAT = addTax.bind(null, 0.23);
// addVAT = value => value + value * rate

console.log(addVAT(100));
console.log(addVAT(23));

const addTaxRate = function(rate){
  return function(value){
    return value + value * rate;
  }
}

console.log(addTaxRate(0.23)(100));
const addVAT2 = addTaxRate(0.23);
console.log(addVAT2(100));
console.log(addVAT2(23));


// immediately invoked function expression

(function () {
  console.log('This will never run again');
})();

(() => console.log('This will NOT run again'))();

// CLOUSERS

const secureBooking = function () {
  let passenger = 0;

  return function () {
    passenger++;
    console.log(`${passenger} ${passenger === 1 ? 'passenger' : 'passengers'}`);
  };
};

const booker = secureBooking();

booker();
booker();
booker();

// more of closure

// Example 1
let f;

const g = function(){
  const a = 10;

  f = function(){
    console.log(a * 10);
  };
};

const h = function(){
  const b = 777;
  f = function(){
    console.log(b * 2);
  };
};

g();
f();

// Re-assigning f function
h();
f();

// example 2

const boardPassenger = function(n, wait){
  const perGroup = n / 3;

  setTimeout(function(){
    console.log(`We are now boarding ${n} passengers`);
    console.log(`There are 3 groups, each with ${perGroup} passengers`);
  }, wait * 1000);

  console.log(`Will start boarding in ${wait} seconds`);
}

boardPassenger(180, 3);


/////////////////////////////
// Arrays methods

let arr = ['a', 'b', 'c', 'd', 'e'];

// SLICE

console.log(arr.slice(3));
console.log(arr.slice(2,4));
console.log(arr.slice(-2));
console.log(arr.slice(-1));

// Splice

arr.splice(-1);
console.log(arr);
arr.splice(1,2);
console.log(arr);

// REVERSE
arr = ['a', 'b', 'c', 'd', 'e'];
const arr2 = ['j','i','h','g', 'j'];
console.log(arr2.reverse());
console.log(arr2);

// CONCAT
const letters = arr.concat(arr2);
console.log(letters);
console.log([...arr, ...arr2]);

// JOIN
console.log((letters.join('-')));



// AT method

const arr = [1, 6,68];
console.log(arr[0]);
console.log(arr.at(0));

//getting last elment;
console.log(arr[arr.length - 1]);
console.log(arr.slice(-1)[0]);
console.log(arr.at(-1));



const movements = [234, 644, -434, 780, -987, 345, 100];

// for(const movement of movements){
for (const [i, movement] of movements.entries()) {
  if (movement > 0) {
    console.log(`Movement ${i}: You Deposited ${movement}`);
  } else {
    console.log(`Movement ${i}: You Withdrew ${Math.abs(movement)}`);
  }
}

console.log('---FOREACH---');

movements.forEach(function(movement, i , arr){
   if(movement > 0){
    console.log(`Movement ${i}: You Deposited ${movement}`);
  }else{
    console.log(`Movement ${i}: You Withdrew ${Math.abs(movement)}`);
  }
});

// for maps

const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

currencies.forEach(function(value, key, map){
  console.log(`${key}: ${value}`);
});

// sets

const currenciesUnique = new Set(['USD', 'GBP', 'USD', 'EUR', 'EUR']);
console.log(currenciesUnique);
currenciesUnique.forEach(function(value, key, set){
  console.log(`${key}: ${value}`);
})


// map method
const movements = [234, 644, -434, 780, -987, 345, 100];

const eurToUsd = 1.1;

// const movementsUSD = movements.map(function(mov){
//   return mov * eurToUsd;
// });
const movementsUSD = movements.map((mov) => mov * eurToUsd);
console.log(movements);
console.log(movementsUSD);

// doing same as above by for-of method

const movementsUSDfor = [];
for (const mov of movements) movementsUSDfor.push(mov * eurToUsd);
console.log(movementsUSDfor);

const movementsDescriptions = movements.map((mov, i) => {
  // if (mov > 0) {
  //   return `Movement ${i + 1}: You deposited ${mov}`;
  // } else {
  //   return `Movement ${i + 1}: You withdrew ${Math.abs(mov)}`;
  // }

  `Movement ${i + 1}: You ${mov > 0 ? 'deposited' : 'withdrew'} ${Math.abs(mov)}`;
});

console.log(movementsDescriptions);



//filter methods

const movements = [234, 644, -434, 780, -987, 345, 100];

const deposits = movements.filter(function(mov){
  return mov > 0;
});
console.log(movements);
console.log(deposits);

const depositsFor = [];
for (const mov of movements) if(mov > 0)
  depositsFor.push(mov);

console.log(depositsFor);

const withdrawals = movements.filter(mov => mov < 0);
console.log(withdrawals);



// reduce method

const movements = [234, 644, -434, 780, -987, 345, 100];

const balance = movements.reduce(function(acc, cur,i,arr){
  console.log(`Iteration ${i} : ${acc}`);
  return  acc + cur;
}, 0);

console.log(balance);

// maximum value 

const maxValue = movements.reduce(function(acc, cur){
  if(cur <  acc) return acc;
  else
  return cur;
}, movements[0]);

console.log(maxValue);



const movements = [234, 644, -434, 780, -987, 345, 100];
const eurToUsd = 1.1;

const totalDepositeUSD = movements
  .filter((mov) => mov > 0)
  .map((mov) => mov * eurToUsd)
  .reduce((acc, cur) => acc + cur, 0);

console.log(totalDepositeUSD);


const movements = [234, 644, -434, 7890, -987, 345, 100];

const firstWithdrawal = movements.find((mov) => mov < 0);
console.log(movements);
console.log(firstWithdrawal);

/////////////////////
// the new findLast and findLastIndex Methods

const lastWithdrawal = movements.findLast((mov) => mov < 0);
console.log(lastWithdrawal);

const lastWithdrawalIndex = movements.findLastIndex(mov => mov < 0);
console.log(lastWithdrawalIndex);

// 'Your last large movement was X movements ago'

const largeMov = movements.findLastIndex(mov => Math.abs(mov > 2000));

console.log(`Your last large movement was ${largeMov} movements ago`);


// Equality 
console.log(movements.includes(-100));

// some and every method
// condition
const anyDeposits = movements.some(mov => mov > 0);
console.log(anyDeposits);

// every

console.log(movements.every(mov => mov > 0));



// flat and flatmap
const arr = [[1, 2, 3], [4, 5, 6], 7, 8];
console.log(arr.flat());

const arrDeep = [[[1, 2], 3], [4, [5, 6]], 7, 8];
console.log(arrDeep.flat(2));

// sorting in arrays

const owner = ['Shubham', 'Vikash', 'Bala', 'Adam'];
console.log(owner.sort());

const movements = [234, 644, -434, 7890, -987, 345, 100];

// console.log(movements.sort());

// return < 0, A,B (keep order)
// return > 0, A, B (switch order)

//Ascending
// movements.sort((a, b) => {
//   if(a > b) return 1;
//   if(b > a) return -1;
// });
movements.sort((a, b) => a - b);
console.log(movements);


// decending
movements.sort((a, b) => {
  // if(a > b) return -1;
  // if(b > a) return 1;
  b - a
});
console.log(movements);


const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
  type: 'premium',
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
  type: 'standard',
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
  type: 'premium',
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
  type: 'basic',
};

const accounts = [account1, account2, account3, account4];

const groupedByActivity = Object.groupBy(accounts, (acc) => {
  const movementCount = acc.movements.length;

  if (movementCount >= 8) return 'very active';
  if (movementCount >= 4) return 'active';
  if (movementCount >= 1) return 'moderate';
  return 'inactive';
});

console.log(groupedByActivity);

// const groupedAccounts = Object.groupBy(accounts, (acc) => acc.type);

const groupedAccounts = Object.groupBy(accounts, ({type}) => type);
console.log(groupedAccounts);



// more ways to create and fill arrays

console.log([1, 2, 3, 4, 5, 6]);
console.log(new Array(1, 2, 34, 4, 56, 7, 8));

// Empty Arrays and fill method
const x = new Array(7);
console.log(x);

x.fill(1, 3, 5);
console.log(x);

x.fill(23, 2, 6);
console.log(x);

// Array.from

const y = Array.from({ length: 7 }, () => 1);
console.log(y);

const z = Array.from({ length: 7 }, (_, i) => i + 1);
console.log(z);

const randomdice = Array.from({ length: 100 }, () =>
  Math.trunc(Math.random() * 6 + 1),
);
console.log(randomdice);


const movements = [234, 644, -434, 7890, -987, 345, 100];

console.log(movements);
// const reverseMov = movements.reverse();
// const reverseMov = movements.slice().reverse();
const reverseMov = movements.toReversed();
console.log(reverseMov);
console.log(movements);

// changing el
// movements[0] = 209;
const newMov = movements.with(1, 2000);
console.log(newMov);
console.log(movements);


///////////////////////////////////////
// nummbers , dates , intl and timers

console.log(23 === 23.0);


// Decimal base 10  - 0 to 9 
// binary base 2 - 0 & 1

console.log(0.1 + 0.2);
console.log(0.1 + 0.2 === 0.3); // false

// Conversion;

console.log(Number('23'));
console.log(+'23');

// Parsing
console.log(Number.parseInt('30px')); //30
console.log(Number.parseInt('we30')); // NaN

console.log(Number.parseInt('    2.5rem')); // 2
console.log(Number.parseFloat('2.5rem  ')); // 2.5

// console.log(parseFloat('  45rem  '));

console.log(Number.isNaN(20)); // false
console.log(Number.isNaN('20')); // false
console.log(Number.isNaN(+'20X')); // true
console.log(Number.isNaN(20 / 3)); // false

// cheaking if value is number
console.log(Number.isFinite(20)); // true
console.log(Number.isFinite('20')); // false
console.log(Number.isFinite(+'20X'));// false
console.log(Number.isFinite(23 / 0)); // false

////////////////////////////////
// Math and round

console.log(Math.sqrt(25));
console.log(25 ** (1 / 2));
console.log(8 ** (1 / 3));

console.log(Math.max(5, 18, 23, 11, 2));
console.log(Math.max(5, 18, '23', 11, 2)); //23
console.log(Math.max(5, 18, '23px', 11, 2)); // NaN

console.log(Math.min(5, 18, 23, 11, 2));

// area of circle with radius 10px
console.log(Math.PI * Number.parseFloat('10px') ** 2);

console.log(Math.trunc(Math.random() * 6) + 1);

const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

console.log(randomInt(10, 20));

// rounding integer

console.log(Math.round(23.3));
console.log(Math.round(23.9));

console.log(Math.ceil(23.3));
console.log(Math.ceil(23.9));

console.log(Math.floor(23.4));
console.log(Math.floor(23.9));

console.log(Math.trunc(23.3));

console.log(Math.trunc(-23.3));
console.log(Math.floor(-23.3));

// Rounding decimals
console.log((2.7).toFixed(0));
console.log((2.7).toFixed(3));
console.log((2.75645).toFixed(2));
console.log(+(2.756).toFixed(2));

// remaider operator

console.log(5 % 2);
console.log(5 / 2);


console.log(6 % 2);
console.log(6 / 2);

console.log(7 % 2);
console.log(7 / 2);

const isEven = n => n % 2 === 0;
console.log(isEven(4));
console.log(isEven(41));
console.log(isEven(454));

// numeric separator

const num = 12_323_354;
console.log(num);


// BigInt

console.log(2 ** 53 - 1);
console.log(Number.MAX_SAFE_INTEGER);
console.log(2 ** 53 + 1);

console.log(5647547865795684573264428709n);

console.log(BigInt(564754728709));

console.log(100000n + 1000000n);

const huge = 86557645347643264899687n;
const num = 635476;
console.log(huge + BigInt(num));

// exception
console.log(20n > 2);
console.log(20n === 20);
console.log(20n == '20');

// Date and time

const now = new Date();
console.log(now);

console.log(new Date('Nov 27 2026 02:17:27'));
console.log(new Date('December 24, 2026'));
console.log(new Date(0));
console.log(new Date(2037, 10, 19, 10, 15, 24, 5));
console.log(new Date(2037, 10, 19));

// Working with date
const future = new Date(2026, 11, 23, 12, 43);

console.log(future);
console.log(future.getFullYear());
console.log(future.getMonth());
console.log(future.getDate());
console.log(future.getDay());
console.log(future.getHours());
console.log(future.getMinutes());
console.log(future.getSeconds());
console.log(future.toISOString());
console.log(future.getTime());

console.log(new Date(1798009980000));

console.log(Date.now());

future.setFullYear(2040);
console.log(future);


const future = new Date(2026, 11, 23, 12, 43);
console.log(+future); // changing to number value

const calcDaysPassed = (date1, date2) => Math.abs((date2 - date1) / (1000 * 60 * 60 * 24));

const day1 = calcDaysPassed(new Date(2037, 3,4), new Date(2037, 3,14));
console.log(day1);


const num = 567887789.82;

const options ={
  style: 'unit',
  unit: 'mile-per-hour',
}

console.log('US:     ',new Intl.NumberFormat('en-US',options).format(num));
console.log('Germany:',new Intl.NumberFormat('de-DE', options).format(num));
console.log('India:   ',new Intl.NumberFormat('hi-IN', options).format(num));
console.log(navigator.language, new Intl.NumberFormat(navigator.language).format(num));


const ingredients = ['olives', 'spinach'];
const pizzaTimer = setTimeout(
  (ing1, ing2) => console.log(`Here is your pizza with ${ing1} and ${ing2}`),
  3000,
  ...ingredients,
);
console.log('Waiting...');

if (ingredients.includes('spinach')) clearTimeout(pizzaTimer);

// setinterval

setInterval(function () {
  const options = {
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  }
  const now = new Date();
  console.log(new Intl.DateTimeFormat(navigation.language, options).format(now));
}, 1000);

// Dom manipulation

console.log(document.documentElement);
console.log(document.head);
console.log(document.body);

document.querySelector('.header');
document.querySelectorAll('.section');

// Creating and inserting elements
// .insertAdjacentHTML

const message = document.createElement('.div');
message.classList.add('cookie-message');
message.innerHTML =
  'We use cookied for improved functionality and analytics. <button class= "btn btn--close-cookie">Got it! </button>';

Headers.prepend(message);

// for the upside of the web page
header.prepend(message);

/// for ow side of the web page
header.append(message);

//it insert it both place
// header.append(message.cloneNode(true));

// header.before(message);
// header.after(message);

// delete elements

document
  .querySelector('.btn--close-cookie')
  .addEventListener('click', function () {
    // message.remove();
    message.parentElement.removeChild(message);
  });

// Lecture :- Styles, Attributes and Classes

message.style.background = '#37383d';
message.style.width = '120%';

console.log(message.style.color);
console.log(message.style.backgroundColor);

console.log(getComputedStyle(message).color);
console.log(getComputedStyle(message).height);

message.style.height =
  Number.parseFloat(getComputedStyle(message).height, 10) + 30 + 'px';

//use to change the color of selected document
document.documentElement.style.setProperty('--color-primary', 'orangered');

// attributes

const logo = document.querySelector('.nav__logo');
console.log(logo.alt);
console.log(logo.className);

logo.alt = 'Beatiful minimalist logo';

// Non-Standard
console.log(logo.designer); // it gives undefined as it is not a property of images
console.log(logo.getAttribute('designer'));

logo.setAttribute('company', 'Bankist');

console.log(logo.src);
console.log(logo.getAttribute('src'));

const link = document.querySelector('.nav__link--btn');
console.log(link.href);
console.log(link.getAttribute('href'));

// Data Attributes
console.log(logo.dataset.versionNumber);

// Classes

logo.classList.add('c', 'j');
logo.classList.remove('c', 'j');
logo.classList.toggle('c');
logo.classList.contains('c'); // not include

//Don't use
// b/c this will override all the classes
logo.className = 'jonas';

// Lecture :- Implementing Smooth Scrolling

// to select the button
const btnScrollTo = document.querySelector('.btn--scroll-to');

// to select the section to which we have to go
const section1 = document.querySelector('#section--1');

btnScrollTo.addEventListener('click', function (e) {
  // to get the coordinate to which we have to go
  const s1coords = section1.getBoundingClientRect();
  console.log(s1coords);

  console.log(e.target.getBoundingClientRect());

  // it is use to show the coordinates b/w the top of web browser
  console.log('Current scroll(X/Y', window.scrollX, window.scrollY);

  console.log(
    'height/wigth viewport',
    document.documentElement.clientHeight,
    document.documentElement.clientWidth,
  );

  // Scrolling //

  // old ways

  // window.scrollTo(
  //   s1coords.left + window.scrollX,
  //   s1coords.top + window.scrollY,
  // );

  // window.scrollTo({
  //   left: s1coords.left + window.scrollX,
  //   top: s1coords.top + window.scrollY,
  //   behavior: 'smooth',
  // });

  section1.scrollIntoView({ behavior: 'smooth' });
});

// Lecture :- Types of Events and Event Handlers

const h1 = document.querySelector('h1');

const alertH1 = function (e) {
  alert('addEventListener: Great! You are reading the heading :D ');

  // it use to remove the eventListerner
  // we can use it anywhere
  // h1.removeEventListener('mouseenter', alertH1);
};

h1.addEventListener('mouseenter', alertH1);

setTimeout(() => h1.removeEventListener('mouseenter', alertH1), 3000);

// h1.onmouseenter = function (e) {
//   alert('onmouseenter: Great! You are reading the heading :D');
// };

// Lecture :- Event propagation

// rgb(255,255,255)

const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1) + min);

const randomColor = () =>
  `rgb(${randomInt(0, 255)}, ${randomInt(0, 255)},${randomInt(0, 255)})`;

console.log(randomColor(0, 255));

// here we can see the the bubbling phase

document.querySelector('.nav__link').addEventListener('click', function (e) {
  this.style.backgroundColor = randomColor();
  console.log('LINK', e.target, e.currentTarget);
  console.log(e.currentTarget === this);

  /// stop propagation

  // e.stopPropagation();
});

// as we click on features option in nav bar the event created has to follow it to target phase in which it travels to the all the parent elements of it as the event happens in document root and it has to travel down to the target element that is nav__link

// from there it bubles up as if this event happens in all its parent elements

document.querySelector('.nav__links').addEventListener('click', function (e) {
  this.style.backgroundColor = randomColor();
  console.log('CONTAINER', e.target, e.currentTarget);
});



// Constructor Function

const Person = function (firstName, birthYear) {
  // Instance properties
  this.firstName = firstName;
  this.birthYear = birthYear;
};
console.log(Person.prototype);
const jonas = new Person('jonas', 1991);
console.log(jonas);

const matlida = new Person('Matilda', 2017);
const jack = new Person('Jack', 1975);
console.log(matlida, jack);

console.log(jonas instanceof Person);

// Prototype
console.log(Person.prototype);

Person.prototype.calcAge = function () {
  console.log(2037 - this.birthYear);
};

jonas.calcAge();
jack.calcAge();

console.log(jonas.__proto__);
// console.log(jonas.prototype);
console.log(jonas.__proto__ === Person.prototype);

console.log(Person.prototype.isPrototypeOf(jonas));
console.log(Person.prototype.isPrototypeOf(jack));
console.log(Person.prototype.isPrototypeOf(Person));

//

Person.prototype.species = 'Homo Sapiens';
console.log(jonas.species, jack.species);

console.log(jonas.__proto__);
console.log(jonas.__proto__.__proto__);
console.log(jonas.__proto__.__proto__.__proto__);

console.dir(Person.prototype.constructor);

const arr = [3, 5, 5, 6, 6, 8, 9, 9];
console.log(arr.__proto__);
console.log(arr.__proto__ === Array.prototype);

Array.prototype.unique = function () {
  return [...new Set(this)];
};

console.log(arr.unique());


// ES6 class

//class expression
// const PersonCl = class{};

// class decleration

class PersonCl {
  constructor(fullName, birthYear) {
    this.fullName = fullName;
    this.birthYear = birthYear;
  }

  //instance method
  // Methods will be added tp .prototype property
  clacAge() {
    console.log(2037 - this.birthYear);
  }

  greet() {
    console.log(`Hey ${this.fullName}`);
  }
  get age() {
    return 2037 - this.birthYear;
  }

  set fullName(name) {
    console.log(name);
    if (name.includes(' ')) this._fullName = name;
    else alert(`${name} is not a full name!`);
  }

  get fullName() {
    return this._fullName;
  }

  // Static method
  static hey() {
    console.log('Hey there 👋');
    console.log(this);
  }
}
PersonCl.hey();

const shubh = new PersonCl('shubham tiwari', 2000);
console.log(shubh);
shubh.clacAge();

console.log(shubh.__proto__ === PersonCl.prototype);

// PersonCl.prototype.greet = function() {
//   console.log(`Hey ${this.firstName}`);
// };


shubh.greet();

// Setter and getter

const account = {
  owner: 'Jonas',
  movements: [100, 30, 203, 300],

  get latest() {
    return this.movements.slice(-1).pop();
  },

  set latest(mov){
    this.movements.push(mov);
  },

  
}

console.log(account.latest);

account.latest = 30;
console.log(account.movements);


// Object.create
const PersonProto = {
  calcAge() {
    console.log(2037 - this.birthYear);
  },

  init(firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
  },
};

const steven = Object.create(PersonProto);

steven.name = 'Steven';
steven.birthYear = 2002;
steven.calcAge();
// console.log(PersonProto.prototype);
console.log(steven.__proto__ === PersonProto);

console.log(typeof PersonProto);
console.log(steven.__proto__);

const sarah = Object.create(PersonProto);
sarah.init('Sarah', 1979);
sarah.calcAge();


/////////////////////////////
// Inheritance between "classes": Constructor Functions

const Person = function(firstName, birthYear){
  this.firstName = firstName;
  this.birthYear = birthYear;
};

Person.prototype.calcAge = function() {
  console.log(2037 - this.birthYear);
};

// console.log(Person.prototype);

const Student = function(firstName, birthYear, course){
  // this.firstName = firstName;
  // this.birthYear = birthYear;
  Person.call(this, firstName, birthYear)
  this.course = course;

};

// linking prototypes
Student.prototype = Object.create(Person.prototype);

Student.prototype.introduce= function() {
  console.log(`My name is ${this.firstName} and I study ${this.course}`);
};

const mike = new Student('Mike', 2020, 'Computer Science');
mike.introduce();
mike.calcAge();

Student.prototype.constructor = Student;

console.log(mike.__proto__);
console.log(mike.__proto__.__proto__);

console.dir(Student.prototype.constructor);


////////////////////////////////
// Inheritence Between "Classes": ES6 Classes

class PersonCl {
  constructor(fullName, birthYear) {
    this.fullName = fullName;
    this.birthYear = birthYear;
  }

  //instance method
  // Methods will be added tp .prototype property
  clacAge() {
    console.log(2037 - this.birthYear);
  }

  greet() {
    console.log(`Hey ${this.fullName}`);
  }
  get age() {
    return 2037 - this.birthYear;
  }

  set fullName(name) {
    // console.log(name);
    if (name.includes(' ')) this._fullName = name;
    else alert(`${name} is not a full name!`);
  }

  get fullName() {
    return this._fullName;
  }

  // Static method
  static hey() {
    console.log('Hey there 👋');
    console.log(this);
  }
}

class StudentCl extends PersonCl {
  constructor(fullName, birthYear, course) {
    // Always needs to happen first!
    super(fullName, birthYear);
    this.course = course;
  }

  introduce() {
    console.log(`My name is ${this.fullName} and I study ${this.course}`);
  }
}
const shubh = new StudentCl('Shubham Tiwari', 2002, 'Computer Science');
shubh.introduce();
shubh.clacAge();

////////////////////////////////////
// Inheritence Between "Classes": Object.create

const PersonProto = {
  clacAge() {
    console.log(2037 - this.birthYear);
  },

  init(firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
  },
};

const steven = Object.create(PersonProto);

const StudentProto = Object.create(PersonProto);
StudentProto.init = function (firstName, birthYear, course) {
  PersonProto.init.call(this, firstName, birthYear);
  this.course = course;
};

StudentProto.introduction = function () {
  console.log(`My name is ${this.firstName} and I have study ${this.course}`);
};

const jay = Object.create(StudentProto);
jay.init('Jay', 2010, 'Computer Science');
jay.introduce();
*/
//////////////////////////////
// Encapsulation: Private Class Fields and Methods

class Account {
  locale = navigator.locale;
  bank = 'Bankist';
  #movements = [];
  #pin;

  constructor(owner, currency, pin) {
    this.owner = owner;
    this.currency = currency;
    this.#pin = pin;
    // this.locale = navigator.locale;
    // this.movements = [];
  }

  deposite(val) {
    this.#movements.push(val);
    return this;
  }

  withdraw(val) {
    this.deposite(-val);
    return this;
  }

  #approveLoan(val) {
    return true;
  }

  requestLoan(val) {
    if (this.#approveLoan(val)) {
      this.deposite(val);
      console.log(`Loan approved`);
    }
    return this;
  }
}

const acc1 = new Account('Jonas', 'EUR', 1111);

// acc1.#movements = [];
// acc1.movements.push(-60);

acc1.deposite(289);
acc1.withdraw(100);


acc1.deposite(300).withdraw(100).withdraw(100).requestLoan(2000).withdraw(500);

console.log(acc1);


