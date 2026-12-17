let mark1= 2
 

if (mark1===10)
{console.log('Amazing')}
else if (mark1===5)
{console.log('Good')}
else if (mark1===3)     
{console.log('Fair')}
else                                  
{console.log('Poor')}


let student1= 10
 let student2= 5 
 let student3= 3 
 let student4= 0  
let students = [10, 5, 3, 0];

for (let i = 0; i < students.length; i++) {
    if (students[i] === 10) {
        console.log(`Student ${i + 1}: Amazing`);
    } else if (students[i] === 5) {
        console.log(`Student ${i + 1}: Good`);
    } else if (students[i] === 3) {
        console.log(`Student ${i + 1}: Fair`);
    } else {
        console.log(`Student ${i + 1}: Poor`);
    }
}

let Number = 7;
if (Number > 0) {
    console.log('Positive');
} else {
    console.log('Negative');
}

let mark = 35
if (mark>35)
    {console.log('pass');}
else {console.log('fail');}


let number = 7;
if (number % 2 === 0) {
    console.log('even');
}
else {
    console.log('odd');
}