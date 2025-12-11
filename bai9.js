/*
Kiểm tra ký tự trong mảng:

Viết hàm nhận vào một mảng ký tự và một ký tự bất kỳ. //input 2 tham số
Kiểm tra xem ký tự đó có nằm trong mảng hay không.
Nếu có, trả về số lần xuất hiện; nếu không, trả về -1.
*/ 

// "cda" => split
// ["c","d","a"]
function checkChar(str, c){
    let arr = str.split("");
    let count = 0;
    for(let i = 0; i < arr.length; i++){
        if(c == arr[i]){
            count++;
        }
    }
    if(count == 0) return -1;
    return count;
}

console.log(checkChar("abcadefab","a"));