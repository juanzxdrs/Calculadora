function logar(){

    var login = document.getElementById('login').value;
    var senha = document.getElementById('senha').value;

    if (login == "0611" && senha == "2024"){
        alert('Bem-vindo');
        location.href = "page.html";
    }    
   

    else {
        alert('Usuário ou Senha incorretos')
    }
}