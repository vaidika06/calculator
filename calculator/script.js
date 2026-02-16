console.log("Let's write javascript");
const display = document.querySelector(".result");
const buttons = document.querySelectorAll("p");

//Loop through buttons and add click event to each
buttons.forEach((button)=>{
    button.addEventListener(("click"),()=>{
        const value = button.textContent;
        if(value==="AC"){
            display.textContent="";
        }
        else if(value==="DEL"){
            display.textContent = display.textContent.slice(0,-1);
        }
        else if(value==="=")
            try{
            display.textContent = eval(display.textContent);
            }catch{
            display.textContent='Error';
            }
        else{
            display.textContent+=value;
        }
        //Correct class toggle here
        button.classList.add("clicked");
        setTimeout(()=>{
            button.classList.remove("clicked");
        },150 )
    })

})
