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
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRruj17FMdUQV5F19wvvSd1HOn2G6dy449tvWLrUFz9hA&s=10",
  },
  {
    name: "Halter Top",
    price: 20.0,
    category: "tops",
    color: "pink",
    material: "cotton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLTXbY6PpV1V2kmBvjAKJIXOw8gVlJnDCnn1S1lSI5zg&s=10",
  },
  {
    name: "Halter Top",
    price: 20.0,
    category: "tops",
    color: "mint",
    material: "cotton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtokYq-77R7_3wl0TwflhjBDXu9j5PjxNzqKqKpavXzg&s=10",
  },
  {
    name: "Tank Top",
    price: 15.0,
    catgeory: "tops",
    color: "teal",
    material: "cotton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRWypOHeG1uXN-o1Hg_jNDXDqdfo9MSg76CG0QftW7Hw&s=10",
  },
  {
    name: "Long Sleeved Ribbed Top",
    price: 18.0,
    category: "tops",
    color: "mint",
    material: "cotton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtGe0VIY2vi4wJGM74UWgKWe4VBnsIL6eLFKrUkI_wLg&s",
  },
  {
    name: "Knitted Sweater",
    price: 40.0,
    category: "tops",
    color: "white",
    material: "wool",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtDtQYcw6mud4iSfr4K55WrsFwHJtGN_nG1U5lH84_hA&s=10",
  },
  {
    name: "Pullover Cardigan",
    price: 40.0,
    category: "tops",
    color: "beige",
    material: "wool",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsTV3uD-QUKfocO4wh3ghT1RZ8rcpzK5YezPCr7QWk5w&s=10",
  },
  {
    name: "Pullover Cardigan",
    price: 40.0,
    category: "tops",
    color: "red",
    material: "wool",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRREF1Qbk-e_s5P0kIND8ZbawnP82a6YKRIthxY4Ub7kA&s=10",
  },
  {
    name: "Bow-Tied Top",
    price: 20.0,
    category: "tops",
    color: "mint,",
    material: "linen",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmriPSYvsyLY-5n-QhWbWgywLvw4cCiibOvYcgoS-70A&s=10",
  },
  {
    name: "Bow-Tied Top",
    price: 20.0,
    category: "tops",
    color: "teal",
    material: "linen",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScd__OP06RzosyWm703fAYtWblqo6UNNOWR_FN7ggg6Q&s=10",
  },
  {
    name: "Foldover Leggings",
    price: 30.0,
    category: "pants",
    color: "pink",
    material: "spandex",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTF5bEB4XfpZg2CUcyDIbpzOBiILE_XIJb6un6dyIyDQ&s",
  },
  {
    name: "Ripped Jeans",
    price: 35.0,
    category: "pants",
    color: "blue",
    material: "denim",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTW0sf7OJuwbTeV_S6Xvqc7lFd0EPKx1kaFLzp3Adal3A&s=10",
  },
  {
    name: "Foldover Jeans",
    price: 40.0,
    category: "pants",
    color: "pink",
    material: "denim",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU1LiR8y3tA-EerffuB7v4pZ1sFkJGGkjoFD6st0VjBg&s=10",
  },
  {
    name: "Sweatpants",
    price: 35.0,
    category: "pants",
    color: "lilac",
    material: "cotton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM3cqc1e24oBZjpCNckw5a4syDBJnZYisccD---g7VSg&s=10",
  },
  {
    name: "Shorts",
    price: 35.0,
    category: "pants",
    color: "navy",
    material: "linen",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS1iVUPA8B38xHOjeg1q77nNIAJPqH6FgHqUfoflExAw&s=10",
  },
  {
    name: "Flower Claw Clip",
    price: 5.0,
    category: "accessories",
    color: "pink",
    material: "plastic",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwc61OnvvOQ2BpsI01hizEiPycxccBMcB5h3iqMUjVGQ&s=10",
  },
  {
    name: "Headband",
    price: 5.0,
    category: "accessories",
    color: "pink",
    material: "cotton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEKE6PaKPWa8xfyhyJX1f-NwEqFWH_J2tbKcl-_i0eMQ&s",
  },
  {
    name: "Headband",
    price: 5.0,
    category: "accessories",
    color: "teal",
    material: "cotton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyZyqfwY9LEkHWOw-h9ElLNpS3rMCnwn6lsSk-Nf00qw&s=10",
  },
];
//filter

