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

    const nome = document.getElementById('nome').value.trim();
    const servico = document.getElementById('servico').value;
    const mensagem = document.getElementById('mensagem').value.trim();

    const telefoneWhatsApp = "258835143454";

    const textoPuro = `Olá, Saimone Tech!\n\n*Nome:* ${nome}\n*Serviço desejado:* ${servico}\n*Detalhes:* ${mensagem}`;
    const textoCodificado = encodeURIComponent(textoPuro);

    // Usa ://whatsapp.com que funciona tanto no celular quanto no WhatsApp Web do PC
    const url = `https://://whatsapp.com/send?phone=${telefoneWhatsApp}&text=${textoCodificado}`;

    window.open(url, '_blank');
  });
}

