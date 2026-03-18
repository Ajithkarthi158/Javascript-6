while (true) {
 
let cc = prompt(
"--- Smart Calculator ---\n" +
"1.Add\n" +
"2.Subtract\n" +
"3.Multiply\n" +
"4.Divide\n" +
"5.Power\n" +
"6.Square Root\n" +
"7.Modulus\n" +
"8.Exit\n\nChoose:"
);
 

if (cc == 8) {
alert("Calculator is Closed");
break;
}
 
if (cc == 6) {
let p = Number(prompt("Enter the Number"));
let res = Math.sqrt(p);
alert("Result: " + res);
continue;
}
 
let p = Number(prompt("Enter P"));
let q = Number(prompt("Enter Q"));
let res;
 
switch(Number(cc)) {
 
case 1:
res = p + q;
break;
 
case 2:
res = p - q;
break;
 
case 3:
res = p * q;
break;
 
case 4:
res = p / q;
break;
 
case 5:
res = Math.pow(p,q);
break;
 
case 7:
res = p % q;
break;
 
default:
alert("Invalid Choice");
continue;
}
 
alert("Result: " + res);
 
}