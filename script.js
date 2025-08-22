const input=document.getElementById("tex");
const listcont=document.getElementById("list-container");
function addtask(){
    if(input.value === ''){
        alert("You must write something!");
    }
    else{
        let li=document.createElement("li");
        li.innerHTML=input.value;
        listcont.appendChild(li);

        let Span=document.createElement("span");
        Span.innerHTML="\u00d7";
        li.appendChild(Span);
    }
    input.value='';
     savedata();
}

listcont.addEventListener("click",function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("check");
         savedata();
    }
    else if(e.target.tagName === "SPAN"){
        e.stopPropagation();
        e.target.parentElement.remove();
         savedata();
    }
},false);
input.addEventListener("keypress",function(e){
    if(e.key === "Enter"){
        addtask();
    }
})
function savedata(){
    localStorage.setItem("data",listcont.innerHTML);
}
function showdata(){
    listcont.innerHTML=localStorage.getItem("data");
}
showdata();