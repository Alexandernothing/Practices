/*
1) შექმენი <button> ან <div> ტექსტით "ყიდვა".

onmouseover → ფონი გახდეს მწვანე.

onmouseout → ფონი დაბრუნდეს თავდაპირველ ფერზე.

onmousedown → ტექსტი შეიცვალოს: "ამუშავდება..."

onmouseup → ტექსტი გახდეს: "დამატებულია! 🛍️"
*/

let click = document.querySelector("button")

function over() {
    click.style.backgroundColor = "green"
}

function out() {
    click.style.backgroundColor = "red"
}

function down() {
    click.textContent = "ამუშავდება..."
}

function up() {
    click.textContent = "დამატებულია! 🛍️"
}
