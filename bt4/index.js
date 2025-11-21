// function isEven(number){
//     if(number % 2 === 0){
//         return alert(true);
//     }else{
//         return alert(false);
//     }
// }
// let number = +(prompt("Nhập vào 1 số nguyên bất kì."));
// alert(isEven(number));



function isEven(number) {
    return number % 2=== 0;
}
let number = +(prompt("Nhập vào 1 số nguyên bất kì."));
let result = isEven(number);
alert(`kqua la ${result}`);