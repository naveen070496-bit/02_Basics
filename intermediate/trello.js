const days = ['January','February','March','April','May','June','July','August','September','October','November','December'];


for  (let  index = 0; index < days.length; index++) {
    const element = days[index];
    console.log(element);


}       

const days = ['January','February','March','April','May','June','July','August','September','October','November','December'];



  

    for (let index = days.length - 1; index >= 0; index--) {
    const element = days[index];
    console.log(element);
}





let mytodolist = [];

mytodolist.push('wakeup');
mytodolist.push('brush teeth');
mytodolist.push('take a shower');

mytodolist.forEach(function (todolist, index) {
    console.log(`Your task no. ${index + 1} is ${todolist}`);
});