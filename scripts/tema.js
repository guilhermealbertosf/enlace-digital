// ==========================================================
// Enlace Digital — tema claro / escuro
//
// Como funciona:
//   - O tema escolhido vira o atributo data-tema="claro" ou "escuro"
//     no <html>. Todas as cores da página (estilos/base.css) mudam
//     por causa desse atributo.
//   - A escolha da pessoa fica salva no navegador (localStorage).
//   - Se ela nunca escolheu, usamos o tema do sistema
//     (prefers-color-scheme) e acompanhamos se ele mudar.
//
// Este arquivo é carregado no <head> (sem defer) de propósito: assim o
// tema certo é aplicado ANTES da página aparecer e não pisca de branco.
// ==========================================================
(function () {
   const CHAVE = "tema";
   const sistemaEscuro = window.matchMedia("(prefers-color-scheme: dark)");

   // Tema que a pessoa escolheu antes ("claro", "escuro") ou null
   function lerEscolha() {
      try {
         const salvo = localStorage.getItem(CHAVE);
         return salvo === "claro" || salvo === "escuro" ? salvo : null;
      } catch (erro) {
         // Navegador com armazenamento bloqueado: segue sem salvar
         return null;
      }
   }

   function salvarEscolha(tema) {
      try {
         localStorage.setItem(CHAVE, tema);
      } catch (erro) {
         // sem problema, o tema só não será lembrado na próxima visita
      }
   }

   // Escolha da pessoa; se não houver, o tema do sistema
   function temaInicial() {
      return lerEscolha() || (sistemaEscuro.matches ? "escuro" : "claro");
   }

   // Liga o tema na página, no botão e na cor da barra do navegador (celular)
   function aplicarTema(tema) {
      document.documentElement.setAttribute("data-tema", tema);

      const corDaBarra = document.querySelector('meta[name="theme-color"]');
      if (corDaBarra) {
         corDaBarra.setAttribute("content", tema === "escuro" ? "#2A2062" : "#533886");
      }

      const botao = document.getElementById("botao-tema");
      if (botao) {
         // aria-pressed avisa os leitores de tela se o modo escuro está ligado
         botao.setAttribute("aria-pressed", tema === "escuro" ? "true" : "false");
      }
   }

   // 1) Imediatamente, ainda no <head>
   aplicarTema(temaInicial());

   // 2) Quando a página termina de carregar, o botão já existe: ligamos o clique
   document.addEventListener("DOMContentLoaded", function () {
      const botao = document.getElementById("botao-tema");
      aplicarTema(document.documentElement.getAttribute("data-tema"));

      if (!botao) {
         return;
      }

      botao.addEventListener("click", function () {
         const atual = document.documentElement.getAttribute("data-tema");
         const novo = atual === "escuro" ? "claro" : "escuro";
         salvarEscolha(novo);
         aplicarTema(novo);
      });
   });

   // 3) Se a pessoa nunca escolheu, acompanha o sistema quando ele muda
   sistemaEscuro.addEventListener("change", function () {
      if (!lerEscolha()) {
         aplicarTema(temaInicial());
      }
   });
})();
