

function btn(){
    let name = document.getElementById('name').value.trim()
    let pass = document.getElementById('pass').value.trim()
    if(name==""){
        alert("Name Cannot be Empty")
        return
    }
    else if(pass=="") {
        alert("Password Cannot be Empty")
        return
    }
    let naam = localStorage.setItem("name",JSON.stringify(name))
    let pswd = localStorage.setItem("password",JSON.stringify(pass))
    window.location.href='loginpage.html'
}

function lbtn(){
    window.location.href = "loginpage.html";
}