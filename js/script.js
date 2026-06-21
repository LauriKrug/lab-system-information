console.log("Script carregado!");

function login(){
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
        if(username == "admin" && password == "123")
        {
            window.location.href = "index.html";
        }else
        {
            alert("Usuário ou senha incorretos!");
        }
}