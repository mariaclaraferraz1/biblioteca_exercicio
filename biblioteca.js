const formulario = document.querySelector('form');

formulario.addEventListener('submit', function (event) {

    event.preventDefault();

    const livro = document.getElementById('livro').value.trim();
    const autor = document.getElementById('autor').value.trim();
    const editor = document.getElementById('editor').value.trim();
    const ano = document.getElementById('ano').value;
    
    alert(
        "Cadastrado com sucesso!\n" +
        "Livro: " + livro + "\n" +
        "Autor(a): " + autor + "\n" +
        "Editora: " + editor + "\n" +
        "Ano: " + ano
    );
});