//const ShownProducts = clothes.filter((clothes) => ButtonClick === true); //needs the button clicks to be added

//AddtoCart("Shorts");
//AddTotal("Shorts");

const box = document.querySelector(".box");
box.style.backgroundColor = "rgb(255, 222, 230)";
const header = document.getElementById("color");
const btn = document.querySelector("#btn");
let x = 0;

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
    `<div class="card" data-item="${clothes.name}" data-category="${clothes.category}">
     <h2 class="card-header">${clothes.name}</h2>
    <img class="card-img" src="${clothes.image}" alt="" />
    <button class="card-btn">Add to Cart</button>
    <p>$${clothes.price}.00</p>
</div>`,
  );
}
clothes.forEach((clothes) => inject(clothes));

function showCart() {
  document.querySelector(".pop").style.display = "flex";
}

function hideCart() {
  document.querySelector(".pop").style.display = "none";
}
//inject("Mason");
//btn.addEventListener("click", function () {
// x++;
// header.textContent = `Clicked${x} rgb(${r}, ${g}, ${b})`;
//});
//const buttons = document.querySelectorAll("#btn");
//buttons.forEach((button) =>
//button.addEventListener("click", function (event) {
// const item = clothes[index];
// document.insertAdjacentHTML(
// "beforeend",
// `<p>${item.name}: ${item.price}.00</p>`,
//);
//showCart();
//.insertAdjacentHTML("beforeend", `<p>${item.name}: ${item.price}.00</p>`);
//}),
//);
//function showCart() {
//document.querySelector(".pop").style.display = "flex";
//}
//showCart();

//Add to Cart
const buttons = document.querySelectorAll(".card-btn");
buttons.forEach((button, index) =>
  button.addEventListener("click", function (event) {
    console.log(event.target.closest(".card").getAttribute("data-item"));
    const item = clothes[index]; //create a term for item.
    //clothes.filter((clothes) => (clothes = "data-item"));
    document.querySelector("#cart-items");
    document
      .getElementById("cart-popup")
      .insertAdjacentHTML(
        "beforeend",
        `<p>${item.name}: ${item.price}.00-.toFixed(2)</p>`,
      );
    showCart();
    //console.log("Testing");
  }),
);
function filterByCat(category) {
  document.querySelectorAll(".cards").forEach((card) => {
    let cardCat = card.getAttribute("data-category");
    if (category === cardCat || category === all) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}
const closebutton = document.querySelector("#close-popup");
closebutton.addEventListener("click", hideCart);

//add to cart

//remove from cart
const removebutton = document.querySelector("#remove-btn");
removebutton.addEventListener("click", removeCart);
function removeCart() {
  document.querySelectorAll("#cart-items");
  let fullcart = ["Plaid Button Top", "Summer Blouse", "Halter Top"]; //[${`cart.items[0]}]
  let remove = fullcart.splice(0, 1);
}

//document.querySelectorAll("#cart-items");
//let fullcart = ["Plaid Button Top", "Summer Blouse", "Halter Top"];
//let removed = fullcart.splice(0, 1);
//console.log(removed);
//const removebutton = document.querySelector("#remove-btn");

//add total together
//let total=0;
//function Total(
//document.querySelector("cart-total");
//totalEl.insertTextContent='insert stuff'

//)

//console.log(event.target.closest(".card").getAttribute("data-item"));

//functionTotal(){
//console.log(sumValues(scores));
//}
//function addCart(clothes) {
//const addCart = {};
//console.log(sumValues(clothes.price));
//}
//add total
//function AddTotal(clothes) {
// let price = 0;
// if (AddtoCart === true) {
//   clothes.forEach((clothes) => console.log(Object.values(price)));
// }
// console.log(price);
//}
