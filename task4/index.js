function validateform()
{
    let fname=document.querySelector(".first").value;
    let lname=document.querySelector(".last").value;
    let phone=document.querySelector(".phonenum").value;
    let email=document.querySelector(".Email").value;
    let passs1=document.querySelector(".firstpass").value;
    let pass2=document.querySelector(".confpass").value;
    let dob=document.querySelector(".dob").value;
    let addr=document.querySelector("#address").value;
    let mes=document.querySelector("#message").value;
    let error=document.querySelector(".ferror");

    if(fname=="")
    {
        error.textContent="Enter your FirstName";
    }
    else{
        error.textContent="";
    }
    
}