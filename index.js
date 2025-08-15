// /*console.log('hello');


// window.alert('this is a alert');

// //this  is a comment
// */

// // document.getElementById("A").textContent = '1';
// // document.getElementById("dc").textContent = 'i like it';

// // let = "x";
// // x = 123;
// // console.log(x);S



// // function getVal(val){
// //     if (val < 25) return "D";
// //     else if (val < 50) return "C";
// //     else if (val < 75) return "B";
// //     else return "A";
// // }
// // getVal(12);

// /*
// write a function getGrade(score) that:
//  takes a student marks (0 to 100)
//  return the grade based on this logic:
//  */
// // let username;

// // username = window.prompt("what your username");
// // console.log(username)


// //  function getScore(score){
// //     if(score >= 90 && score <= 100)
// //         return "rank A+";
// //     else if(score >= 80 && score <= 90)
// //         return "rank A";
// //     else if(score >= 70 && score <= 80)
// //         return "rank B";
// //     else if(score >= 60 && score <= 70)
// //         return "rank C";
// //     else (score >= 30 && score <= 50)
// //         return "rank F";
// //  }

// //  getScore(score);


// // for loop
// // for (i = 0; i < 101; i++){
// //     console.log(i)
// // }

// // while loop
// // let  i = 1;
// // while(i < 32){
// //     console.log(i);
// //     i++;
// // }


// // do while
// // let i = 1;
// // do{
// //     console.log(i);
// //     if(i === 10){
// //         break;
// //     }
// //     i++;
// // }
// // while(i < 12);


// // for(let i = 1; i < 6; i++){
// //     if(i === 3){
// //         continue;
// //     if(i == 6){
// //         break;
// //     }
// // }
// //     console.log(i);
// // }

// //less then <
// //greater then >

// // Q 1. print numbers from 1 to 10 using a for loop.
// // for(let i = 1; i < 11; i++){
// //     console.log(i)
// // }

// // // //Q 2. print the number from 10 to 1 using a while loop
// // let i = 10;
// // while(i > 0){       //10 is greater then 0 true;
// //     console.log(i); //print(10.9.8.7....)
// //     i--;            //10-1,9-1,8-1.....)
// // }

// // // //Q 3. print even number from 1 to 20 using a for 
// // for(let i = 1; i < 21; i++){ //looping 1 to 20 here
// //     if(i % 2 == 0){          //1%2 ==1 false,2%2 == true
// //     console.log(i);          //print the value
// // }
// // }

// // //Q 4. print odd numbers from 1 to 15 using a while loop.
// // let i = 1;          //define i =1
// // while(i < 16){      //while till 16
// //     if(i%2 == 1){   //1%2 ==1 true,2%2 ==0 false
// //     console.log(i); //print i
// //     }
// //     i++;             //increment.
// // }

// // //Q 5. print the multiplication table of 5(i.e 5x1=5...5x10=50)
// // for(let i = 1; i < 11; i++){
// //     console.log(`5 x ${i} = ${5 * i}`);
// //  //print 5x print value of(i) print(5 * i)
// // }

// // //Q 6. find the sum of number from 1 to 100 using a loop.
// function n7(){
// let sum = 0;                    //def sum as 0
// for(let i = 1; i < 101; i++){   //initialize i = 0, it 101 and incrementing by 1
//     sum = sum + i;              //0=0+1, 1=1+2, 3=3+3, 6=6+4, 10=10+5, 15=15+6, 21=21+7....
// }
// console.log(sum);                 //1,    3,     6,     10,     15,     21,        28
// }



// // //Q 7. print all numbers b/w 1 to 50 that are divisible by 3.
// function n6(){
// for(let i = 1; i < 51; i++){    //looping 1 to 50
//     if(i % 3 === 0){            //3%3 == 0,3%6 == 0,3%9 == 0, 
//     console.log(i);             //print i
//     }
// }
// }
// //Q 8. ask the user for a number and print whether each number from 1 to that number is even or odd
// function n5(){
// let n1 = prompt("enter the number");         //prompt is use alert message and ask number and store at n1
// for(let i = 0; i < n1; i++){                 //start from 0 till n1 and incrementing by 1
//     if(i % 2 === 0){                         //2%2 ===0, 4%2===0....
//         console.log(`${i} is even number`);  //print the which get true or 0
//     }
//     else{                                    //else{}print as even number.
//         console.log(`${i} is odd number`);
//     }
// }
// }

// //Q 9. count how many numbers between 1 to 100 are divisible by both 3 and 5.
// function n4(){
// let count = 0;                                      //count =0
// for(let i = 1; i < 101; i++){                       //loop 1 to 100
//     if(i % 3 === 0 && i % 5 === 0){                 //  check number is divisible by 3  and 5
//         console.log(`Iteration ${count}`,i);        //print the number and number of iteration or repetition
//     count++;                                        //incrementing by 1
//     }
// }
// console.log(`the number between 1 to 5 is ${count}`);//print  the number of count
// }

