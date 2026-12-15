const orderJourneySteps = {
  entrada: 'Tipo de pedido',
  produto: 'Produto',
  tipoProduto: 'Tipo + produto',
  grupo: 'Grupo',
  montagem: 'Montagem',
  arquivo: 'Importação',
  validacao: 'Validação',
  resumo: 'Resumo',
  pagamento: 'Pagamento',
  datas: 'Agendar',
  registro: 'Pedido criado',
  cobranca: 'Cobrança',
  acompanhar: 'Acompanhar',
  pendente: 'A confirmar',
};

const ticketStepsAfterPreparation = [
  ['resumo', 'O RH confere e confirma o resumo do pedido antes de definir pagamento e datas.'],
  ['pagamento', 'Define a forma de pagamento e as datas do pedido.', 'Pagamento e datas'],
  ['cobranca', 'O RH recebe a cobrança ou as instruções para pagar de acordo com o meio escolhido.'],
  ['acompanhar', 'O status e os detalhes ficam em Últimos pedidos na home ou em Meus pedidos, inclusive enquanto o pagamento está pendente.'],
];

const ticketAssemblyStep = [
  'montagem',
  'O RH seleciona pessoas e informa valores. No Figma, Adicionar colaborador exige CPF, nome completo, data de nascimento e endereço de entrega. Departamento é opcional. O modal permite definir benefícios e valores e adicionar endereço. Confirmar aplicação no Elo em produção.',
];

const ticketFileSteps = [
  ['arquivo', 'O RH envia a planilha. No recorte Alimentação Natal, pode baixar o modelo da Ticket Edenred ou reutilizar um arquivo antigo compatível.'],
  ['validacao', 'Em Alimentação Natal, o portal indica a linha com erro. Na planilha multi-CNPJ, Análise do Arquivo mostra os erros por CNPJ e contrato. Se houver erro, o RH corrige a planilha e volta à importação para reenviar o arquivo. O lote segue para pagamento após a correção.'],
  ...ticketStepsAfterPreparation,
];

const swileStepsAfterPreparation = [
  ['resumo', 'Confere valores e escolhe o CNPJ pagador.'],
  ['pagamento', 'Escolhe boleto, QR Code Swile ou Swile Crédito.'],
  ['datas', 'Agenda o crédito e informa o vencimento se escolher boleto.'],
  ['registro', 'Conclui depois da etapa opcional de observação da nota fiscal.'],
  ['cobranca', 'Quando aplicável, boleto ou QR Code fica disponível após a confirmação.'],
  ['acompanhar', 'Na Dash RH, consulta o status do pagamento e da disponibilização do crédito.'],
];

