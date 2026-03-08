function checkName(){

let name=document.getElementById("name").value.toLowerCase();

if(name==="devyani"){

document.getElementById("login").style.display="none";
document.getElementById("surprise").style.display="block";

startAnimation();

}
else{

alert("Open this message write ur name❤️");

}

}

function startAnimation(){

gsap.to("#title",{opacity:1,y:-20,duration:1});

gsap.to("#nameText",{opacity:1,y:-10,duration:1,delay:1});

gsap.to("#finalText",{opacity:1,scale:1.2,duration:1,delay:2});

createHearts();

}

function createHearts(){

setInterval(()=>{

let heart=document.createElement("div");

heart.className="heart";
heart.innerHTML="❤";

heart.style.left=Math.random()*100+"vw";
heart.style.fontSize=(Math.random()*30+10)+"px";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},5000);

},300);

}