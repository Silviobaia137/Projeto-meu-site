const formulario = document.getElementById('contatoForm');

if (formulario) {
  formulario.addEventListener('submit', function (e) {
    e.preventDefault();

    const nome = document.getElementById('nome')?.value || '';
    const email = document.getElementById('email')?.value || '';
    const mensagem = document.getElementById('mensagem')?.value || '';

    const texto = `Olá Silvio Baia!\nNome: ${nome}\nE-mail: ${email}\nMensagem: ${mensagem}`;
    const url = `https://wa.me/5591984768854?text=${encodeURIComponent(texto)}`;

    window.open(url, '_blank');
  });
}

