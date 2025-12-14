let body = document.body

let m1 = document.getElementById("m1")

let div1 = document.createElement("div")
let one1 = document.getElementById("one1")

m1.appendChild(div1)

div1.setAttribute("id","div1")

m1.addEventListener("mouseover",()=>{
    div1.innerHTML = `<ul>
          <li>Merchandise</li>
          <li>Extra</li>
          <li>Reward</li> 
    </ul>`
})

m1.addEventListener("mouseleave",()=>{
    div1.innerHTML = ``
})

let btn1 = document.getElementById("btn1")
let l1 = document.getElementById("l1")
let pass = "hide"
btn1.addEventListener("click",()=>{
      if(pass == "hide"){
        pass = "visible"
        l1.style.right = '0px'
        l1.style.transitionDuration = '2s'
      }else{
        pass = "hide"    
        l1.style.right = '-310px'
      }
})

let icon = document.getElementById("icon")


let menuOpen = false;

icon.addEventListener("click", (e) => {
    e.preventDefault();
    if (!menuOpen) {
        one1.style.display = "flex";
        one1.style.flexDirection = "column";
        one1.style.position = "absolute";
        one1.style.top = "25px";
        one1.style.left = "0px";
        one1.style.gap = '10px'
        one1.style.backgroundColor = "black";
        one1.style.width = "fit-content";
        menuOpen = true;
    } else {
        one1.style.display = "none";
        menuOpen = false;
    }
});

let arr = ['./i1.jpg','./i2.jpg','./i3.jpg']

let div5 = document.getElementById("div5")
let image = document.getElementById("image")
let p = 0
setInterval(()=>{
   image.src = arr[p]
   p++;

   if(p == arr.length){
    p =1
   }
},2000)