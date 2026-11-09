const box = document.querySelector(".box");
box.style.backgroundColor = "teal";
const header = document.getElementById("color");
const btn = document.querySelector("#btn");
let x = 0;

//function rgb() {
//let r = Math.floor(Math.random() * 256);
//let g = Math.floor(Math.random() * 256);
// let b = Math.floor(Math.random() * 256);
// box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
//}

function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML("beforeend"`div class="card">
 <h2 class="card-header">${clothes.name}</h2>
    <img class="card.img" src="${clothes.img}" alt="" />
    <button id=".card-btn">Shop Here!</button>
    <p>${clothes.price}</p>
</div>`);
}
inject("Autumn Cardigan");
//inject("Mason");
//btn.addEventListener("click", function () {
// x++;
// header.textContent = `Clicked${x} rgb(${r}, ${g}, ${b})`;
//});
const buttons = document.querySelectorAll("button");
buttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    console.log(event.target.closest(".card").getAttribute("data-item"));
  }),
);
