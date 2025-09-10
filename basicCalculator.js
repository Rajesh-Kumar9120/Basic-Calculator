let x=document.querySelectorAll("button");
let y=document.getElementById("result");
for( let i=0;i<x.length;i++)
{
    x[i].addEventListener("click",()=>{
        let buttonValue=x[i].textContent;
        if(buttonValue==="C")
        {
            clearResult();
        }
        else if(buttonValue==="="){
            calculateResult();
        }else{
            appendValue(buttonValue);
        }

    })

}
function clearResult(){
    y.value="";
}
function calculateResult(){
    y.value=eval(y.value);
}
function appendValue(buttonValue){
    y.value+=buttonValue;
}