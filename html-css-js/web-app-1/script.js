function dispMessage(){
    // alert("Hello ! ..Welcome "+document.getElementById("txtUser").value)
    // // alert(c)
    //alert("Hello! Welcome User...")
    // lblMessage.innerHTML = "Hello ! .. Welcome "+document.getElementById("txtUser").value + ". YOUR PASSWORD IS : " + document.getElementById("txtpassword").value
    let user = document.getElementById("txtuser").value
    let password = document.getElementById("txtpassword").value
    if (user === "SSPRAJWALA" && password == 1234){
        lblMessage.innerHTML = "Hello ! .. Welcome "+document.getElementById("txtuser").value + ".  YOUR PASSWORD IS :  " + document.getElementById("txtpassword").value
    }
    else{
        lblMessage.innerHTML = "Access Denied"
    }
   
}