const PHONE = "201064941207";
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

// WhatsApp links
document.querySelectorAll(".js-order").forEach(a=>{
  a.href = wa("Hello Brew & Bloom, I'd like to place an order.");
  a.target = "_blank"; 
  a.rel = "noopener";
});
const float = document.getElementById("waFloat");
float.href = wa("Hello Brew & Bloom, I have a question."); 
float.target="_blank"; 
float.rel="noopener";

// Sticky header colour
const header = document.querySelector("header");
const onScroll = () => header.classList.toggle("scrolled", scrollY > 40);
addEventListener("scroll", onScroll, {passive:true}); onScroll();

// Mobile menu
const burger = document.getElementById("burger"), 
links = document.getElementById("links");
const setMenu = open => {
  links.classList.toggle("open", open);
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  if (open) 
    header.classList.add("scrolled"); 
  else 
    onScroll();
};
burger.addEventListener("click", () => 
  setMenu(
    !links.classList.contains("open")
  ));
links.addEventListener("click", e => { 
  if (e.target.closest("a")) 
    setMenu(false); 
  });

// Menu tabs
document.querySelectorAll(".tab").forEach(tab=>{
  tab.addEventListener("click", ()=>{
    document.querySelectorAll(".tab")
    .forEach(t=>t.setAttribute("aria-selected", t===tab));
    document.querySelectorAll(".items")
    .forEach(i=>i.classList.toggle("active", i.id===tab.dataset.t));
  });
});

// Contact form -> WhatsApp
document.getElementById("form").addEventListener("submit", e=>{
  e.preventDefault();
  const name = document.getElementById("name"), msg = document.getElementById("msg");
  let ok = true;
  [[name,"Please enter your name."],[msg,"Please write a message."]].forEach(([el,text])=>{
    const bad = !el.value.trim();
    document.querySelector(`[data-for="${el.id}"]`).textContent = bad ? text : "";
    if (bad) ok = false;
  });
  if (ok) window.open(wa(`Hi, I'm ${name.value.trim()}. ${msg.value.trim()}`), "_blank", "noopener");
});

// Section entrance (one soft reveal)
const io = new IntersectionObserver(es=>es.forEach(x=>{ 
  if(x.isIntersecting)
    {x.target.classList.add("in");
      io.unobserve(x.target);
    } 
  }), {threshold:.15});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));

document.getElementById("yr").textContent = new Date().getFullYear();