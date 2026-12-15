const ordersExperienceData = (() => {
  const companies = ['Ticket Edenred', 'Alelo', 'VR', 'Pluxee', 'Caju', 'Flash', 'iFood Benefícios', 'Swile'];
  const groups = [
    {
      topic: 'Escolha do tipo de pedido',
      criteria: [
        ['Opções para começar', [
          'Em tela ou por planilha, com opção de ir direto à importação', 'Em tela, por arquivo ou cópia de pedido', 'Online ou por arquivo',
          'Em tela ou por planilha. EDI tem rota própria', 'Por colaborador, por time ou por planilha',
          'Por seleção ou por planilha', 'Recarga em tela ou por planilha', 'Avulso, por grupo ou por planilha',
        ]],
        ['Base usada e inclusão de pessoas', [
          'No digitado, seleciona da base ou abre Adicionar colaborador. No Figma, o modal pede CPF, nome completo, data de nascimento e endereço de entrega. Departamento é opcional. Permite definir benefícios e valores e adicionar um novo endereço. Aplicação no Elo em produção a confirmar.',
          'Seleciona da lista ou cadastra no pedido', 'Seleciona da base. Cadastro no pedido a confirmar',
          'Seleciona da base ou cadastra no digitado', 'A home orienta cadastrar antes de pedir',
          'Digitado usa a base; a planilha pode cadastrar e pedir no mesmo envio',
          'Seleciona da base na recarga em tela. Inclusão ali a confirmar',
          'Avulso usa a base; pedido por grupo exige grupo configurado',
        ]],
      ],
    },
    {
      topic: 'Configuração do pedido digitado',
      criteria: [
        ['O que define o pedido', [
          'Seleciona um contrato. No Elo, há categorias com saldos separados',
          'Seleciona os produtos do pedido', 'Escolhe Cartão VR e modalidade Voucher ou Crédito',
          'Seleciona produtos e benefícios por colaborador', 'Escolhe o tipo de pedido, como Multibenefícios',
          'Seleciona colaboradores e ajusta benefícios', 'Seleciona um ou mais benefícios da recarga',
          'Seleciona uma carteira por pedido avulso',
        ]],
        ['Como informa os valores', [
          'Preenche os valores dos colaboradores em tela', 'Aplica o valor a todos os selecionados',
          'Preenche valores por benefício para os trabalhadores', 'Informa valores por benefício e colaborador',
          'Informa o total e a parcela fixa por categoria elegível', 'Confere e ajusta valores dos colaboradores',
          'Define a distribuição e os valores para os participantes', 'Digita o valor de cada colaborador',
        ]],
      ],
    },
    {
      topic: 'Preparação do pedido por planilha',
      criteria: [
        ['Modelo e preenchimento', [
          'Modelo da Ticket Edenred. O Natal aceita arquivo antigo compatível', 'Modelos Excel e TXT', 'Gerador e orientações de preenchimento',
          'Modelo por produto. Formatos variam', 'Modelo com instruções. Guia indica CSV UTF-8',
          'Modelo Flash ou arquivo próprio', 'Modelo de recarga a confirmar', 'Modelo customizado. CPF, benefício e valor obrigatórios',
        ]],
        ['Validação e primeiro retorno', [
          'Alimentação Natal: aponta a linha com erro. Na planilha multi-CNPJ, Análise do Arquivo agrupa erros por CNPJ e contrato. O RH corrige fora do portal e reenvia. O lote aguarda a correção para liberar o pagamento.',
          'Sistema de Pedidos, TXT: o retorno indica linha e posição do erro. O RH corrige o arquivo e reenvia. Retorno do CSV a confirmar.', 'Validação após envio; erros em Meus Pedidos',
          'Protocolo para consulta após processamento', 'Guia descreve a revisão do mapeamento de colunas. Edição de CPF e valor e tratamento das linhas válidas em arquivo com erros a confirmar.',
          'IA mapeia colunas do arquivo próprio; RH pode ajustar. Edição de CPF e valor e tratamento das linhas válidas em arquivo com erros a confirmar.', 'Recarga via planilha: relaciona as colunas do arquivo antes de escolher o saldo e conferir participantes e valores. Mensagens de erro e reenvio a confirmar.',
          'Mapeia colunas automaticamente e permite corrigir',
        ]],
      ],
    },
    {
      topic: 'Pagamento, datas e entrega',
      criteria: [
        ['Meios de pagamento', [
          'Pix e boleto', 'Boleto no fluxo Pod observado', 'Boleto pré-pago no primeiro pedido do Cartão VR',
          'Boleto pré-pago; modalidade varia por contrato', 'Pix, boleto e Créditos Caju',
          'Pix, boleto e Flash Cash', 'Pix e boleto no manual de recargas', 'Boleto, QR Code Swile e Swile Crédito',
        ]],
        ['Quando se escolhe o meio', [
          'Depois de conferir o resumo, tanto no digitado quanto por planilha',
          'Pod: antes da revisão final', 'Primeiro pedido: com a data do crédito. Arquivo: antes do envio',
          'Condição por contrato. Escolha em tela a confirmar', 'No digitado documentado, antes do envio',
          'Dispõe de pagamento no digitado e na planilha. Pix antes de finalizar',
          'Na recarga em tela, antes do resumo. Na planilha, a documentação orienta a agendar e revisar após conferir participantes e valores. Momento da escolha do meio a confirmar.',
          'Após o resumo, nos três formatos',
        ]],
        ['Data de crédito ou distribuição', [
          'Natal: data de crédito e vencimento do boleto', 'Data de disponibilização do saldo',
          'Primeiro pedido: data junto ao meio de pagamento', 'Em tela, pode ajustar a data na revisão',
          'Data do depósito pode ser agendada', 'Define a data de disponibilização antes de finalizar o Pix',
          'Distribui após aprovação ou na data escolhida', 'Após o meio. Vencimento adicional se for boleto',
        ]],
        ['Endereço quando há emissão de cartão', [
          'No modal do digitado no Figma, o endereço de entrega é obrigatório e dá para cadastrar um novo. Tela e regra no Elo em produção a confirmar.',
          'Local de entrega previsto no contrato; tela a confirmar', 'Local de entrega no cadastro do trabalhador',
          'Por benefício emitido. No Multi, um endereço para o cartão',
          'Entrega na empresa ou na casa do colaborador', 'Entrega centralizada ou individual',
          'Gaveta: quantidade e endereço antes de confirmar', 'Entrega na empresa ou individual, conforme modalidade',
        ]],
        ['CPF quando há emissão de cartão', [
          'Obrigatório no modal Adicionar colaborador do digitado no Figma. Exigência específica na emissão Elo em produção a confirmar.',
          'Contrato exige CPF do usuário. Campo na tela a confirmar',
          'CPF no cadastro. Provisório vinculado ao CNPJ tem outro fluxo',
          'Obrigatório no cadastro do novo colaborador',
          'CPF obrigatório no cadastro por planilha', 'CPF no cadastro prévio da pessoa',
          'Gaveta: CPF só no vínculo posterior. Nominal: usa a base',
          'CPF do colaborador na planilha individual ou do responsável na remessa à empresa',
        ]],
      ],
    },
    {
      topic: 'Revisão e validação do pedido',
      criteria: [
        ['Conferência antes de finalizar', [
          'Resumo após a montagem ou a validação do arquivo, antes de pagamento e datas',
          'Confere quantidade, valores e revisão final',
          'Conformidade cadastral começa na seleção; resumo a confirmar',
          'Revisão com totais e taxas; aceite se exigido',
          'Resumo independente no digitado a confirmar',
          'Revisa valores e condições antes de finalizar',
          'Resumo e confirmação depois de configurar pagamento e distribuição',
          'Confere os valores e escolhe o CNPJ pagador, antes do pagamento',
        ]],
      ],
    },
    {
      topic: 'Registro e geração da cobrança',
      criteria: [
        ['Quando o pedido aparece registrado', [
          'Natal: número antes de escolher o pagamento. Elo a confirmar',
          'Pod: pedido concluído com boletos pendentes',
          'Primeiro pedido: registrado com análise cadastral em curso',
          'Pré-pago: confirmação após revisão e aceite, quando exigido',
          'Multibenefícios: recebido com pendência', 'Por seleção: criado e aguardando pagamento',
          'Recarga em tela: ID aparece na emissão do boleto',
          'Pedido confirmado; crédito depende da compensação',
        ]],
        ['Quando a cobrança fica disponível', [
          'Natal: após configurar pagamento. Elo: instruções Pix no pós-checkout',
          'Pod: boletos na conclusão; um envio pode gerar dois pedidos por CNPJ',
          'Boleto pré-pago após aprovação cadastral no primeiro pedido',
          'Boleto pré-pago pode aparecer na conclusão', 'Cobrança após o envio; momento exato a confirmar',
          'Instruções na confirmação. Boleto enviado ao administrador',
          'Boleto após confirmar a recarga', 'Boleto ou QR após confirmar o pedido',
        ]],
      ],
    },
    {
      topic: 'Acompanhamento',
      criteria: [
        ['Status do pedido e do crédito', [
          'Home ou Meus Pedidos: pagamento, agendamento e detalhe',
          'Consulta de pedidos. Estados no recorte Pod a confirmar',
          'Meus Pedidos: conformidade por pessoa e acesso ao boleto',
          'Detalhe mostra créditos, beneficiários e pendências',
          'Detalhe do pedido com filtro de situação por colaborador',
          'Lista de pedidos mostra o status do pagamento',
          'Histórico de recargas com download do detalhamento. No boleto, agendamento após compensação.',
          'Dash RH: cobrança, agendamento e aprovações parciais',
        ]],
        ['Previsão e rastreio do cartão', [
          'Previsão na confirmação da contratação online. Elo a confirmar',
          'Pod: até 10 dias úteis no contrato; primeira exibição a confirmar',
          'Prazo atual no SuperPortal a confirmar',
          'Rastreio por remessa. Primeira exibição do prazo a confirmar',
          'Até 7 dias úteis conforme a região; exibição no pedido a confirmar',
          'Prazo e rastreio em Cartões Físicos → Pedidos',
          'Previsão na confirmação e no detalhe da solicitação',
          'Prazo na FAQ; rastreio no detalhe da solicitação',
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
