const users = [];

function dispMessage(){
    let email = document.getElementById("txtemail").value;
    let password = document.getElementById("txtpassword").value;
    let found = users.find(
        (element) => element.email === email && element.password === password
    );
    if (found) {
      //lblMessage.innerHTML =" welcome";
        lblMessage.innerHTML = "Hi , Welcome "+ name + "!";
    } else {
        lblMessage.innerHTML = "Access Denied";
    }
    
   
}

function showLoginForm(){
    let str = `<h3>Login form</h3>
        <h6><p><label id="lblMessage" class="label1"></label></p></h6>
        <p><label>Email</label></p>
        <p><input type="text" id="txtemail" /></p>
        <p><label>password</label></p>
        <p><input type="password" id="txtpassword"/></p>
        <p><button class="login-btn" onclick="dispMessage()">Log In</button></p>
        <hr>
        <p><button class="createaccount-btn" onclick="showRegistrationForm()">Create Account</button></p>
    `
    root.innerHTML = str
}

function showRegistrationForm(){
    let str = `<h3>Registratiion form </h3>
        <p><label>Name</label></p>
        <p><input type="text" id="username" placeholder =" Enter your Full name" /></p>
        <p><label>Email</label></p>
        <p><input type="email" id="useremail" placeholder =" Enter your Email id" /></p>
        <p><label>password</label></p>
        <p><input type="password" id="userpassword" placeholder = " Enter a 4 digit password"/></p>
        <div>
            <p><button class ="submit" onclick="addUser()">SUBMIT</button></p>
            <hr>
            <p><button class ="almem" onclick="showLoginForm()">Already a member?</button></p>
            <p>Already a member?<a href="#">Login here</a></p>
        </div><h6><p><label id="lblMessage2" class="label1"></label></p></h6>`
    root.innerHTML = str
}

function dispMessage2(){
    lblMessage2.innerHTML = "Hi ! Now "+ document.getElementById("username").value + " is a member of this organization. "
}

function addUser(){
    let name = document.getElementById("username").value;
    let email = document.getElementById("useremail").value;
    let password = document.getElementById("userpassword").value;
    let user = {name:name,email:email,password:password};
    users.push(user);
    showLoginForm();
    console.log(users);

}