const box = document.querySelector(".box");
const box = document.querySelector(".box");
box.computedStyleMap.backgroundColor = "red";
const header = document.getElementById();
header.textContent = "Hello Mason";

const btn = document.querySelector("#btn");

function rgb(){
    let r=Math.floor(Math.random()*256);
    let g=Math.floor(Math.random()*256);
    let b=Math.floor(Math.random()*256);
    box.styke.backgroundColor=`rgb(${r}, ${g}, ${b})`;
}
let x=0;
function inject(item){
    const container=document.querySelector(".container");
    container.insertAdjacentHTML("beforeend,
        `<div class="card">
        <h2 class="card-header"></h2>
        <img sr="${item.img}" alt="" />
        <p> filler filler filler </p>
        </div>`,
    );
}
inject("Mason");
btn.addEventListener("click", function(){
    x++
    header.textContent=`Clicked${x} rgb(${r}, ${g}, ${b})
});
