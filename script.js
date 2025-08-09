document.addEventListener(`DOMContentLoaded`,function(){
    let input =document.querySelector(`.input`);
    let addBtn =document.querySelector(`.addBtn`);
    let tasklist=document.querySelector(`.tasklist`);
   function addtask(){
    if(input.value.trim()===``){
        alert(`you must write something`)
    }
    else{
        let li=document.createElement(`li`)
        li.textContent=input.value.trim();
        tasklist.appendChild(li);
        li.classList.add(`task`);
        let close=document.createElement('span')
        close.textContent='\u00D7' 
        close.classList.add(`close`)
        li.appendChild(close)
        close.addEventListener(`click`,function(){
            li.remove()
        })
        input.value=``
        savedata()
    }
   }
   addBtn.addEventListener(`click`,addtask);
   input.addEventListener(`keypress`,function(e){
    if(e.key===`Enter`){
        addtask();
    
    }
   })
   tasklist.addEventListener(`click`,function(e){
    if(e.target.tagName===`LI`){
        e.target.classList.toggle(`checked`)
        savedata()
        
    }
    else if(e.target.tagName===`SPAN`){
        e.target.parentElement.remove()
        savedata()
    }
   });
   function savedata(){
    localStorage.setItem(`data`,tasklist.innerHTML)
   }
   function showdata(){
    tasklist.innerHTML=localStorage.getItem(`data`) ||``
   }
   showdata()
    


});
