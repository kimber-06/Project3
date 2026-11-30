/* ===== EDIT HERE: your catalog =====
   price: null shows "Price coming soon" and disables checkout until you set a number.
   images: add file paths, e.g. ["images/charm_1.jpg"]. Empty = placeholder shown. */
const PRODUCTS = [
  { id:"planet", name:"Planet Bracelet Charm", category:"Bracelet charm", price:null,
    images:["images/charm_2.jpg","images/charm_1.jpg","images/box_2.jpg","images/box_1.jpg"],
    alts:["Planet bracelet charm on a green and white braided cord","Close-up of the 3D-printed planet charm with its rings","The space-print packaging box","The packaging box with its lid open"],
    blurb:"A ringed planet for your wrist.",
    description:"A tiny ringed planet, drawn in clean, simple lines and 3D-printed. Add it to a bracelet and carry a little piece of the solar system with you. It arrives in a box printed with a universe you choose, so it is ready to give as a gift or keep for yourself.",
    specs:["Material: Silver filament (3D-printed)","Size: Roughly 1 in","Fits: Adjustable","Box: Printed with your own universe","Bonus: Free 11×17 in poster download","Care: Stay away from heat"] },
  { id:"ufo", name:"UFO Necklace Charm", category:"Necklace charm", price:null, 
    images:["images/ufo.jpg","images/box_1.jpg", "images/box_2.jpg"],
    blurb:"A tiny flying saucer on a chain.",
    description:"A tiny flying saucer for a chain, 3D-printed for people who like to think we are not alone out there. Wear it close, or give it to a fellow space fan. It arrives in a box printed with a universe you choose.",
    specs:["Material: Silver filament (3D-printed)","Size: Roughly 1 in","Fits: Adjustable","Box: Printed with your own universe","Bonus: Free 11×17 in poster download","Care: Stay away from heat"] }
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
  if(btn){ btn.addEventListener("click", () => btn.setAttribute("aria-expanded", links.classList.toggle("open")));
    links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { links.classList.remove("open"); btn.setAttribute("aria-expanded","false"); })); }
});