// 1. Menu responsivo para telemóvel
const btnMobile = document.getElementById('btn-mobile');
const navLinks = document.getElementById('nav-links');

if (btnMobile) {
  btnMobile.addEventListener('click', () => {
    navLinks.classList.toggle('aberto');
  });
}

// 2. Envio de formulário direto para o WhatsApp da Saimone Tech
const formOrcamento = document.getElementById('form-orcamento');

if (formOrcamento) {
  formOrcamento.addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const servico = document.getElementById('servico').value;
    const mensagem = document.getElementById('mensagem').value;

    // Substitua pelo seu número real com o indicativo 258
    const telefoneWhatsApp = "258835143454";

    const texto = `Olá, Saimone Tech!%0A%0A*Nome:* ${nome}%0A*Serviço desejado:* ${servico}%0A*Detalhes:* ${mensagem}`;
    const url = `https://wa.me{telefoneWhatsApp}?text=${texto}`;

    window.open(url, '_blank');
  });
}
