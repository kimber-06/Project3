/* ===== EDIT HERE: your catalog =====
   price: null shows "Price coming soon" and disables checkout until you set a number.
   images: add file paths, e.g. ["images/charm_1.jpg"]. Empty = placeholder shown. */
const PRODUCTS = [
  { id:"planet", name:"Planet Bracelet Charm", category:"Bracelet charm", price:null,
    images:["images/charm_2.jpg","images/charm_1.jpg","images/box_2.jpg","images/box_1.jpg"],
    alts:["Planet bracelet charm on a green and white braided cord","Close-up of the 3D-printed planet charm with its rings","The space-print packaging box","The packaging box with its lid open"],
    blurb:"A ringed planet for your wrist.",
    description:"Describe the charm here: what it depicts, how it was designed, and how it feels to wear.",
    specs:["Material: 3D-printed (add resin/PLA/metal-plated)","Size: add dimensions","Fits: add bracelet size","Care: add care instructions"] },
  { id:"ufo", name:"UFO Necklace Charm", category:"Necklace charm", price:null, images:[],
    blurb:"A tiny flying saucer on a chain.",
    description:"Describe the charm here.",
    specs:["Material: add","Size: add","Fits: add chain size","Care: add"] }
];

const fmt = p => p == null ? "Price coming soon" : "$" + p.toFixed(2);

/* ----- cart (stores only id, qty, universeID; art is re-made from the seed) ----- */
const getCart = () => { try { return JSON.parse(localStorage.getItem("cart")) || []; } catch { return []; } };
const saveCart = c => { try { localStorage.setItem("cart", JSON.stringify(c)); } catch {} updateBadge(); };
function updateBadge(){
  const n = getCart().reduce((s,i)=>s+i.qty,0);
  document.querySelectorAll(".cart-count").forEach(b => { b.textContent = n; b.hidden = !n; });
}
function toast(msg){
  let t = document.getElementById("toast");
  if(!t){ t = document.createElement("div"); t.id = "toast"; t.setAttribute("role","status"); document.body.append(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(()=>t.classList.remove("show"), 2800);
}
document.addEventListener("DOMContentLoaded", () => {
  updateBadge();
  const btn = document.querySelector(".menu-btn"), links = document.querySelector(".nav-links");
  if(btn) btn.addEventListener("click", () => btn.setAttribute("aria-expanded", links.classList.toggle("open")));
});