//& Part3: Bonus (2 Grades):
// 1- Solve the problem Counter II on LeetCode

/*

Write a function createCounter. It should accept an initial integer init. It should return an object with three functions.

The three functions are:

increment() increases the current value by 1 and then returns it.
decrement() reduces the current value by 1 and then returns it.
reset() sets the current value to init and then returns it.
 */


function createCounter(init){
  let current = init; // current value
  return {
    increment: function(){
      current += 1;
      return current;
    }
    ,
    decrement: function(){
      current -= 1;
      return current;
    }
    ,
    reset: function(){
      current = init;
      return current;
    }
  }
}


 //example1
let counter = createCounter(5);
console.log(counter.increment()); 
console.log(counter.reset()); 
console.log(counter.decrement()); 

//example2
const counter2 = createCounter(0);
console.log(counter2.increment()); 
console.log(counter2.increment()); 
console.log(counter2.decrement()); 
console.log(counter2.reset());     
console.log(counter2.reset()); 