const orderJourneyData = {
  digitado: [
    ['Ticket Edenred', 'Fluxo padrão', [
      ['entrada', 'O RH escolhe o pedido digitado na tela de formato.'],
      ['produto', 'Na etapa seguinte, o RH escolhe o produto ou contrato e inicia o pedido.'],
      ticketAssemblyStep,
      ...ticketStepsAfterPreparation,
    ]],
    ['Ticket Edenred', 'Módulo de produto', [
      ['tipoProduto', 'Na outra variante do portal, o RH escolhe digitado e produto na tela inicial.'],
      ticketAssemblyStep,
      ...ticketStepsAfterPreparation,
    ]],
    ['Alelo', 'Fluxo padrão', [
      ['entrada', 'O Sistema de Pedidos oferece a modalidade em tela.'],
      ['produto', 'O guia público situa a escolha dos produtos em Fazer Novo, antes da seleção de colaboradores. A tela exata no Pod segue a confirmar.', 'Produto', true],
      ['montagem', 'Seleciona ou cadastra colaboradores e define os saldos.'],
      ['pagamento', 'O fluxo observado define meio e data antes da revisão.', 'Pagamento e datas'],
      ['resumo', 'O RH confere o pedido antes da conclusão.'],
      ['registro', 'A confirmação indica que o pedido foi criado. No recorte, um envio pode gerar dois pedidos por CNPJ.'],
      ['cobranca', 'Os boletos aparecem na conclusão da criação.'],
      ['acompanhar', 'Há consulta de status no Sistema de Pedidos. O momento em que o acompanhamento fica disponível no Pod segue a confirmar.', 'Acompanhar', true],
    ]],
    ['VR', 'Fluxo padrão', [
      ['entrada', 'A entrada é Novo pedido online no SuperPortal.'],
      ['produto', 'Na tela de pedidos, escolhe Cartão VR e os saldos de Voucher ou Crédito.'],
      ['montagem', 'Seleciona trabalhadores e informa os valores. A análise cadastral começa na seleção.'],
      ['pagamento', 'O método e a data de crédito são informados antes de fazer o pedido.', 'Pagamento e datas'],
      ['registro', 'O pedido aparece como realizado. A análise cadastral ainda pode estar em curso.'],
      ['acompanhar', 'Em Meus Pedidos, o RH acompanha a conformidade por trabalhador e corrige cadastros com pendência.'],
      ['cobranca', 'No cenário pré-pago, a liberação do boleto depende da aprovação cadastral dos trabalhadores.'],
    ]],
    ['Pluxee', 'Fluxo padrão', [
      ['entrada', 'Modalidade Pedido em Tela no portal Pluxee Brasil para Clientes.'],
      ['montagem', 'Seleciona ou cadastra os colaboradores antes de avançar à tela de benefícios.', 'Pessoas'],
      ['produto', 'Na tela de benefícios, usa os produtos disponíveis e informa os valores por colaborador na mesma etapa.', 'Benefícios + valores'],
      ['resumo', 'Revisa totais, taxas e data de crédito. O aceite aparece quando a condição exige.'],
      ['registro', 'O portal mostra o pedido realizado após a confirmação.'],
      ['cobranca', 'No pré-pago, o boleto pode aparecer na conclusão. Outros contratos têm condições próprias.'],
      ['acompanhar', 'Em Meus Pedidos, consulta o status dos créditos e da entrega, além dos detalhes e boletos.'],
    ]],
    ['Caju', 'Fluxo padrão', [
      ['produto', 'No menu de novo pedido, o RH escolhe Multibenefícios antes de selecionar a forma de atribuir o saldo.'],
      ['entrada', 'Dentro de Multibenefícios, a opção observada é por colaborador. A FAQ também lista time e planilha.'],
      ['montagem', 'Seleciona colaboradores já cadastrados e preenche valores por categoria.'],
      ['pagamento', 'A definição de meio e data aparece no pedido digitado. Um resumo separado segue a confirmar.', 'Pagamento e datas'],
      ['registro', 'A captura mostra o pedido recebido com pendência.'],
      ['acompanhar', 'No detalhe do pedido, consulta o status por colaborador. A relação entre o início da consulta e a emissão da cobrança segue a confirmar.', 'Acompanhar', true],
    ]],
    ['Flash', 'Fluxo padrão', [
      ['entrada', 'O RH escolhe pedido por seleção.'],
      ['montagem', 'A FAQ vai da seleção das pessoas à definição dos valores. Uma tela separada para escolher produto não aparece nesse recorte.'],
      ['pagamento', 'O fluxo coloca meio de pagamento e data de disponibilização antes de finalizar.', 'Pagamento e datas'],
      ['resumo', 'A captura mostra uma revisão antes da criação.'],
      ['registro', 'O pedido aparece criado e aguardando pagamento.'],
      ['cobranca', 'A confirmação apresenta instruções. A FAQ registra o envio de boleto por e-mail ao administrador.'],
      ['acompanhar', 'Na lista de pedidos, consulta o status do pagamento. O cenário observado mostra Aguardando pagamento na lista.'],
    ]],
    ['iFood Benefícios', 'Fluxo padrão', [
      ['entrada', 'O RH entra em Criar recarga e escolhe a opção em tela.'],
      ['produto', 'Em uma tela própria, seleciona os benefícios que vão receber a recarga.'],
      ['montagem', 'Seleciona participantes e informa os valores de cada saldo.'],
      ['pagamento', 'Escolhe Pix ou boleto e define distribuição por aprovação do pagamento ou na data escolhida.', 'Pagamento e datas'],
      ['resumo', 'A etapa de resumo e confirmação vem depois de Pagamento e datas.'],
      ['cobranca', 'No caso documentado, o boleto é emitido com o ID da recarga. A compensação é um marco posterior.'],
      ['acompanhar', 'A lista de Recargas mostra o status e a data da distribuição e dá acesso ao boleto.'],
    ]],
    ['Swile', 'Avulso', [
      ['entrada', 'No menu Novo pedido, o RH escolhe Avulso.'],
      ['produto', 'Na etapa Carteiras, o RH escolhe um benefício antes de avançar.'],
      ['montagem', 'Marca colaboradores e digita o valor de cada pessoa.'],
      ...swileStepsAfterPreparation,
    ]],
    ['Swile', 'Por grupo', [
      ['entrada', 'No menu Novo pedido, o RH escolhe Por grupo.'],
      ['grupo', 'Seleciona o responsável e um grupo já configurado com pessoas, benefícios e valores.'],
      ['montagem', 'Confere quem vai receber a carga. Os valores são os definidos no grupo.', 'Pessoas'],
      ...swileStepsAfterPreparation,
    ]],
  ],
  planilha: [
    ['Ticket Edenred', 'Fluxo padrão', [
      ['entrada', 'Na tela de formato, o RH escolhe a modalidade por planilha.'],
      ...ticketFileSteps,
    ]],
    ['Ticket Edenred', 'Importação direta', ticketFileSteps],
    ['Alelo', 'Fluxo padrão', [
      ['entrada', 'O RH inicia a importação no Sistema de Pedidos.'],
      ['arquivo', 'Envia o TXT no layout de pedidos da folha de pagamento. O sistema também documenta uma opção de planilha em CSV.'],
      ['validacao', 'Se houver erro no TXT, o retorno indica a linha e a posição. O RH corrige o arquivo e volta à importação para reenviar. A validação do CSV e a sequência após um TXT aceito seguem a confirmar.', 'Correção e reenvio se houver erro'],
    ]],
    ['VR', 'Fluxo padrão', [
      ['entrada', 'Novo pedido por arquivo no SuperPortal.'],
      ['pagamento', 'O guia de preparação pede a forma de pagamento antes do envio da planilha.'],
      ['arquivo', 'Usa o gerador e envia a planilha preenchida.'],
      ['validacao', 'Após o envio, o sistema valida o arquivo. Os erros podem ser consultados em Meus Pedidos.'],
    ]],
    ['Pluxee', 'Fluxo padrão', [
      ['entrada', 'O manual cobre a rota por planilha. EDI é uma modalidade separada.'],
      ['arquivo', 'Seleciona o modelo de acordo com o produto e envia o arquivo.'],
      ['validacao', 'O portal recebe o arquivo para processamento e gera um protocolo para consulta.'],
      ['pendente', 'A continuação entre o protocolo e a cobrança fica fora do recorte de upload documentado.'],
    ]],
    ['Caju', 'Fluxo padrão', [
      ['entrada', 'Novo pedido por planilha.'],
      ['arquivo', 'Usa modelo com instruções de preenchimento e envia o arquivo.'],
      ['validacao', 'O guia arquivado descreve conferência e confirmação das colunas mapeadas. A edição de CPF e valor e o tratamento das linhas válidas em arquivo com erros seguem a confirmar.'],
      ['pendente', 'O cenário por planilha, depois da conferência inicial, segue em aberto no levantamento.'],
    ]],
    ['Flash', 'Planilha própria', [
      ['entrada', 'Escolhe Pedido com planilha e decide entre solicitar benefícios ou cadastrar e solicitar.'],
      ['arquivo', 'Envia um arquivo no formato da empresa.'],
      ['validacao', 'A IA identifica as colunas e o RH confere ou corrige o mapeamento. A edição de CPF e valor e o tratamento das linhas válidas em arquivo com erros seguem a confirmar.'],
      ['pagamento', 'A FAQ descreve a escolha de Pix e da data de disponibilização após editar valores.', 'Pagamento e datas'],
      ['registro', 'No trecho documentado pela FAQ, a ação seguinte é finalizar o pedido.'],
      ['acompanhar', 'Na lista de Pedidos de Benefícios, o RH consulta o status do pagamento.'],
    ]],
    ['Flash', 'Modelo Flash', [
      ['entrada', 'Escolhe Pedido com planilha e decide entre solicitar benefícios ou cadastrar e solicitar.'],
      ['arquivo', 'Baixa e envia o modelo Flash. A FAQ informa que o arquivo padrão segue sem a conferência de colunas.'],
      ['pagamento', 'A FAQ documenta forma de pagamento e data de disponibilização também neste modelo.', 'Pagamento e datas'],
      ['registro', 'O fluxo de Pix orienta finalizar o pedido.'],
      ['acompanhar', 'Na lista de Pedidos de Benefícios, o RH consulta o status do pagamento.'],
    ]],
    ['iFood Benefícios', 'Fluxo padrão', [
      ['entrada', 'Em Criar recarga, seleciona via planilha.'],
      ['arquivo', 'Envia a planilha de recarga.'],
      ['validacao', 'Relaciona as colunas da planilha aos campos da recarga. O retorno para dados inválidos e a possibilidade de reenvio seguem a confirmar.', 'Mapeamento de colunas'],
      ['produto', 'Escolhe o saldo que vai receber a recarga.'],
      ['montagem', 'Confirma ou inclui participantes e confere os valores para o saldo escolhido.'],
      ['datas', 'Define quando a recarga deve ser distribuída.'],
      ['resumo', 'Revisa a recarga. A escolha do meio de pagamento e a emissão da cobrança nessa modalidade seguem a confirmar.'],
    ]],
    ['Swile', 'Fluxo padrão', [
      ['entrada', 'Na Dash RH, escolhe Novo pedido e Pedido por planilha.'],
      ['arquivo', 'Baixa a planilha customizada e envia CPF, benefício e valor em CSV, XLS ou XLSX.'],
      ['validacao', 'A Dash RH relaciona as colunas e permite ajustar a correspondência.'],
      ...swileStepsAfterPreparation,
    ]],
  ],
};
