/*
3. შექმენი <div> შიგნით ტექსტით და სურათით.

onmouseover → ოდნავ გაიზარდოს (transform: scale(1.1)).

onmouseout → დაბრუნდეს ჩვეულებრივ ზომაზე (transform: scale(1)).

onwheel → ბორბლის დატრიალებაზე შეიცვალოს ტექსტის ფერი.
*/

let image = document.querySelector("img")
let para = document.querySelector("p")

function over() {
    image.style.transform = "scale(1.1)"
}

function out() {
    image.style.transform = "scale(1)"
}



function wheel() {
    let color1 = Math.floor(Math.random() * 266)
    let color2 = Math.floor(Math.random() * 266)
    let color3 = Math.floor(Math.random() * 266)
    para.style.color = `rgb(${color1}, ${color2}, ${color3})`
}