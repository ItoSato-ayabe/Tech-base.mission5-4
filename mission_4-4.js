function omikuji() {
    var omikuji = new Array("大吉","中吉","小吉");
    var number1 = Math.random();
    var number2 = 3*number1;
    var number3 = Math.floor(number2);
    var message = omikuji[number3];
    var object = document.getElementById("omikuji");
    object.innerText = message;
}