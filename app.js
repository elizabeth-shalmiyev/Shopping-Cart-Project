const clothes = [
  {
    name: "Plaid Button Top",
    category: "tops",
    price: 20.0,
    color: "Pink",
    material: "linen",
    image:
      "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQBH3GxHvRZFQQaq5AcQ8E4vZ9Cp4I35_G9YRLUiXEAH5w8LQIAoUeoLqOuub6VPNTatwQqglxy2XgPKi4FRHTMHJkfONeK2Dixo6VEvmv-RNKRR3n8XZtnpg",
  },
  {
    name: "Autumn Cardigan",
    price: 40.0,
    category: "tops",
    color: "Beige",
    material: "cashmere",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToGq2iflwUoEFl2R0cO3lFR_-I9xiZTLESCBClKc1IPQ&s;",
  },
  {
    name: "Summer Blouse",
    price: 15.0,
    category: "tops",
    color: "White",
    material: "linen",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfzXozeVtuKueemDRyH0e8AHSRDXkva-AX4LSHnd3zvg&s=10",
  },
  {
    name: "Halter Top",
    price: 20.0,
    category: "tops",
    color: "White",
    material: "cotton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRruj17FMdUQV5F19wvvSd1HOn2G6dy449tvWLrUFz9hA&s=10",
  },
  {
    name: "Halter Top",
    price: 20.0,
    category: "tops",
    color: "Pink",
    material: "cotton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLTXbY6PpV1V2kmBvjAKJIXOw8gVlJnDCnn1S1lSI5zg&s=10",
  },
  {
    name: "Halter Top",
    price: 20.0,
    category: "tops",
    color: "Mint",
    material: "cotton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtokYq-77R7_3wl0TwflhjBDXu9j5PjxNzqKqKpavXzg&s=10",
  },
  {
    name: "Tank Top",
    price: 15.0,
    catgeory: "tops",
    color: "Teal",
    material: "cotton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRWypOHeG1uXN-o1Hg_jNDXDqdfo9MSg76CG0QftW7Hw&s=10",
  },
  {
    name: "Long Sleeved Ribbed Top",
    price: 18.0,
    category: "tops",
    color: "Mint",
    material: "cotton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtGe0VIY2vi4wJGM74UWgKWe4VBnsIL6eLFKrUkI_wLg&s",
  },
  {
    name: "Knitted Sweater",
    price: 40.0,
    category: "tops",
    color: "White",
    material: "wool",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtDtQYcw6mud4iSfr4K55WrsFwHJtGN_nG1U5lH84_hA&s=10",
  },
  {
    name: "Pullover Cardigan",
    price: 40.0,
    category: "tops",
    color: "Beige",
    material: "wool",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsTV3uD-QUKfocO4wh3ghT1RZ8rcpzK5YezPCr7QWk5w&s=10",
  },
  {
    name: "Pullover Cardigan",
    price: 40.0,
    category: "tops",
    color: "Red",
    material: "wool",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRREF1Qbk-e_s5P0kIND8ZbawnP82a6YKRIthxY4Ub7kA&s=10",
  },
  {
    name: "Bow-Tied Top",
    price: 20.0,
    category: "tops",
    color: "Mint,",
    material: "linen",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmriPSYvsyLY-5n-QhWbWgywLvw4cCiibOvYcgoS-70A&s=10",
  },
  {
    name: "Bow-Tied Top",
    price: 20.0,
    category: "tops",
    color: "Teal",
    material: "linen",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScd__OP06RzosyWm703fAYtWblqo6UNNOWR_FN7ggg6Q&s=10",
  },
  {
    name: "Foldover Leggings",
    price: 30.0,
    category: "pants",
    color: "Pink",
    material: "spandex",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTF5bEB4XfpZg2CUcyDIbpzOBiILE_XIJb6un6dyIyDQ&s",
  },
  {
    name: "Ripped Jeans",
    price: 35.0,
    category: "pants",
    color: "Blue",
    material: "denim",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTW0sf7OJuwbTeV_S6Xvqc7lFd0EPKx1kaFLzp3Adal3A&s=10",
  },
  {
    name: "Foldover Jeans",
    price: 40.0,
    category: "pants",
    color: "Pink",
    material: "denim",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU1LiR8y3tA-EerffuB7v4pZ1sFkJGGkjoFD6st0VjBg&s=10",
  },
  {
    name: "Sweatpants",
    price: 35.0,
    category: "pants",
    color: "Lilac",
    material: "cotton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM3cqc1e24oBZjpCNckw5a4syDBJnZYisccD---g7VSg&s=10",
  },
  {
    name: "Shorts",
    price: 35.0,
    category: "pants",
    color: "Navy",
    material: "linen",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS1iVUPA8B38xHOjeg1q77nNIAJPqH6FgHqUfoflExAw&s=10",
  },
  {
    name: "Flower Claw Clip",
    price: 5.0,
    category: "accessories",
    color: "Pink",
    material: "plastic",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwc61OnvvOQ2BpsI01hizEiPycxccBMcB5h3iqMUjVGQ&s=10",
  },
  {
    name: "Headband",
    price: 5.0,
    category: "accessories",
    color: "Pink",
    material: "cotton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEKE6PaKPWa8xfyhyJX1f-NwEqFWH_J2tbKcl-_i0eMQ&s",
  },
  {
    name: "Headband",
    price: 5.0,
    category: "accessories",
    color: "Teal",
    material: "cotton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyZyqfwY9LEkHWOw-h9ElLNpS3rMCnwn6lsSk-Nf00qw&s=10",
  },
];

