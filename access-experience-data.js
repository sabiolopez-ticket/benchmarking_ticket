const accessExperienceData = (() => {
  const companies = ['Ticket Edenred', 'Alelo', 'VR', 'Pluxee', 'Caju', 'Flash', 'iFood Benefícios', 'Swile'];
  const notVisible = 'Não visível na tela';
  const notDocumented = 'Não documentado';
  const groups = [
    {
      topic: 'Login público',
      criteria: [
        ['Portal observado', [
          'Novo Portal Ticket', 'Sistema de Pedidos', 'Portal RH Benefícios', 'Brasil para Clientes',
          'Área da empresa', 'Plataforma Flash', 'Plataforma do Gestor', 'Dash RH',
        ]],
        ['Dados de entrada', [
          'E-mail e senha', 'Usuário e senha', 'E-mail e senha', 'E-mail e senha',
          'CPF e senha', 'CPF e senha', 'E-mail corporativo e senha', 'E-mail e senha',
        ]],
        ['Recuperação visível', [
          'Senha', 'Senha, junto ao primeiro acesso', 'Senha e e-mail', 'Senha',
          'Senha', 'Senha', 'Senha', 'Senha',
        ]],
        ['Atalho de primeiro acesso', [
          'Link próprio', 'Mesmo link da recuperação', 'Atalho de cadastro', notVisible,
          notVisible, 'Link próprio', notVisible, notVisible,
        ]],
        ['Outros elementos visíveis', [
          'Atalho do TEP para o novo portal', 'Aviso de atualização do login', 'Rota adicional para o SuperPortal',
          'Atalho para contratação', 'Mesmos dados do app', 'Entrada por SSO', 'reCAPTCHA', 'Voltar ao site Swile',
        ]],
      ],
    },
    {
      topic: 'Primeiro acesso e MFA',
      criteria: [
        ['MFA no primeiro acesso', [
          'Documentado. Método a confirmar', notDocumented, 'SuperPortal: verificação a confirmar', notDocumented,
          'Anotado no Figma. Método a confirmar', notDocumented, notDocumented, notDocumented,
        ]],
        ['Alternativa se o código não chega', Array(companies.length).fill(notDocumented)],
      ],
    },
    {
      topic: 'Ajuda e suporte',
      criteria: [
        ['Ajuda no login público', [
          notVisible, 'Central, telefones e horários', 'Ajuda no SuperPortal', 'Telefones no rodapé',
          notVisible, 'Telefone e “Fale conosco”', notVisible, notVisible,
        ]],
        ['Orientação na chegada ao portal', [
          '“Novo pedido” e guias na home', notDocumented, 'SuperPortal: chegada à aba Benefícios',
          'Home localizada. Cenário a confirmar', 'Checklist “Comece por aqui”', notDocumented,
          'Seção de onboarding localizada', 'Tour e tutorial de implantação',
        ]],
        ['Ajuda na home ou no onboarding', [
          'Guias e FAQ na home', notDocumented, 'Entrada de ajuda a confirmar no SuperPortal', notDocumented,
          'Guia e central de ajuda na home', notDocumented, 'Caminho até o Beni a confirmar',
          'FAQ, tutorial e contato ao fim do tour',
        ]],
        ['Atendimento no portal', [
          notDocumented, notDocumented, 'Chat e Central localizados no SuperPortal', notDocumented,
          notDocumented, notDocumented, 'Seção do Beni localizada', 'Formulário e chat em “Fale com a Swile”',
        ]],
      ],
    },
  ];
  return groups.flatMap(({ topic, criteria }) => criteria.map(([label, answers]) => ({
    topic,
    label,
    companies: Object.fromEntries(companies.map((name, index) => [name, { summary: answers[index] }])),
  })));
})();
