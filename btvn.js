function swapValue(number1, number2){ //output: đổi chỗ 2 phần tử return number2, number1;
    let arr = [number2, number1];
    return arr[0]+","+arr[1];

}

console.log(swapValue(2,3));
console.log(swapValue(5,10));