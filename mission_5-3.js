function omikuji() {
    var omikuji = new Array("大吉","中吉","小吉");
    var number1 = Math.random();
    var number2 = 3*number1;
    var number3 = Math.floor(number2);
    var message = omikuji[number3];

    //画面のid="omikuji"の要素を取得
    const obj = document.getElementById("omikuji");

    //おみくじの結果表示
    obj.innerText = message;

    //おみくじの結果の文字色を赤にする
    obj.style.color = 'red';

    //画面のid="omikuji-btn"の要素を取得
    const btn = document.getElementById("omikuji-btn");

    //ボタンの文字を「もう一度おみくじを引く」に変える
    btn.innerText = 'もう一度おみくじを引く';


}