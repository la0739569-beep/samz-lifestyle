const products=[
{name:"Essential Overshirt",price:1899},
{name:"Urban Everyday Sneakers",price:2499},
{name:"Minimal Smart Watch",price:3299},
{name:"Studio Wireless Headphones",price:3999},
{name:"Classic Carry Tote",price:1499},
{name:"Modern Desk Lamp",price:1799},
{name:"Everyday Hoodie",price:2199},
{name:"Travel Organizer",price:999}
];
let cart=[];
const productBox=document.getElementById("products");
function money(n){return "₹"+n.toLocaleString("en-IN")}
productBox.innerHTML=products.map((p,i)=>`<article class="product"><div class="pic">SAMZ PRODUCT ${String(i+1).padStart(2,"0")}</div><div class="product-info"><h3>${p.name}</h3><div class="price">${money(p.price)}</div><button class="add" onclick="addToCart(${i})">Add to cart</button></div></article>`).join("");
function addToCart(i){cart.push(products[i]);renderCart();document.getElementById("cartPanel").classList.add("open");document.getElementById("shade").classList.add("show")}
function renderCart(){
 document.getElementById("cartCount").textContent=cart.length;
 const box=document.getElementById("cartItems");
 if(!cart.length){box.innerHTML='<p class="empty">Your cart is empty.</p>'}
 else{box.innerHTML=cart.map((p,i)=>`<div class="cart-item"><span>${p.name}</span><strong>${money(p.price)}</strong></div>`).join("")}
 document.getElementById("cartTotal").textContent=money(cart.reduce((s,p)=>s+p.price,0));
}
const panel=document.getElementById("cartPanel"),shade=document.getElementById("shade");
document.getElementById("cartBtn").onclick=()=>{panel.classList.add("open");shade.classList.add("show")};
document.getElementById("closeCart").onclick=()=>{panel.classList.remove("open");shade.classList.remove("show")};
shade.onclick=()=>{panel.classList.remove("open");shade.classList.remove("show")};
document.getElementById("menuBtn").onclick=()=>document.getElementById("nav").classList.toggle("open");
