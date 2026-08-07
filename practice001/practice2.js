/*
2) შექმენი ტექსტი საწყისი მდგომარეობით: "მოწყენილი 😞".

დაწერე ლოგიკა, რომელიც მაუსი მოქმედებების მიხედვით (mouseover, mousedown, mouseup, mouseout) შეცვლის ტექსტს სხვადასხვა ემოციით: დაინტერესებული 🤔, გაბრაზებული 😡, ბედნიერი 😄 და ბოლოს ისევ დაბრუნდება საწყის მოწყენილ 😞 მდგომარეობაზე.
*/

let emoji = document.querySelector("h1")

function over() {
    emoji.textContent = "დაინტერესებული 🤔"
}

function down() {
    emoji.textContent = "გაბრაზებული 😡"
}

function up() {
    emoji.textContent = "ბედნიერი 😄"
}

function out() {
    emoji.textContent = "მოწყენილ 😞"
}