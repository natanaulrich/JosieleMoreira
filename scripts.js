function toggleConteudo(indice) {
    const conteudos = document.querySelectorAll('.conteudo-extra');

    // Se quiser que apenas um fique aberto por vez, use a linha abaixo:
    //conteudos.forEach((item, i) => { if(i !== indice) item.classList.remove('aberto'); });

    conteudos[indice].classList.toggle('aberto');
}