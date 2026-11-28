// 1. Menu responsivo para telemóvel
const btnMobile = document.getElementById('btn-mobile');
const navLinks = document.getElementById('nav-links');

if (btnMobile) {
  btnMobile.addEventListener('click', () => {
    navLinks.classList.toggle('aberto');
  });
}

// 2. Envio inteligente para o WhatsApp (Telemóvel ou PC)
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

    // Detecta se está no telemóvel ou no computador
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const url = isMobile
      ? `https://whatsapp.com{telefoneWhatsApp}&text=${textoCodificado}`
      : `https://whatsapp.com{telefoneWhatsApp}&text=${textoCodificado}`;

    const botao = formOrcamento.querySelector('button[type="submit"]');
    if (botao) {
      botao.textContent = "A abrir o WhatsApp...";
    }

    // Cria ou atualiza um link manual de segurança caso o navegador bloqueie
    let linkReserva = document.getElementById('link-reserva-wpp');
    if (!linkReserva) {
      linkReserva = document.createElement('p');
      linkReserva.id = 'link-reserva-wpp';
      linkReserva.style.marginTop = '15px';
      linkReserva.style.textAlign = 'center';
      formOrcamento.appendChild(linkReserva);
    }
    linkReserva.innerHTML = `<a href="${url}" target="_blank" style="color: #38bdf8; text-decoration: underline;">Se não abriu automaticamente, clique aqui para enviar no WhatsApp</a>`;

    // Tenta abrir o WhatsApp
    window.location.href = url;
  });
}
