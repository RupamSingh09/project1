function max(a,b,c){

    if (a>b>c){
        return console.log("a is greater")
    } 
    else
    {
        return console.log("B is greater")
    }
}
max(62,95,100)




let numbers = [12, 45, 7, 89, 34, 56];

let max = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
    }
}

console.log("Maximum number is:", max);



let a = 12;
let b = 45;
let c = 7;

if (a > b && a > c) {
    console.log("Greatest is:", a);
} 
else if (b > a && b > c) {
    console.log("Greatest is:", b);
} 
else {
    console.log("Greatest is:", c);
}



let name = "Rupam";
console.log(`Hello, ${name}`);


let a = 10;
let b = 20;

console.log(`Sum is ${a + b}`);



function isAge(age){
    if(age>18&& age<60){
        console.log("you can ride a bike")
    }
    else{
        console.log("you can not ride a bike")
    }
}
isAge(70)


function add(a,b){
    console.log(`Sum is ${a + b}`)
} add(5,6)