const box = document.querySelector(".box"); //select box
box.style.backgroundColor = "rgb(255, 222, 230)"; //background color
const header = document.getElementById("color"); //select header and its color
const btn = document.querySelector("#btn"); //select button
let x = 0;

//inject
function inject(clothes) { 
  const container = document.querySelector(".container"); 
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card" data-item="${clothes.name}" data-category="${clothes.category}">
     <h2 class="card-header">${clothes.name}</h2>
    <img class="card-img" src="${clothes.image}" alt="" />
    <button class="card-btn">Add to Cart</button>
    <p class="card-p">$${clothes.price}.00</p>
    <p class="card-p">${clothes.color}</p>
</div>`, 
  );
}
clothes.forEach((clothes) => inject(clothes));
//show cart
function showCart() {
  document.querySelector(".pop").style.display = "flex";
}

//Add to Cart
const buttons = document.querySelectorAll(".card-btn");
buttons.forEach((button, index) =>
  button.addEventListener("click", function (event) {
    console.log(event.target.closest(".card").getAttribute("data-item"));
    const item = clothes[index]; 
   fullcart.push(item);
    document.querySelector("#cart-items");
    document
      .getElementById("cart-popup")
      .insertAdjacentHTML(
        "beforeend",
        `<div class="cart-item" data-item="${item.name}">
        <p>${item.name}: $${item.price}.00</p> 
        <button class="remove-btn">Remove from Cart</button>`,
      );
      createtotal();
       showCart();
  }),
);
let fullcart=[];
function createtotal(){
console.log("testing:", fullcart);
let total=0;
for(const x of fullcart){
const price=Number(x.price)|| 0;
total+= price
}
const totalEl=document.querySelector(".cart-total");
totalEl.textContent=`The total is $${total.toFixed(2)}`;
}
createtotal(document.querySelector(".cart-item"));

//open cart
const opencartbutton = document.querySelectorAll(".open-cart-btn");
opencartbutton.forEach((button)=>
  button.addEventListener("click", function (event) {
    showCart(); 
  }),
);
//remove from cart
document.addEventListener("click", function (event) {
const removed=event.target.closest(".remove-btn");
if (!removed) return;
const card= removed.closest(".cart-item");
if (!card) return;
const clothName=card.getAttribute("data-item");
const clothIndex=fullcart.findIndex((item)=>item.name===clothName);
if(clothIndex !== -1) {
fullcart.splice(clothIndex, 1);
}
card.remove();
createtotal();
showCart();
 });

//Filter categories
function filterByCat(category) { 
const cards = document.querySelectorAll(".card");
cards.forEach((card) => {
let cardCat = card.getAttribute("data-category");
if (category === cardCat || category === "all") {
card.style.display = "flex";
} else {
card.style.display = "none";
};
});
}
const categorybuttons = document.querySelectorAll(".header-btn");
categorybuttons.forEach((categorybutton, index) => {
  categorybutton.addEventListener("click", function(event) {
    const category = event.target.getAttribute("data-category");
    filterByCat(category);
  })
})
//hide cart
function hideCart() {
  document.querySelector(".pop").style.display = "none";
}
const closebutton = document.querySelector("#close-popup");
closebutton.addEventListener("click", hideCart);




