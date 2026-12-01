function contarClique(botao) {
    const spanNumero = botao.querySelector('span');
    let valorAtual = parseInt(spanNumero.textContent);
    spanNumero.textContent = valorAtual + 1;
}