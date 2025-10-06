let genero = prompt(`Escolha o seu gênero de música favorito:
1 - Rock
2 - Pop
3 - Hip Hop
4 - Eletrônica
5 - Jazz
6 - Clássica`)

let titulo = document.getElementById("generoFavorito");

switch (genero) {
    case "1":
        titulo.textContent += "Rock!";
        break;
    case "2":
        titulo.textContent += "Pop!";
        break;
    case "3":
        titulo.textContent += "Hip Hop!";
        break;
    case "4":
        titulo.textContent += "Eletrônica!";
        break;
    case "5":
        titulo.textContent += "Jazz!";
        break;
    case "6":
        titulo.textContent += "Clássica!";
        break;
    default:
        titulo.textContent = "Escolha inválida! Digite um número de 1 a 6.";
}