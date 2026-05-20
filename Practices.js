//Fibonacci
function Fibonacci(n){
    let a = 0, b = 1, temp;
    let fibonacci = [];
    for (let i = 0; i < n; i++) {
        fibonacci.push(a);
        temp = a + b;
        a = b;
        b = temp;
    }
    return fibonacci;
}
document.write("Day Fibonacci: ", Fibonacci(10) + '<br>');

//Tính giai thừa của số nguyên dương
function Factorial(n){
    let factorial = 1
    for (let i = 1; i<=n; i++){
        factorial *= i;
    }
    return factorial;
}
document.write('Giai thừa của số n = ', Factorial(3) + '<br>');

//Bài 3
function Draw(n){
    for (let i = 0; i<n; i++){
        let dong = ''
        for (let j = 0; j<i; j++){
            dong += '*';
        }
        document.write(dong+ '<br>');
    }
}
Draw(10);
document.write('<hr>');

function Draw1(n){
    for (let i = n; i>=1; i--){
        let dong = ''
        for (let j = 0; j<i; j++){
            dong += '*';
        }
        document.write(dong+ '<br>');
    }
}
Draw1(10);
document.write('<hr>');

function Draw2(n){
    for (let i = 0; i < n; i++){
        let dong = ''
        for (let j = 0; j < n-i; j++){
            dong += '&nbsp;&nbsp;';
        }
        for (let k = 0; k < i; k++) {
            dong += '*';
        }
        document.write(dong+ '<br>');
    }
}
Draw2(10);
document.write('<hr>');

function Draw3(n){
    for (let i = 0; i < n; i++){
        let dong = ''
        for (let j = 0; j < i; j++){
            dong += '&nbsp;&nbsp;';
        }
        for (let k = 0; k < n-i; k++) {
            dong += '*';
        }
        document.write(dong+ '<br>');
    }
}
Draw3(10);
document.write('<hr>');

//Bài 4
function Draw4(w, h) {
    for (let i = 1; i <= h; i++) {
        let dong = '';
        
        for (let j = 1; j <= w; j++) {
            if (i === 1 || i === h || j === 1 || j === w) {
                dong += '*';
            } else {
                dong += '&nbsp;&nbsp;'; 
            }
        }
        document.write(dong + '<br>');
    }
}
Draw4(10,4)

//Bài 5
function TinhLaiKep(soTienGoc, soThang, laiSuatHangThang) {
    let tongTien = soTienGoc;
    
    document.write("<h3>BẢNG THEO DÕI LÃI KÉP QUA TỪNG THÁNG</h3>");
    document.write("<table border='1' cellpadding='8' style='border-collapse: collapse;'>");
    document.write("<th>Tháng</th><th>Tiền gốc đầu tháng</th><th>Tiền lãi nhận được</th><th>Tổng số tiền hiện tại</th></tr>");

    for (let i = 1; i <= soThang; i++) {
        let tienGocDauThang = tongTien;
        let tienLaiThangNay = tienGocDauThang * (laiSuatHangThang / 100);
        tongTien += tienLaiThangNay;
        document.write("<tr>");
        document.write("<td>" + i + "</td>");
        document.write("<td>" + tienGocDauThang.toFixed(2) + "</td>");
        document.write("<td>" + tienLaiThangNay.toFixed(2) + "</td>");
        document.write("<td>" + tongTien.toFixed(2) + "</td>");
        document.write("</tr>");
    }
    document.write("</table>");
    document.write("<p><b>Kết luận:</b> Sau " + soThang + " tháng, tổng số tiền cả gốc lẫn lãi bạn nhận được là: <b>" + tongTien.toFixed(2) + "</b></p>");
}
TinhLaiKep(100000000, 6, 0.5);
