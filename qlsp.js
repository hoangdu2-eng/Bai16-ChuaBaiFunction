/*
Mô tả
Ứng dụng quản lý sản phẩm với các chức năng: CRUD <=> Đơn giản

Hiển thị danh sách sản phẩm.(Read)
Thêm sản phẩm mới vào danh sách.(Create)
Sửa tên sản phẩm trong danh sách.(Update)
Xoá sản phẩm khỏi danh sách.(Delete)
*/

 let products = [
            ["Apple", 10000],
            ["Banana",2000],
            ["Orange",25000],
            ["Mango",21000],
            ["Grape",12000]]

        function displayProducts(){
            let str = "";
            for(let i = 0; i < products.length;i++){
                str+="<tr>";
                str+="<td>"+products[i][0]+"</td>";
                str+="<td>"+products[i][1]+"</td>";
                // str+="<td><button onclick=updateProduct("+i+")>Edit</button></td>"
                str+=`<td><button class="btn btn-warning" onclick=updateProduct(${i})>Sửa</button></td>`;
                str+=`<td><button class="btn btn-danger" onclick=deleteProduct(${i})>Xoá</button></td>`;
                str+= "</tr>";
            }
            document.getElementById("product-list").innerHTML = str;

        }

        displayProducts();
        function addProduct(){
            let name = document.getElementById("product-name").value;
            let price = document.getElementById("product-price").value;
            let product = [name,price]
            products.push(product);
            // products.push([name,price]);
            displayProducts()
            document.getElementById("add-product").value = "";
            alert("Thêm thành công sản phẩm: "+nameProduct); 
        }
        function updateProduct(index){
            products[index][0] = prompt("Nhập tên mới",products[index][0]);
            products[index][1] = prompt("Nhập giá mới",products[index][1]);
            displayProducts();
        }
        function deleteProduct(index){
            products.splice(index,1);
            displayProducts();
        }