    
var array=['a','b','c','d','1','2','3','4','5','6','7','8','9','0','e','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z','1','2','3','4','5','6','7','8','9','0','A','B','C','D','E','E','F','G','H','I','J','K','L','M','N','O','P','Q','S','U','V','W','X','Y','Z']
var a=document.getElementById("span1")
var b=document.getElementById("span2")
var c=document.getElementById("span3")
var g=document.getElementById("span4")
var h=document.getElementById("span5")
var i=document.getElementById("span6")
var d=document.getElementById("input")
var e=document.getElementById("btn")
var f=document.getElementById("result")
function fun(){
a.textContent=array[Math.floor(Math.random()*array.length)]
b.textContent=array[Math.floor(Math.random()*array.length)]
c.textContent=array[Math.floor(Math.random()*array.length)]
g.textContent=array[Math.floor(Math.random()*array.length)]
h.textContent=array[Math.floor(Math.random()*array.length)]
i.textContent=array[Math.floor(Math.random()*array.length)]
}

function def(){
    var m=d.value
    console.log(b.textContent)
    var final=a.textContent+b.textContent+c.textContent+g.textContent+h.textContent+i.textContent
    
    if(final==m){
       fun();
       window.location.href = "result.html";
       f.textContent="CORRECT"
       f.style.color="green"
    }
    else if (m.length!=6) {
        alert("enter a valid captcha")
        fun();
     
    } else {
        fun();
         f.textContent="WRONG"
         f.style.color="red"
         f.style.fontFamily="'Grechen Fuemen', cursive"
    }

}
window.onload=function(){
    fun()
};
