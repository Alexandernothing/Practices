/*
1) შექმენი ლურჯი ზოლი.

მაუსის ბორბლის (wheel) დატრიალებაზე ზოლის სიგანე იზრდებოდეს ან მცირდებოდეს (იმის მიხედვით, ზემოთ ატრიალებ თუ ქვემოთ).

მაუსის მიყვანისას (mouseover) ფერი შეიცვალოს, ხოლო მოშორებისას (mouseout) დაბრუნდეს თავდაპირველ ფერზე.
*/

let line = document.querySelector("div")
let currentWidth = 200

function wheel(event) {
    if(deltaY < 0) {
        currentWidth += 10
        line.style.width = `${currentWidth}px`
    }
    else {
        currentWidth -= 10
        line.style.width = `${currentWidth}px`
    }
}

function over() {
    line.style.backgroundColor = "red"
}

function out() {
    line.style.backgroundColor = "blue"
}