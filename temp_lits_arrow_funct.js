//TODO: Create a multiline string using template literals
let message = `Hello DRE'ION!
Welcome to JavaScript.
Keep learning!`;

console.log(message);

// TODO: Create a function that uses template literals for HTML generation

function createHTML(name) {
    return `<h1>Hello ${name}!</h1>`;
}

console.log(createHTML("DRE'ION"));

// TODO: Convert regular functions to arrow functions

const greet = (name) => {
    return "Hello " + name;
};

console.log(greet("DRE'ION"));

// TODO: Use arrow functions with array methods

let colours = ["Red", "Blue", "Green"];

const showColours = colours.map((colour) => {
    return colour;
});

console.log(showColours);
