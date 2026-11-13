const clothes = [
  {
    name: "Plaid Button Top",
    category: "tops",
    price: 20.0,
    color: "pink",
    material: "linen",
    image:
      "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQBH3GxHvRZFQQaq5AcQ8E4vZ9Cp4I35_G9YRLUiXEAH5w8LQIAoUeoLqOuub6VPNTatwQqglxy2XgPKi4FRHTMHJkfONeK2Dixo6VEvmv-RNKRR3n8XZtnpg",
  },
  {
    name: "Autumn Cardigan",
    price: 40.0,
    category: "tops",
    color: "beige",
    material: "cashmere",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToGq2iflwUoEFl2R0cO3lFR_-I9xiZTLESCBClKc1IPQ&s;",
  },
  {
    name: "Summer Blouse",
    price: 15.0,
    category: "tops",
    color: "white",
    material: "linen",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfzXozeVtuKueemDRyH0e8AHSRDXkva-AX4LSHnd3zvg&s=10",
  },
  {
    name: "Halter Top",
    price: 20.0,
    category: "tops",
    color: "white",
    material: "cotton",
  },
  {
    name: "Halter Top",
    price: 20.0,
    category: "tops",
    color: "pink",
    material: "cotton",
  },
  {
    name: "Halter Top",
    price: 20.0,
    category: "tops",
    color: "mint",
    material: "cotton",
  },
  {
    name: "Tank Top",
    price: 15.0,
    catgeory: "tops",
    color: "teal",
    material: "cotton",
  },
  {
    name: "Long Sleeved Ribbed Top",
    price: 18.0,
    category: "tops",
    color: "mint",
    material: "cotton",
  },
  {
    name: "Knitted Sweater",
    price: 40.0,
    category: "tops",
    color: "white",
    material: "wool",
  },
  {
    name: "Pullover Cardigan",
    price: 40.0,
    category: "tops",
    color: "beige",
    material: "wool",
  },
  {
    name: "Pullover Cardigan",
    price: 40.0,
    category: "tops",
    color: "red",
    material: "wool",
  },
  {
    name: "Bow-Tied Top",
    price: 20.0,
    category: "tops",
    color: "mint,",
    material: "linen",
  },
  {
    name: "Bow-Tied Top",
    price: 20.0,
    category: "tops",
    color: "teal",
    material: "linen",
  },
  {
    name: "Foldover Leggings",
    price: 30.0,
    category: "pants",
    color: "pink",
    material: "spandex",
  },
  {
    name: "Ripped Jeans",
    price: 35.0,
    category: "pants",
    color: "blue",
    material: "denim",
  },
  {
    name: "Foldover Jeans",
    price: 40.0,
    category: "pants",
    color: "pink",
    material: "denim",
  },
  {
    name: "Foldover Sweatpants",
    price: 35.0,
    category: "pants",
    color: "lilac",
    material: "cotton",
  },
  {
    name: "Shorts",
    price: 35.0,
    category: "pants",
    color: "navy",
    material: "linen",
  },
  {
    name: "Flower Claw Clip",
    price: 5.0,
    category: "accessories",
    color: "pink",
    material: "plastic",
  },
  {
    name: "Headband",
    price: 5.0,
    category: "accessories",
    color: "teal",
    material: "cotton",
  },
  {
    name: "Headband",
    price: 5.0,
    category: "accessories",
    color: "teal",
    material: "cotton",
  },
];
//filter

//const ShownProducts = clothes.filter((clothes) => ButtonClick === true); //needs the button clicks to be added

//add to cart
const cart = [];
function AddtoCart(clothes) {
  clothes.push; //add to the list
  return cart.length; //return that
}

//remove items from cart

function RemovefromCart(clothes) {
  clothes.pull;
  return cart.length; //return that
}

//add total
//function AddTotal(clothes) {
// let price = 0;
// if (AddtoCart === true) {
//   clothes.forEach((clothes) => console.log(Object.values(price)));
// }
// console.log(price);
//}

//AddtoCart("Shorts");
//AddTotal("Shorts");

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

function inject(clothes) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card" data-item="${clothes.name}">
     <h2 class="card-header">${clothes.name}</h2>
    <img class="card-img" src="${clothes.image}" alt="" />
    <button id=".card-btn">Shop Here!</button>
    <p>${clothes.price}</p>
</div>`,
  );
}
inject(clothes[0]);
//inject("Mason");
//btn.addEventListener("click", function () {
// x++;
// header.textContent = `Clicked${x} rgb(${r}, ${g}, ${b})`;
//});
//const buttons = document.querySelectorAll("button");
//buttons.forEach((button) =>
//button.addEventListener("click", function (event) {
//console.log(event.target.closest(".card").getAttribute("data-item"));
//}),
//);
