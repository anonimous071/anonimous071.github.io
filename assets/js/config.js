/* Configuração d'O Farol: é aqui que se troca o link do cardápio e os horários. */
window.OFAROL = {
  // Link do cardápio (PDF, página, Linktree...). Enquanto estiver vazio,
  // os botões levam para a página "o cardápio está saindo do forno".
  // O endereço curto /cardapio/ redireciona para cá: bom para QR code nas mesas.
  cardapioUrl: '',

  // Link para avaliar no Google (no Perfil da Empresa: "Pedir avaliações").
  // Enquanto estiver vazio, o link "Deixar uma avaliação" não aparece no mural.
  avaliacaoUrl: 'https://g.page/r/Cd1cKK4K66wEEBM/review',

  fusoHorario: 'America/Sao_Paulo',
  diasAbertos: [0, 2, 3, 4, 5, 6], // 0 = domingo, 1 = segunda ... 6 = sábado
  abre: '13:30',
  fecha: '20:30',
  horaDoFarol: { inicio: '17:00', fim: '19:00' }
};
