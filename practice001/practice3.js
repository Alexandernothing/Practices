/*
3) შექმენი ღილაკი და ცარიელი კონტეინერი.

ღილაკზე ყოველ დაჭერაზე (click) კონტეინერში ემატებოდეს ახალი კვადრატი, რომელსაც ექნება შემთხვევითი (random) ფერი.
*/

let button = document.querySelector("button")
let empty = document.querySelector("div")

function add() {
    let square = document.createElement("div")

    square.style.width = "100px"
    square.style.height = "100px"
    let r = Math.floor(Math.random() * 266)
    let g = Math.floor(Math.random() * 266)
    let b = Math.floor(Math.random() * 266)
    square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`

    empty.appendChild(square)
}