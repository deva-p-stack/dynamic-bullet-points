
import './style.css'


let parent = document.querySelector('#parent');

let inputname = document.querySelector('#name');




let clearitems = document.querySelector('#clear-items');


clearitems.addEventListener("click",function(){
    let newdiv = document.querySelector('.newdiv-title');
     newdiv.remove();
})

let cleartext = document.querySelector('#clear-text');

cleartext.addEventListener("click",function(){
    
   inputname.value = "";
})


let additem = document.querySelector('#add-items');

additem.addEventListener("click",function(){





let newdiv = document.querySelector('.newdiv-title');

if(!newdiv){
newdiv = document.createElement('div');
newdiv.className = "newdiv-title bg-white max-w-lg w-full h-auto px-5 pb-5 pt-3 rounded-lg flex flex-col gap-3 ";
parent.append(newdiv);
}



let h3 = document.querySelector('.ul-title');

if(!h3){
     h3 = document.createElement('h3'); 
     h3.className ="ul-title text-center text-lg font-medium";
     h3.textContent ="Today’s Homework List";    
     newdiv.append(h3);
}



let ul = document.querySelector('.homework-list');

if(!ul){
    
     ul = document.createElement('ul'); 
     ul.className = "homework-list";     
      newdiv.appendChild(ul);
}

let li = document.createElement('li');
li.className ="flex mt-3  border-gray-400 justify-between gap-5  items-center py-1.5 border rounded-lg px-3 ";
if (!inputname.value.trim()){
 return;
}

let span = document.createElement('span');
span.textContent =  inputname.value.trim();


let svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
svg.setAttribute("class","delete-icon cursor-pointer active:scale-95");
svg.setAttribute("width","32");
svg.setAttribute("height","32");
svg.setAttribute("viewBox","0 0 24 24");
svg.innerHTML = `<path fill="currentColor" d="m12 12.727l-3.592 3.592q-.16.16-.354.15T7.7 16.3t-.16-.364q0-.203.16-.363L11.273 12L7.681 8.433q-.16-.16-.15-.364t.169-.363t.364-.16q.203 0 .363.16L12 11.298l3.567-3.592q.16-.16.354-.16t.354.16q.166.165.166.366t-.166.36L12.702 12l3.592 3.592q.16.16.16.354t-.16.354q-.165.166-.366.166t-.36-.166z"/>`;




newdiv.append(h3);
newdiv.append(ul);
ul.append(li);
li.append(span, svg);

parent.append(newdiv);




svg.addEventListener("click", function(){
li.remove();
})


    
})







