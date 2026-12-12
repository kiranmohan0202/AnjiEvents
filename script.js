// ---- Owner WhatsApp number: country code + number, no + sign ----
var OWNER="+919908845834";
document.getElementById("waFloat").href="https://wa.me/"+OWNER+"?text="+encodeURIComponent("Hello Anji Events, I would like to enquire about decoration services.");


// Counters
(function(){var els=document.querySelectorAll("[data-n]");
function run(e){var n=+e.dataset.n,s=0,st=Math.max(1,Math.round(n/40));var t=setInterval(function(){s+=st;if(s>=n){s=n;clearInterval(t)}e.textContent=s+(n>=100?"+":"")},30)}
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){run(x.target);io.unobserve(x.target)}})});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.textContent=e.dataset.n})}})();

// Gallery filter + lightbox
var gal=document.getElementById("gal"),lb=document.getElementById("lb"),big=document.getElementById("lbbig");
document.getElementById("chips").addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;
 document.querySelectorAll(".chip").forEach(function(c){c.classList.remove("on")});b.classList.add("on");
 var f=b.dataset.f;gal.querySelectorAll(".tile").forEach(function(t){t.classList.toggle("hide",f!=="all"&&t.dataset.c!==f)})});
gal.addEventListener("click",function(e){var t=e.target.closest(".tile");if(!t)return;
 big.style.background=t.style.background;big.innerHTML=t.innerHTML;lb.classList.add("on")});
lb.addEventListener("click",function(){lb.classList.remove("on")});
document.getElementById("photoIn").addEventListener("change",function(e){
 Array.prototype.forEach.call(e.target.files,function(f){var t=document.createElement("button");t.className="tile";t.dataset.c="all";
  var im=document.createElement("img");im.alt=f.name;im.src=URL.createObjectURL(f);t.appendChild(im);gal.insertBefore(t,gal.firstChild)})});
document.getElementById("videoIn").addEventListener("change",function(e){var f=e.target.files[0];if(!f)return;var p=document.getElementById("player");p.src=URL.createObjectURL(f);p.play().catch(function(){})});

document.getElementById("waContact").href=document.getElementById("waFloat").href;

function hideSplash(){var s=document.getElementById("splash");if(s)s.classList.add("hide")}
window.addEventListener("load",function(){setTimeout(hideSplash,2500)});
setTimeout(hideSplash,4000);