// // //break and continue
// // //Q1. stop at first multiple of 7
// // write a loop from 1 to 100 that is 
// // print each Number;
// // stop completely when it finds the first number 
// // divisible by 7
// function n3(){
// let count = 0;
// for(let i = 1; i < 101; i++){   //loop from  1 to 100;
//     if(i % 7 === 0){            //check 
//         console.log(i);
//         count++;
//         continue;
//     }
// }
// console.log(`the ${count} many time it will break`);
// }

// /* Q2. skip multiple of 3
// write a loop from 1 to 20 that:
// skip number divisible by 3
// print all others
// expected output:
// 1 2 4 5 7 8 10 11.. (no 3,6,9,etc)
// */
// function n2(){
// for(let i = 1; i < 21; i++){
//     if(i % 3 === 0){
//         continue;
//     }
//     console.log(i);
// }
// }

// /*
//   Q 3 print first 5 odd number only

//   write a loop from 1 to 100 that:
//   print(only 5 odd number);
//   then stop loop
// */
// function n1(){
// let count = 0;
// for(let i = 1; i < 101; i++){
//     if(i % 2 === 1){
//     count++; console.log(i);
//     }
//     if(count === 5)  break;
// }
// }

// //A function which return another function return always use the parent function 

let username;
    document.getElementById("my").onclick = function(){
    username = document.getElementById("mytext").value;
    console.log(username);
    document.getElementById("hello").textContent =(`Hello, ${username} "How are you?"`);
}

let display = document.getElementById("pad");
let expr = '';
let output = '0';

const outputE1 = document.getElementById('output');
const compactHistoryEl = document.getElementById('compactHistory');
const displayEl = document.getElementById('display');

function appendToDisplay(value){
    display.value += value;
} 

function lastChar(s){ return s ? s[s.length-1] : ''; }
function isOperator(ch){ return ['/','-','*','+'].includes(ch); }

function formatNumber(n){
    if(!isFinite(n)) return 'Error';
    const isNeg = n < 0;
    n = Math.abs(n);
    const intPart = Math.trunc(n);
    let frac = n - intPart;

    let fracStr = '';
    if(frac > 0){
        fracStr = (Math.round(frac * 1e8) / 1e8).toString().split('.')[1] || '';
        if(fracStr) fracStr = '.' + fracStr.replace(/0+$/,'');
    }
}

function appendValue(val){
    if(isOperator(val)){
        if(expr === '' && val !== '(' && val !== '-') return;
        if(isOperator(lastChar(expr)) && !(val === '(' || lastChar(expr) === '(' )){
        expr = expr.slice(0,-1) + val;
        updateView(); return;
    }}
    expr += val;
    updateView();
}

function updateView() {
    outputE1.textContent = expr || '0';
    let count = 0;
    if(outputE1 <= count === 14){
        return;
    }
    count++;
}

function clearAll() {
    expr = '';
    output = '0';
    updateView();
}

function backspace() {
    expr = expr.slice(0, -1);
    updateView();
}

function calculate() {
    try {
        const result = eval(expr);
        output = result.toString();
        expr = result.toString();
        updateView();
    } catch (error) {
        output = 'Error';
        updateView();
    }
}

// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Number buttons
    document.querySelectorAll('[data-value]').forEach(button => {
        button.addEventListener('click', function() {
            const value = this.getAttribute('data-value');
            appendValue(value);
        });
    });

    // Action buttons
    document.querySelectorAll('[data-action]').forEach(button => { //call data-action
        button.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            switch(action) {
                case 'equals':
                    calculate();
                    break;
                case 'percent':
                    if(expr !== '') {
                        expr = (parseFloat(expr) / 100).toString();
                        updateView();
                    }
                    break;
            }
        });
    });

    // Clear button
    document.getElementById('clearAll').addEventListener('click', clearAll);

    // Theme toggle button
    document.getElementById('themeToggle').addEventListener('click', function() {
        document.body.classList.toggle('light-mode');
    });

    // Keyboard support
    window.addEventListener('keydown', (e) => {
        if(e.key === 'Enter'){ 
            e.preventDefault(); 
            calculate(); 
            return; 
        }
        if(e.key === 'Backspace'){ 
            e.preventDefault(); 
            backspace(); 
            return; 
        }
        if(e.key === 'Escape'){ 
            clearAll(); 
            return; 
        }
        const allowed = '0123456789.+-*/()%';
        if(allowed.includes(e.key)){ 
            e.preventDefault(); 
            appendValue(e.key); 
        }
    });
});