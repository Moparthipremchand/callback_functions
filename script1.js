// 31. What will be the output of the following code? 
function funcA(callback1, callback2, callback3) { 
  console.log("A1"); 
  callback1(() => { 
      console.log("A2"); 
      callback2(); 
      console.log("A3"); 
  }); 
  console.log("A4"); 
  callback3(); 
 } 
 
 function funcB(callback) { 
  console.log("B1"); 
  callback(); 
  console.log("B2"); 
 } 
 
 function funcC() { 
  console.log("C1"); 
 } 
 
 funcA((innerCallback) => funcB(innerCallback), () => console.log("End of B"), funcC); console.log("question 31")
// A)        A1 B1 A2 B2 End of B A3 A4 C1 
 
 
// B)        A1 B1 A2 B2 A3 End of B A4 C1 
// C)         
// A1 A2 B1 B2 A3 A4 End of B C1 
// D)        A1 A2 B1 B2 A4 A3 C1 End of B 




// 32. What will this program print to the console? 
function firstStep(callback1, callback2) { 
console.log("First Step Start"); 
callback1(() => { 
console.log("First Step Mid"); 
callback2(); 
}); 
console.log("First Step End"); 
} 
function secondStep(callback) { 
console.log("Second Step Start"); 
callback(); 
console.log("Second Step End"); 
} 
function thirdStep(callback) { 
console.log("Third Step Start"); 
callback(); 
console.log("Third Step End"); 
} 
firstStep(() => secondStep(() => console.log("Inside Second Step")), () => thirdStep(() => 
console.log("Inside Third Step"))); console.log("question 32")
// A)        First Step Start Second Step Start Inside Second Step Second Step End First Step 
// Mid Third Step Start Inside Third Step Third Step End First Step End 
// B)        First Step Start Second Step Start Inside Second Step First Step Mid Third Step 
// Start Inside Third Step Third Step End Second Step End First Step End 
 
 
// C)         Second Step Start Inside Second Step Third Step Start Inside Third Step Third 
// Step End First Step Start First Step End 
 
 
// D)        First Step Start First Step End Second Step Start Inside Second Step Second Step 
// End First Step Mid Third Step Start Inside Third Step Third Step End 
 


// 33. What will be printed by the following code? 
function alpha(callback1, callback2, callback3) { 
  console.log("Alpha Start"); 
  callback1(() => { 
      console.log("Alpha Mid"); 
      callback2(() => { 
          console.log("Alpha End"); 
          callback3(); 
      }); 
  }); 
 } 
 
 function beta(callback) { 
  console.log("Beta Start"); 
  callback(); 
  console.log("Beta End"); 
 } 
 
 function gamma() { 
  console.log("Gamma Start"); 
  console.log("Gamma End"); 
 } 
 
 alpha((innerCallback) => beta(innerCallback), (innerCallback) => beta(innerCallback), gamma); console.log("question 33")
// A)        Alpha Start Beta Start Beta End Alpha Mid Beta Start Alpha End Gamma Start 
// Gamma End 
 
 
// B)        Alpha Start Beta Start Beta End Alpha Mid Alpha End Gamma Start Gamma End 
 
 
// C)         Alpha Start Beta Start Alpha Mid Alpha End Beta End Gamma Start Gamma End 
 
 
// D)        Alpha Start Alpha Mid Beta Start Beta End Alpha End Gamma Start Gamma End 
 


// 34. What is the result of the following code execution? 
function outer(callback1, callback2, callback3) { 
  console.log("Outer Start"); 
  callback1(() => { 
      console.log("Outer Mid"); 
      callback2(() => { 
          console.log("Outer End"); 
          callback3(); 
      }); 
  }); 
 } 
 
 function middle(callback) { 
  console.log("Middle Start"); 
  callback(); 
  console.log("Middle End"); 
 } 
 
 function inner() { 
  console.log("Inner Action"); 
 } 
 
 outer((cb) => middle(cb), (cb) => middle(cb), inner); console.log("question 34")
// A)        Outer Start Middle Start Middle End Outer Mid Middle Start Outer End Inner Action 
// Middle End 
 
 
// B)        Outer Start Middle Start Outer Mid Outer End Inner Action Middle Start Middle End 
 
 
// C)         Outer Start Outer Mid Middle Start Middle End Outer End Inner Action 
 
 
// D)        Outer Start Outer Mid Middle Start Outer End Inner Action Middle End 
 


// 35. What will be the final printed output? 
function main(callback1, callback2, callback3) { 
  console.log("Main Start"); 
  callback1(() => { 
      console.log("Main Mid"); 
      callback2(() => { 
          console.log("Main End"); 
          callback3(); 
      }); 
  }); 
 } 
 
 function sub1(callback) { 
  console.log("Sub1 Start"); 
  callback(); 
  console.log("Sub1 End"); 
 } 
 
 function sub2() { 
  console.log("Sub2 Start"); 
  console.log("Sub2 End"); 
 } 
 
 main((cb) => sub1(cb), (cb) => sub1(cb), sub2); console.log("question 35")
// A)        Main Start Sub1 Start Sub1 End Main Mid Sub1 Start Main End Sub2 Start Sub2 
// End 
 
 
// B)        Main Start Sub1 Start Sub1 End Main Mid Sub1 Start Sub2 Start Main End Sub2 
// End 
 
 
// C)         
// Main Start Sub1 Start Main Mid Main End Sub1 Start Sub2 Start Sub1 End Sub2 
// End 
// D)        Main Start Sub1 Start Sub1 End Main Mid Main End Sub2 Start Sub2 End 




