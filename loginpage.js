
let naam = JSON.parse(localStorage.getItem("name"))
let pswd = JSON.parse(localStorage.getItem("password"))
function btn(){
    let nam = document.getElementById('name').value.trim()
    let pass = document.getElementById('pass').value.trim()

    if((nam!=naam) || (pass!=pswd)){
        alert("Wrong details !")
        return
    }
    window.location.href = "webpage.html"; 
}

function sbtn(){
    window.location.href = "signinpage.html";
}