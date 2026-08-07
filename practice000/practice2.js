/*
2) შექმენი კვადრატული <div>.

onmouseover → დაემატოს ყვითელი ჩარჩო (border).

onmouseout → ჩარჩო გაქრეს.

onmousedown → ფონი გახდეს კაშკაშა ყვითელი.

onmouseup → ფონი გახდეს შავი.
*/

let square = document.querySelector("div")

function over() {
    square.style.border = "2px solid yellow"
}

function out() {
    square.style.border = "none"
}

function down() {
    square.style.backgroundColor = "yellow"
}

function up() {
    square.style.backgroundColor = "black"
}