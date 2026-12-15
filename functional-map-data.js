const functionalMapData = [
  {
    "label": "Gestão de benefícios",
    "scopeNote": "Na Ticket Edenred, a matriz registra as jornadas observadas no Portal Ticket, que segue para o arranjo fechado. A gestão do novo arranjo aberto Mastercard via Swap será feita na plataforma da Swap. As rotinas do RH nessa plataforma ainda serão avaliadas.",
    "sourceLabel": "Matriz funcional revisada, abas Portal RH e Usuário · Reanálise da Operação do Portal RH · Revisão de fontes oficiais, dez. 2026 · Capturas do Figma, dez. 2026",
    "themes": {
      "Configuração de produtos, pacotes e regras": [
        {
          "label": "Montar um pacote de benefícios por público",
          "criterion": "Verifica se o RH pode reunir diferentes benefícios em um pacote destinado a um público específico.",
          "status": "------+-",
          "note": "O critério considera reunir benefícios em um pacote configurado para um público específico."
        },
        {
          "label": "Atribuir um benefício por pessoa",
          "status": "++++++++"
        },
        {
          "label": "Atribuir um benefício por grupo",
          "criterion": "Verifica se o RH pode atribuir o mesmo benefício a um conjunto de colaboradores em uma única operação. Criar grupos reutilizáveis e editar seus integrantes ficam fora deste critério.",
          "status": "-+?+?+++"
        },
        {
          "label": "Aplicar regra de elegibilidade automaticamente",
          "criterion": "Verifica se o sistema usa uma regra definida pelo RH para determinar automaticamente quem tem direito ao benefício.",
          "status": "------+-",
          "note": "O critério considera aplicar a elegibilidade conforme uma regra configurada pelo RH."
        },
        {
          "label": "Configurar valor diário",
          "criterion": "Verifica se o RH pode definir um valor por dia, como R$ 30 de refeição, para compor o crédito do período.",
          "status": "+????++?",
          "note": "Valor usado para calcular a carga por dia."
        },
        {
          "label": "Configurar valor mensal",
          "criterion": "Verifica se o RH pode definir o valor do benefício para o mês. A geração automática do pedido é avaliada em Pedidos e créditos.",
          "status": "++++++++",
          "note": "Valor mensal configurado. A automação do pedido é avaliada em Pedidos e créditos."
        },
        {
          "label": "Configurar valor por pedido",
          "criterion": "Verifica se o RH pode informar o valor do benefício ao montar o pedido.",
          "status": "++++++++",
          "evidence": {
            "3": "O RH informa o valor por colaborador e benefício no Pedido em Tela. Fonte: Manual Pluxee para Clientes."
          }
        },
        {
          "label": "Configurar saldo único para Alimentação e Refeição",
          "criterion": "Verifica se o RH pode disponibilizar um único saldo para compras de alimentos e refeições, sem transferência entre carteiras.",
          "status": "++??++?+",
          "note": "Na Ticket Edenred, o saldo único de Alimentação e Refeição corresponde à modalidade Flex."
        },
        {
          "label": "Configurar saldo compartilhado entre categorias",
          "criterion": "Verifica se o RH pode configurar categorias que usam a mesma verba, sem que o beneficiário precise transferir saldo antes de uma compra.",
          "status": "~??~?+++",
          "evidence": {
            "3": "O Multibenefícios Elo tem uma carteira de Saldo Livre para uso nas categorias habilitadas pela empresa. Fonte: Pluxee Multibenefícios."
          }
        },
        {
          "label": "Disponibilizar saldo de uso amplo",
          "criterion": "Verifica se o RH pode disponibilizar uma verba de uso amplo, distinta do crédito destinado a uma categoria específica de benefício. A aceitação segue as condições do produto.",
          "status": "++++++++",
          "evidence": {
            "3": "O Multibenefícios Elo oferece Saldo Livre para as categorias habilitadas pela empresa. Fonte: Pluxee Multibenefícios."
          }
        },
        {
          "label": "Definir valores ou regras por carteira",
          "criterion": "Verifica se o RH pode definir valores ou regras para uma carteira específica, como o valor inicial, um mínimo ou a permissão de transferir saldo. Os ajustes disponíveis variam por produto.",
          "status": "++++++++"
        },
        {
          "label": "Definir quais categorias podem ter saldo redistribuído",
          "criterion": "Verifica se o RH pode definir quais categorias admitem redistribuição de saldo entre carteiras.",
          "status": "~?~+++~+"
        },
        {
          "label": "Configurar percentuais por categoria",
          "criterion": "Verifica se o RH pode dividir o valor do benefício em percentuais por categoria, como 60% em uma carteira e 40% em outra.",
          "status": "+???????"
        },
        {
          "label": "Definir limites de redistribuição",
          "criterion": "Verifica se o RH pode definir quanto saldo pode ser transferido entre carteiras elegíveis.",
          "status": "+????+~?"
        },
        {
          "label": "Definir valores mínimos preservados por categoria",
          "criterion": "Verifica se o RH pode definir quanto saldo deve ficar em uma categoria quando o beneficiário redistribui valores.",
          "status": "+????++?"
        },
        {
          "label": "Habilitar redistribuição pelo beneficiário, conforme produto",
          "criterion": "Verifica se o RH pode permitir que o beneficiário movimente saldo já disponível entre carteiras elegíveis. A disponibilidade depende do produto e das categorias habilitadas.",
          "status": "+-++++~+",
          "note": "A disponibilidade depende do produto e das categorias habilitadas."
        },
        {
          "label": "Habilitar ajuste de crédito futuro pelo colaborador",
          "criterion": "Verifica se o colaborador pode alterar como um crédito futuro será dividido entre categorias, dentro dos limites definidos pelo RH.",
          "status": "+?????~?",
          "note": "O RH define a divisão inicial e a faixa de ajuste. No Ticket Multibenefícios, a vigência em pedidos já agendados segue em validação."
        }
      ],
      "Pedidos e créditos": [
        {
          "label": "Criar pedido manual no portal",
          "status": "++++++++",
          "evidence": {
            "3": "O Pedido em Tela permite montar o pedido diretamente no portal. Fonte: Manual Pluxee para Clientes."
          }
        },
        {
          "label": "Enviar pedido por arquivo",
          "status": "++++++++",
          "evidence": {
            "3": "Há upload por planilha e por arquivo EDI, com condições diferentes por contrato. Fonte: Manual Pluxee para Clientes."
          }
        },
        {
          "label": "Agendar a data do crédito",
          "criterion": "Verifica se o RH pode definir uma data futura para disponibilizar os créditos de um pedido.",
          "status": "++++++++"
        },
        {
          "label": "Gerar pedidos automaticamente a cada ciclo",
          "criterion": "Verifica se o sistema gera um novo pedido a cada ciclo programado pelo RH, sem que seja preciso recriá-lo manualmente.",
          "status": "-!!??!??",
          "note": "A reanálise deixou VR, Alelo e Caju a validar pela régua de geração automática."
        },
        {
          "label": "Copiar um pedido anterior",
          "criterion": "Verifica se o RH pode iniciar um novo pedido reaproveitando dados de um pedido anterior, como colaboradores, benefícios ou valores.",
          "status": "+++?++??",
          "note": "O guia de pedidos do RH da Alelo confirma a cópia."
        },
        {
          "label": "Configurar etapas de aprovação do pedido",
          "criterion": "Verifica se o RH pode definir a sequência de aprovação do pedido e os critérios de cada etapa.",
          "status": "!!!!!!!!",
          "note": "Verificar se o RH pode definir a sequência da aprovação e os critérios para cada etapa."
        },
        {
          "label": "Incluir ou remover colaboradores do pedido",
          "criterion": "Verifica se o RH pode incluir ou remover colaboradores de um pedido já criado. A etapa em que a edição é permitida depende do produto.",
          "status": "+?~???~~"
        },
        {
          "label": "Editar valores do pedido",
          "criterion": "Verifica se o RH pode corrigir valores de um pedido já criado sem refazê-lo. A alteração pode ser por colaborador ou no total, conforme o produto.",
          "status": "??~??~?~"
        },
        {
          "label": "Alterar a data prevista do crédito",
          "criterion": "Verifica se o RH pode mudar a data prevista para disponibilizar o crédito depois que o pedido foi criado.",
          "status": "??????++"
        },
        {
          "label": "Cancelar o pedido inteiro",
          "criterion": "Verifica se o RH pode cancelar o pedido inteiro antes da disponibilização dos créditos. O prazo e as condições de cancelamento variam por produto.",
          "status": "++~+++++",
          "note": "Limites de cancelamento após pagamento ou crédito variam por produto."
        },
        {
          "label": "Reverter créditos já disponibilizados",
          "criterion": "Verifica se a empresa pode solicitar ou executar a retirada de créditos que já foram disponibilizados ao beneficiário, conforme as condições do produto.",
          "status": "!+~++++?",
          "note": "A matriz registra a capacidade. A retirada efetiva de saldo já creditado e seus limites precisam ser confirmados por produto."
        }
      ],
      "Oferta, contratação e implantação": [
        {
          "label": "Oferece alimentação",
          "status": "++++++++"
        },
        {
          "label": "Oferece refeição",
          "status": "++++++++"
        },
        {
          "label": "Oferece mobilidade",
          "status": "++++++++"
        },
        {
          "label": "Oferece saúde e bem-estar",
          "status": "++++++++"
        },
        {
          "label": "Oferece auxílio para trabalho remoto",
          "status": "++++++++"
        },
        {
          "label": "Oferece premiação",
          "criterion": "Verifica se a empresa pode disponibilizar um benefício de premiação para reconhecer colaboradores. As ofertas específicas de Natal são avaliadas em linhas próprias.",
          "status": "++++++++"
        },
        {
          "label": "Oferece benefício de educação",
          "criterion": "Verifica se há oferta de saldo destinado a despesas de educação, como cursos ou mensalidades elegíveis, conforme as regras do produto.",
          "status": "+?++++++"
        },
        {
          "label": "Oferece benefício de cultura",
          "criterion": "Verifica se há oferta de saldo para produtos ou atividades culturais. O vínculo com o programa Vale-Cultura é avaliado em outra linha.",
          "status": "++++++++"
        },
        {
          "label": "Oferece Vale-Cultura",
          "criterion": "Verifica se a oferta está explicitamente vinculada ao programa Vale-Cultura.",
          "status": "++++?+??"
        },
        {
          "label": "Oferece alimentação de Natal",
          "criterion": "Verifica se há uma oferta sazonal de Natal destinada à compra de alimentos ou refeições.",
          "status": "++++~??+",
          "evidence": {
            "4": "O saldo Comer no iFood é divulgado para Natal e pode ser usado em alimentação e refeição dentro do app iFood. Fonte: iFood Benefícios · Comer no iFood."
          }
        },
        {
          "label": "Oferece presente ou premiação de Natal",
          "criterion": "Verifica se há oferta de presente ou premiação para o período de Natal, com finalidade e condições de uso documentadas.",
          "status": "+~++++++",
          "evidence": {
            "1": "A VR indica o saldo Premiação do cartão Multi para reconhecimento de fim de ano. Fonte: Blog VR · Benefícios de fim de ano e página Premiação.",
            "6": "A Flash indica a Premiação Virtual como opção para vale-Natal. Fonte: Flash · Ecossistema para RH e Ajuda Flash · Premiação."
          }
        },
        {
          "label": "Como o benefício de Natal é entregue (informação)",
          "criterion": "Descreve como o benefício chega ao colaborador, por exemplo, como carga no cartão existente, carteira específica, cartão separado ou solução digital.",
          "status": [
            "Natal: cartão específico ou carga adicional; presentes em solução separada.",
            "Boas Festas: cartão alimentar sazonal separado.",
            "Natal alimentar em cartão próprio; premiação no Pod Livre/Personalizável.",
            "Natal: crédito extra VA/VR; premiação Gift no cartão existente ou próprio.",
            "Natal por crédito no Saldo Livre do cartão iFood Benefícios; contratação pelo RH.",
            "Premiações de Natal: saldo separado, no mesmo cartão e app. Não confirmado Natal alimentar.",
            "Premiação Virtual para vale-Natal, com saldo na carteira digital da Flash.",
            "Cesta Natal, Multibenefícios Natal e Presente Natal: carteiras separadas no cartão físico, durante a campanha."
          ]
        },
        {
          "label": "Concluir a contratação por canal digital",
          "criterion": "Verifica se a empresa consegue usar um canal digital até a confirmação da contratação.",
          "status": "++++++++",
          "evidence": {
            "6": "A Flash informa contratação online em autosserviço para pequenas empresas. Fonte: Flash · Multibenefícios para pequenas empresas."
          }
        },
        {
          "label": "Importar dados na implantação",
          "criterion": "Verifica se a empresa pode importar dados que já possui, como cadastros de colaboradores, no início da operação de benefícios.",
          "status": "++~~++++",
          "evidence": {
            "3": "O RH pode importar cadastros na primeira operação pelo Pedido por Planilha. Existe uma jornada de importação pelo pedido. Fonte: Manual Pluxee para Clientes."
          }
        },
        {
          "label": "Oferecer apoio humano na implantação",
          "criterion": "Verifica se uma pessoa ou equipe orienta a empresa no início da operação, por exemplo no cadastro inicial ou na preparação dos primeiros pedidos.",
          "status": "++????++"
        },
        {
          "label": "Taxa de adesão informada",
          "criterion": "Verifica se o fornecedor informa à empresa o custo para aderir ao serviço ou declara que a adesão é gratuita no recorte analisado.",
          "status": "+?+?++++"
        },
        {
          "label": "Mensalidade informada",
          "criterion": "Verifica se o fornecedor informa a mensalidade ou declara que o plano analisado é isento dessa cobrança.",
          "status": "+?~?++++",
          "evidence": {
            "2": "O anexo prevê cobrança por crédito e/ou mensalidade, conforme o acordo comercial e o portal. Fonte: Anexo de Alelo Alimentação e Refeição · cláusula 7.1."
          }
        },
        {
          "label": "Pedido mínimo informado",
          "criterion": "Verifica se o fornecedor informa o valor ou a quantidade mínima para fazer um pedido, ou declara que esse mínimo inexiste.",
          "status": "+?+?????"
        },
        {
          "label": "Taxa de primeira emissão do cartão informada",
          "criterion": "Verifica se o fornecedor informa à empresa o custo da primeira emissão do cartão ou declara que ela é gratuita.",
          "status": "++~+++++",
          "evidence": {
            "2": "O anexo descreve a tarifa de emissão. O valor depende do acordo comercial e consta no portal. Fonte: Anexo de Alelo Alimentação e Refeição · cláusula 7.1."
          }
        },
        {
          "label": "Taxa de reposição do cartão informada",
          "criterion": "Verifica se o fornecedor informa o custo para a empresa de emitir um cartão de substituição ou declara que a reposição é gratuita nas condições analisadas.",
          "status": "+?~?+??+",
          "evidence": {
            "2": "O anexo descreve a tarifa de reemissão por perda, roubo ou cancelamento. O valor depende do acordo comercial. Fonte: Anexo de Alelo Alimentação e Refeição · cláusula 7.1."
          }
        }
      ],
      "Cadastro e estrutura da empresa": [
        {
          "label": "Gerir múltiplos CNPJs",
          "criterion": "Verifica se o RH pode administrar benefícios de mais de um CNPJ no mesmo ambiente. O alcance pode variar entre consultas, relatórios e operações.",
          "status": "~?~+++++"
        },
        {
          "label": "Agrupar colaboradores por filial",
          "criterion": "Verifica se o RH pode organizar os cadastros de colaboradores pela filial à qual eles pertencem.",
          "status": "~+~+++++"
        },
        {
          "label": "Agrupar colaboradores por departamento",
          "criterion": "Verifica se o RH pode organizar os cadastros pela área em que cada colaborador trabalha, como Financeiro ou Operações.",
          "status": "++?+?+++",
          "evidence": {
            "3": "O cadastro tem campo Departamento e a consulta de colaboradores permite filtrar por ele. Fonte: Manual Pluxee para Clientes."
          }
        },
        {
          "label": "Agrupar colaboradores por centro de custo",
          "criterion": "Verifica se o RH pode associar os colaboradores a centros de custo para identificar a que centro a despesa de benefícios está vinculada.",
          "status": "~+~+?++?"
        },
        {
          "label": "Cadastrar colaborador individualmente",
          "status": "++++++++",
          "evidence": {
            "3": "Há cadastro individual pelo menu Colaboradores e durante o Pedido em Tela. Fonte: Manual Pluxee para Clientes."
          }
        },
        {
          "label": "Cadastrar colaboradores por arquivo",
          "criterion": "Verifica se o RH pode enviar um arquivo para incluir novos colaboradores na gestão de benefícios. O arquivo pode ser enviado na rotina de cadastro ou durante um pedido, conforme o portal.",
          "status": "++~+++++",
          "evidence": {
            "3": "O Pedido por Planilha permite incluir colaboradores em massa. Fonte: Manual Pluxee para Clientes."
          }
        },
        {
          "label": "Cadastrar colaboradores por integração",
          "criterion": "Verifica se os dados de novos colaboradores podem chegar a partir de outro sistema conectado, como folha de pagamento ou sistema de RH, sem envio manual de planilha.",
          "status": "~+++++++"
        },
        {
          "label": "Atualizar cadastros de colaboradores em lote",
          "criterion": "Verifica se o RH pode alterar dados de vários colaboradores já cadastrados em uma única operação, por exemplo, por seleção ou envio de arquivo.",
          "status": "~+~~+++?",
          "note": "Atualizar dados existentes. A criação de cadastros por arquivo aparece em outra linha.",
          "evidence": {
            "3": "O Pedido por Planilha pode atualizar colaboradores já cadastrados. A atualização está vinculada ao processamento do pedido. Fonte: Manual Pluxee para Clientes.",
            "4": "O cadastro em grupo aceita CSV com atualizações de pessoas já cadastradas. Fonte: Manual do Gestor iFood Benefícios."
          }
        },
        {
          "label": "Desligar ou inativar colaboradores",
          "criterion": "Verifica se o RH pode desligar ou inativar o cadastro para que o colaborador deixe de participar de operações futuras de benefícios.",
          "status": "++++++++",
          "evidence": {
            "3": "O portal permite excluir cadastros e reativá-los depois. Fonte: Manual Pluxee para Clientes."
          }
        }
      ],
      "Acessos e permissões": [
        {
          "label": "Adicionar operador administrativo",
          "status": "++++++++"
        },
        {
          "label": "Editar operador administrativo",
          "criterion": "Verifica se um administrador pode alterar dados ou configurações de uma pessoa que já tem acesso ao portal de gestão de benefícios.",
          "status": "++++++++",
          "evidence": {
            "4": "Gestão de Acessos permite editar o acesso de quem administra a plataforma. Fonte: Manual do Gestor iFood Benefícios."
          }
        },
        {
          "label": "Remover acesso administrativo",
          "criterion": "Verifica se um administrador pode retirar o acesso de outro operador ao portal de gestão de benefícios. Quando documentado, o resultado distingue o bloqueio do acesso da exclusão do cadastro.",
          "status": "+?+~++++",
          "evidence": {
            "3": "O cadastro de usuários tem a opção de bloquear o acesso. A exclusão definitiva do cadastro não foi demonstrada. Fonte: Figma, Pluxee · Configurações, Usuários.",
            "4": "Gestão de Acessos permite remover o acesso de quem administra a plataforma. Fonte: Manual do Gestor iFood Benefícios."
          }
        },
        {
          "label": "Usar perfis predefinidos de acesso",
          "criterion": "Verifica se o administrador pode atribuir a um operador um perfil que já reúne permissões para determinadas tarefas.",
          "status": "++++++++"
        },
        {
          "label": "Personalizar permissões de acesso",
          "criterion": "Verifica se o administrador pode escolher quais ações um operador pode realizar, como consultar informações, criar pedidos ou gerenciar usuários.",
          "status": "++~??+++"
        },
        {
          "label": "Restringir acesso do operador por CNPJ",
          "criterion": "Verifica se o administrador pode limitar os CNPJs que um operador consegue consultar ou em que pode realizar operações.",
          "status": "+~??+++?",
          "evidence": {
            "1": "O convite mostra o perfil de Benefícios e Mobilidade associado ao CNPJ exibido. O alcance em uma conta com múltiplos CNPJs não foi demonstrado. Fonte: Figma, VR · Cadastro de usuários do portal."
          }
        },
        {
          "label": "Restringir acesso do operador por unidade",
          "criterion": "Verifica se o administrador pode limitar as consultas ou operações de um usuário a determinadas filiais ou unidades da empresa, independentemente do filtro que o operador selecionar.",
          "status": "++???+??"
        },
        {
          "label": "Autorizar um operador a aprovar pedidos",
          "criterion": "Verifica se a permissão para aprovar pedidos pode ser concedida de forma independente a um operador.",
          "status": "!!!!!!!!",
          "note": "Verificar se a permissão pode ser concedida de forma independente."
        }
      ],
      "Pagamentos e documentos": [
        {
          "label": "Pagar pedido por boleto",
          "status": "++++++++"
        },
        {
          "label": "Pagar pedido por Pix",
          "status": "++++++++",
          "evidence": {
            "3": "A confirmação do pedido digitado oferece QR Code e código Pix para Alimentação e Refeição e para Multibenefícios Elo. Fonte: Figma, Pluxee · Pedido digitado."
          }
        },
        {
          "label": "Pagar pedido por débito em conta",
          "criterion": "Verifica se a empresa pode pagar o pedido por meio de um débito autorizado em sua conta bancária.",
          "status": "-+?????-"
        },
        {
          "label": "Pagar com saldo da empresa",
          "criterion": "Verifica se a empresa pode usar um saldo já disponível na plataforma para quitar o pedido ou abater parte do valor. A origem do saldo e as condições de uso variam por produto.",
          "status": "++++++++"
        },
        {
          "label": "Depositar saldo antecipadamente na carteira da empresa",
          "criterion": "Verifica se a empresa pode depositar recursos na carteira da empresa, também chamada de bolsão, para usar depois em benefícios. O critério exige a possibilidade de fazer um depósito por iniciativa da empresa.",
          "status": "-?+??++?"
        },
        {
          "label": "Consultar nota fiscal",
          "criterion": "Verifica se o RH pode localizar e consultar a nota fiscal na plataforma. A possibilidade de baixar o documento é avaliada em outra linha.",
          "status": "++++++++",
          "evidence": {
            "3": "O portal tem uma consulta de notas fiscais por data de pagamento ou número da nota. A captura mostra o formulário de consulta. Fonte: Figma, Pluxee · Financeiro, Consulta de NF."
          }
        },
        {
          "label": "Baixar nota fiscal",
          "status": "+++?++++"
        },
        {
          "label": "Consultar documento de cobrança",
          "criterion": "Verifica se o RH pode localizar e consultar o documento usado para cobrar o pedido, como um boleto ou uma fatura.",
          "status": "++++++++"
        },
        {
          "label": "Baixar comprovante de pagamento",
          "criterion": "Verifica se o RH pode baixar o documento que comprova o pagamento do pedido pela empresa.",
          "status": "++???++?"
        }
      ],
      "Cartões, saldos e uso": [
        {
          "label": "Solicitar primeira via pelo RH",
          "status": "++++++++",
          "evidence": {
            "3": "O RH pode selecionar colaboradores e solicitar cartões em um novo pedido. Fonte: Manual Pluxee para Clientes."
          }
        },
        {
          "label": "Solicitar segunda via",
          "criterion": "Verifica se é possível solicitar um cartão de reposição pelo canal documentado para o produto, como o portal do RH ou o aplicativo do beneficiário.",
          "status": "++++++++"
        },
        {
          "label": "Acompanhar a entrega do cartão",
          "criterion": "Verifica se é possível consultar o andamento da entrega do cartão, com as etapas que o fornecedor disponibiliza, como produção, envio e entrega.",
          "status": "++++++++"
        },
        {
          "label": "Bloquear cartão pelo RH",
          "criterion": "Verifica se o RH pode impedir novas transações com um cartão do colaborador por um canal da empresa.",
          "status": "++++?+??",
          "evidence": {
            "3": "O portal oferece bloqueio de cartões por perda ou roubo. Fonte: Manual Pluxee para Clientes."
          }
        },
        {
          "label": "Cancelar cartão pelo RH",
          "criterion": "Verifica se o RH pode cancelar definitivamente um cartão do colaborador por um canal da empresa.",
          "status": "+?+~++??",
          "evidence": {
            "3": "O portal documenta o cancelamento de cartão por desligamento. Fonte: Manual Pluxee para Clientes."
          }
        },
        {
          "label": "Reunir benefícios no mesmo cartão físico",
          "criterion": "Verifica se mais de uma modalidade de benefício pode ser usada no mesmo cartão físico. As modalidades podem manter carteiras e saldos separados.",
          "status": "++++++++"
        },
        {
          "label": "Produto e cartão por modalidade (informação)",
          "criterion": "Descreve como cada fornecedor organiza produtos, contratos e cartões ou outros meios de uso por modalidade de benefício.",
          "status": [
            "Multibenefícios: cartão; VT: operadora; Presente Digital: pontos.",
            "Multi: contratos por saldo; Cultura/Boas Festas: próprios; VT: operadora; provisório: CNPJ.",
            "Pod Elo; Tudo rede Alelo; Cultura, Natal e Despesas em produtos próprios.",
            "Multi: rede própria ou Elo; Cultura, VT e Frota em soluções próprias.",
            "Cartão Elo único; VA/VR PAT separados; Alimentação+Refeição não PAT e Saldo Livre são modalidades próprias.",
            "Visa único: benefícios e despesas em carteiras separadas; Voucher alimentar; Conta opcional.",
            "Físico único; virtuais distintos",
            "Cartão Mastercard; Voucher alimentar e Crédito demais com números próprios. Físico e virtual alternam: só um ativo por vez."
          ]
        },
        {
          "label": "Solicitar cartões para estoque",
          "criterion": "Verifica se o RH pode solicitar cartões antes de identificar os beneficiários que vão recebê-los, para mantê-los em estoque.",
          "status": "+~+~++++",
          "evidence": {
            "1": "A VR permite cadastrar cartões provisórios por produto e incluí-los no pedido online. A evidência se refere à modalidade de cartões provisórios. Fonte: Figma, VR · Cartões Provisórios e Novo Pedido Online.",
            "3": "O fluxo Flex aceita pedidos por quantidade, produto e local de entrega, sem solicitar CPF nesse formulário. Evidência para Alimentação Flex, Refeição Flex e Gift Flex. Fonte: Figma, Pluxee · Solicitar cartão Flex."
          }
        },
        {
          "label": "Vincular cartão de estoque ao CPF",
          "criterion": "Verifica se um cartão de estoque ainda não ativado pode ser associado ao CPF do colaborador que vai utilizá-lo.",
          "status": "+?+?+?++"
        },
        {
          "label": "Usar cartão antes de identificar o beneficiário",
          "criterion": "Verifica se o cartão permite realizar transações antes de identificar o beneficiário, por exemplo, antes de vincular seu CPF.",
          "status": "~~---?--",
          "evidence": {
            "1": "O cartão provisório é vinculado ao CNPJ da empresa e tem usos corporativos específicos. Fonte: Central de Ajuda do SuperPortal VR · Cartão provisório."
          }
        }
      ],
      "Integrações e automação": [
        {
          "label": "Integração com folha de pagamento",
          "criterion": "Verifica se há uma forma documentada de trocar dados com um sistema de folha de pagamento. A troca pode ocorrer por conexão ou por arquivo em formato compatível, conforme a solução.",
          "status": "?+~+?+++"
        },
        {
          "label": "Integração com sistema de RH",
          "criterion": "Verifica se a plataforma pode trocar dados com um sistema externo de gestão de pessoas. O critério considera a conexão documentada e os dados que ela cobre.",
          "status": "?+++?+?+"
        },
        {
          "label": "Integração com ERP",
          "criterion": "Verifica se a solução pode trocar dados com um sistema de gestão empresarial (ERP), por exemplo, para rotinas financeiras ou administrativas.",
          "status": "?????+++"
        },
        {
          "label": "Oferecer API com documentação técnica",
          "criterion": "Verifica se o fornecedor oferece uma API e documenta como usá-la para conectar outros sistemas. As operações cobertas e as condições de acesso variam por fornecedor.",
          "status": "?++++?++",
          "note": "A documentação da API pode cobrir operações diferentes em cada fornecedor.",
          "evidence": {
            "1": "A VR mantém um portal de APIs. O acesso à documentação completa requer uma conta aprovada. Fonte: Portal do Desenvolvedor VR Benefícios."
          }
        },
        {
          "label": "Detectar erros ao importar arquivos",
          "criterion": "Verifica se a plataforma sinaliza problemas ao importar um arquivo, como campos obrigatórios vazios ou dados em formato inválido.",
          "status": "+++?++++"
        },
        {
          "label": "Orientar a correção de erros no arquivo",
          "criterion": "Verifica se, além de apontar o problema, a plataforma oferece uma orientação que ajude o RH a corrigir o arquivo, como indicar o campo afetado e o ajuste esperado.",
          "status": "+~+?~??~",
          "evidence": {
            "1": "O portal disponibiliza log de erros para corrigir o arquivo antes de reenviá-lo. Fonte: Central de Ajuda do SuperPortal VR · Meus pedidos."
          }
        },
        {
          "label": "Interpretar arquivos com IA",
          "criterion": "Verifica se a inteligência artificial interpreta o conteúdo de um arquivo enviado pelo RH, por exemplo identificando o significado das colunas de uma planilha.",
          "status": "+?????+?"
        },
        {
          "label": "IA para identificar erros em arquivos",
          "criterion": "Verifica se há evidência de que a inteligência artificial participa da identificação de inconsistências nos arquivos enviados pelo RH.",
          "status": "-?????+?"
        },
        {
          "label": "IA para executar tarefas operacionais",
          "criterion": "Verifica se a inteligência artificial realiza uma ação da rotina do RH, como preencher a descrição de um benefício com base em documentos. A necessidade de revisão ou confirmação depende da tarefa.",
          "status": "-?????+?"
        }
      ],
      "Acompanhamento e relatórios": [
        {
          "label": "Acompanhar o status do pedido",
          "criterion": "Verifica se o RH pode consultar o andamento de um pedido até a disponibilização dos créditos. As etapas exibidas variam por produto.",
          "status": "++++++++",
          "evidence": {
            "3": "Meus Pedidos mostra o status do pedido, dos créditos e da entrega. Fonte: Manual Pluxee para Clientes."
          }
        },
        {
          "label": "Buscar relatórios por pessoa ou pedido",
          "criterion": "Verifica se o RH pode localizar ou gerar relatórios a partir de um colaborador ou de um pedido específico.",
          "status": "++++++++"
        },
        {
          "label": "Filtrar relatórios por período",
          "status": "++++++++"
        },
        {
          "label": "Filtrar relatórios por empresa ou CNPJ",
          "criterion": "Verifica se o RH pode selecionar a empresa ou o CNPJ que será considerado no próprio relatório.",
          "status": "++~+++??"
        },
        {
          "label": "Exportar relatórios em XLSX",
          "criterion": "Verifica se é possível baixar um relatório no formato XLSX, com a extensão .xlsx. O formato disponível pode variar conforme o relatório.",
          "status": "+?~??++?"
        },
        {
          "label": "Exportar relatórios em CSV",
          "status": "+???++++",
          "evidence": {
            "4": "O manual mostra a geração e o download de relatório em CSV pelo portal. Fonte: Manual do Gestor iFood Benefícios."
          }
        },
        {
          "label": "Exportar relatórios em PDF",
          "status": "++++?+++",
          "evidence": {
            "3": "O Pedido em Tela permite exportar relatórios por colaborador ou local de entrega em PDF. Fonte: Manual Pluxee para Clientes."
          }
        },
        {
          "label": "Escolher colunas do relatório",
          "criterion": "Verifica se o RH pode escolher os campos que aparecem no relatório, como nome, CPF ou valor do crédito.",
          "status": "+????++?"
        },
        {
          "label": "Salvar configuração do relatório",
          "criterion": "Verifica se o RH pode salvar e reaplicar escolhas como filtros ou colunas em consultas futuras. Os ajustes que podem ser salvos variam conforme a solução.",
          "status": "+????++?"
        },
        {
          "label": "IA para analisar dados de benefícios",
          "criterion": "Verifica se a inteligência artificial interpreta dados de benefícios e apresenta uma análise ou explicação a partir deles.",
          "status": "-?????+?"
        },
        {
          "label": "IA para recomendar ações ao RH",
          "criterion": "Verifica se a inteligência artificial propõe uma ação ao RH com base nos dados ou no contexto da operação de benefícios.",
          "status": "-?????+?"
        }
      ],
      "Ajuda e resolução de problemas": [
        {
          "label": "Atendimento humano ao RH por chat",
          "criterion": "Verifica se o RH pode conversar por mensagens com um atendente para resolver dúvidas ou problemas da operação de benefícios. O canal e a disponibilidade variam por fornecedor.",
          "status": "~+?++~~+",
          "evidence": {
            "1": "A área logada oferece atendimento por chat em dias úteis. Fonte: Central de Ajuda do SuperPortal VR · Meus pedidos.",
            "3": "A Pluxee lista atendimento por chat na área logada para empresas, com horário de atendimento. Fonte: FAQ Pluxee de atendimento a clientes.",
            "5": "A Caju orienta abrir Fale com o suporte no aplicativo ou plataforma e informa atendimento humano via WhatsApp. Fonte: Caju · Fale Conosco.",
            "6": "A Flash divulga atendimento para administradores via WhatsApp e formulário. Fonte: Ajuda Flash · Fale com a gente."
          }
        },
        {
          "label": "Atendimento ao RH por telefone",
          "criterion": "Verifica se há atendimento por telefone para o RH resolver questões da operação de benefícios.",
          "status": "++++?+~?"
        },
        {
          "label": "Acompanhar chamados de suporte do RH",
          "criterion": "Verifica se o RH pode consultar o andamento de uma solicitação de suporte depois de abri-la, por exemplo, pelo protocolo ou pela área de chamados.",
          "status": "????+++?"
        },
        {
          "label": "Atendimento dedicado ao RH",
          "criterion": "Verifica se há um canal, uma pessoa ou uma equipe designada especificamente para atender o RH. A forma e as condições de atendimento variam por fornecedor.",
          "status": "++?+~+++",
          "evidence": {
            "4": "O manual documenta um fluxo de suporte na área do gestor com encaminhamento para consultores. Fonte: Manual do Gestor iFood Benefícios.",
            "7": "O RH tem canal próprio de atendimento pela Dash RH. Fonte: Central de Ajuda Swile · Canais de atendimento."
          }
        },
        {
          "label": "IA no atendimento ao RH",
          "criterion": "Verifica se a inteligência artificial interpreta perguntas do RH e ajuda a responder dúvidas ou resolver solicitações sobre benefícios.",
          "status": "+????++?"
        }
      ]
    },
    "slug": "beneficios"
  },
  {
    "slug": "beneficiario",
    "label": "Visão do beneficiário",
    "sourceLabel": "Matriz funcional revisada, aba Usuário · Reanálise da Visão do Beneficiário · Documentação dos fornecedores, nov–dez de 2026",
    "themes": {
      "App e primeiro uso": [
        {
          "label": "Criar acesso pelo aplicativo",
          "criterion": "Verifica se o beneficiário pode fazer o cadastro do próprio acesso pelo aplicativo. Conforme o produto, o cadastro prévio do beneficiário pelo RH pode ser necessário.",
          "status": "++++++++"
        },
        {
          "label": "Ativar conta pelo app",
          "criterion": "Verifica se o beneficiário pode concluir pelo aplicativo as etapas que liberam o acesso à conta, como confirmar sua identidade ou validar um contato.",
          "status": "++~+++++"
        },
        {
          "label": "Redefinir a senha da conta",
          "criterion": "Verifica se o beneficiário pode definir uma nova senha para entrar na conta. A senha usada para compras com o cartão é avaliada separadamente.",
          "status": "+++?++++"
        },
        {
          "label": "Recuperar conta sem acesso ao contato cadastrado",
          "criterion": "Verifica se há uma forma de recuperar o acesso quando o beneficiário já não consegue usar o e-mail ou telefone cadastrado.",
          "status": "+?~+++++"
        },
        {
          "label": "Usar o cartão digital antes de receber o físico",
          "criterion": "Verifica se o beneficiário pode fazer compras com o cartão digital antes de receber o físico, depois de cumprir os requisitos de ativação e saldo do produto.",
          "status": "+?++++++",
          "note": "Ticket Multibenefícios e iFood documentam uso antes da entrega, após ativação. Na VR, cartão virtual e aproximação no app estão documentados; o uso antes da entrega segue a confirmar."
        },
        {
          "label": "Prazo informado para disponibilizar o cartão digital",
          "criterion": "Registra o prazo divulgado para disponibilizar o cartão digital e, quando informado, o evento que inicia a contagem, como a emissão ou a ativação.",
          "status": [
            "Multibenefícios: até 24h da confirmação de emissão pelo RH; requer ativação.",
            "?",
            "?",
            "?",
            "Virtual emitido ao confirmar senha no app; uso exige acesso validado e saldo. Sem SLA desde a contratação.",
            "Premiações: virtual disponível na hora; requer liberação. Benefícios: prazo não confirmado.",
            "?",
            "?"
          ]
        },
        {
          "label": "Prazo informado de entrega do cartão físico",
          "criterion": "Registra o prazo de entrega divulgado e, quando informado, a partir de qual etapa ele conta. O prazo pode variar por produto, região e tipo de emissão.",
          "status": [
            "Multibenefícios: 5–7 dias úteis; marco inicial não divulgado na FAQ.",
            "?",
            "Pod: até 10 dias úteis da solicitação; pode variar pelo local/eventos de entrega.",
            "2ª via automática: até 5 dias úteis em capitais/RM; 7 nas demais localidades.",
            "?",
            "?",
            "Até 5 dias úteis após aprovação",
            "Entrega física até 12 dias úteis da solicitação; rastreio disponível após 2 úteis. Não é média observada."
          ],
          "note": "As ofertas usam marcos diferentes, como emissão, solicitação ou aprovação."
        },
        {
          "label": "Rastrear a entrega do cartão pelo aplicativo",
          "criterion": "Verifica se o beneficiário pode usar o aplicativo para consultar o andamento da entrega do próprio cartão físico.",
          "status": "+++++++?"
        }
      ],
      "Categorias e carteiras": [
        {
          "label": "Usar várias carteiras no mesmo cartão",
          "criterion": "Verifica se o beneficiário pode usar mais de uma carteira de benefícios no mesmo cartão. Cada carteira pode ter saldo e regras de uso próprios.",
          "status": "++++++++",
          "note": "As carteiras disponíveis dependem do produto e da contratação. Cartões sazonais e benefícios de canal próprio podem seguir outra entrega."
        },
        {
          "label": "Acessar benefício de alimentação",
          "status": "++++++++"
        },
        {
          "label": "Acessar benefício de refeição",
          "status": "++++++++"
        },
        {
          "label": "Acessar benefício de mobilidade individual",
          "criterion": "Verifica se o beneficiário pode usar um benefício para deslocamentos individuais. Vale-transporte e usos específicos são detalhados na matriz de Mobilidade.",
          "status": "++++++++",
          "note": "Abrange categorias de mobilidade registradas no portfólio. Vale-transporte e regras de uso por modalidade estão em Mobilidade."
        },
        {
          "label": "Acessar benefício de saúde e bem-estar",
          "status": "++++++++"
        },
        {
          "label": "Acessar auxílio para trabalho remoto",
          "status": "++++++++"
        },
        {
          "label": "Acessar benefício de cultura",
          "criterion": "Verifica se o beneficiário pode usar saldo para produtos ou atividades culturais. O vínculo com o programa Vale-Cultura é avaliado no comparativo de Gestão de benefícios.",
          "status": "+!++++++",
          "note": "A VR tem referência a VR Cultura em documentação de produto separado. A disponibilidade comercial no recorte segue a validar."
        },
        {
          "label": "Acessar benefício de educação",
          "criterion": "Verifica se o beneficiário pode usar saldo para despesas de educação, como cursos ou mensalidades elegíveis, conforme as regras do produto.",
          "status": "+?++++++",
          "note": "Educação segue sem confirmação na oferta VR Multi consultada."
        },
        {
          "label": "Acessar premiação",
          "criterion": "Verifica se o beneficiário pode receber e usar uma premiação concedida pela empresa. As ofertas específicas de Natal são avaliadas em linhas próprias.",
          "status": "++++++++"
        },
        {
          "label": "Acessar alimentação de Natal",
          "criterion": "Verifica se o beneficiário pode receber e usar um crédito de Natal destinado a compras de alimentos ou refeições.",
          "status": "++++???+"
        },
        {
          "label": "Acessar presente ou premiação de Natal",
          "criterion": "Verifica se o beneficiário pode receber e usar um presente ou uma premiação de Natal, nas condições da oferta sazonal.",
          "status": "+?++++?+"
        },
        {
          "label": "Usar um único saldo para alimentação e refeição",
          "criterion": "Verifica se o beneficiário pode usar o mesmo saldo em compras de alimentos e em refeições, sem transferir valores entre carteiras antes da compra.",
          "status": "++??++~+",
          "note": "Exemplos: Ticket Flex, Auxílio VR+VA, saldo combinado do iFood, Auxílio-alimentação Caju e Refeição e Alimentação da Swile. Na Flash, depende de Saldo Flexível habilitado."
        },
        {
          "label": "Usar saldo compartilhado entre categorias elegíveis",
          "criterion": "Verifica se diferentes categorias habilitadas podem consumir a mesma verba, sem que o beneficiário precise transferir saldo entre carteiras antes da compra.",
          "status": "!????+++",
          "note": "Caju, Flash e Swile documentam modalidades flexíveis. Na Ticket Edenred, validar a divergência entre a matriz e a documentação de saldos separados do Multibenefícios."
        },
        {
          "label": "Usar saldo de uso amplo em categorias elegíveis",
          "criterion": "Verifica se há um saldo de uso amplo, sem destinação a uma categoria específica de benefício. As compras elegíveis dependem das regras da carteira e da rede de aceitação.",
          "status": "+++?++++",
          "note": "O alcance depende da carteira, da contratação e da rede de aceitação."
        }
      ],
      "Cartão, pagamentos e aceitação": [
        {
          "label": "Usar cartão físico",
          "status": "++++++++"
        },
        {
          "label": "Usar cartão virtual",
          "status": "++++++++"
        },
        {
          "label": "Usar cartão físico sem nome impresso",
          "criterion": "Verifica se o cartão físico pode ser emitido sem o nome do beneficiário impresso. Esse cartão ainda pode estar vinculado ao titular no sistema.",
          "status": "~?+?+??+"
        },
        {
          "label": "Comprar presencialmente",
          "status": "++++++++"
        },
        {
          "label": "Comprar online",
          "status": "++++++++"
        },
        {
          "label": "Pagar por aproximação",
          "criterion": "Verifica se o beneficiário pode pagar aproximando um cartão ou dispositivo compatível da maquininha. A coleta original avaliava o cartão físico. A matriz também registra ofertas com aproximação pelo celular.",
          "status": "++++++++",
          "note": "A VR documenta pagamento por aproximação no SuperApp e Apple Pay para cartões elegíveis.",
          "evidence": {
            "1": "A VR documenta pagamento por aproximação pelo SuperApp VR e pelo Apple Pay para cartões elegíveis. A aproximação com o cartão físico segue a confirmar. Fontes: VR · Pagamento por aproximação e Central de Ajuda · SuperApp VR."
          }
        },
        {
          "label": "Pagar com Apple Pay",
          "status": "++++++++"
        },
        {
          "label": "Pagar com Google Wallet",
          "status": "+?++++++",
          "note": "O SuperApp VR documenta aproximação. A opção Google Wallet segue a confirmar para VR."
        },
        {
          "label": "Pagar com Samsung Wallet",
          "status": "-??--+++"
        },
        {
          "label": "Pagar na rede de uma bandeira (rede aberta)",
          "criterion": "Verifica se o fornecedor tem alguma oferta aceita na rede de uma bandeira, conforme as regras de produto e categoria de benefício.",
          "status": "++++++++"
        },
        {
          "label": "Pagar na rede própria da operadora",
          "criterion": "Verifica se o fornecedor tem alguma oferta que pode ser usada em estabelecimentos credenciados pela própria operadora.",
          "status": "++++----"
        },
        {
          "label": "Bandeira e rede por produto",
          "criterion": "Identifica a rede de aceitação e, quando aplicável, a bandeira de cada produto. Uma mesma operadora pode ter produtos com redes diferentes.",
          "status": [
            "Rede própria Ticket no arranjo fechado, gerido no Portal Ticket. No novo arranjo aberto, Mastercard via Swap, com gestão na Swap. Elo é a oferta observada no recorte original.",
            "VR Multi: rede VR. Mobilidade Multi: oferta Elo. Não generalizar para VA/VR.",
            "Alelo Pod: Elo. Alelo Tudo: rede Alelo. Aceitação varia conforme produto e categoria.",
            "Multibenefícios: rede Pluxee. Multibenefícios Elo: Elo. São ofertas distintas.",
            "Elo, conforme produto e categorias habilitadas.",
            "Visa, com restrições de uso por categoria de benefício.",
            "Visa. Função voucher alimentar utiliza a mesma bandeira.",
            "Mastercard, conforme produto e categorias habilitadas."
          ]
        },
        {
          "label": "Função de pagamento por carteira",
          "criterion": "Identifica qual opção selecionar na maquininha, como Voucher ou Crédito, conforme a carteira e o produto. A função Crédito pode usar o saldo já disponível no benefício.",
          "status": [
            "Multibenefícios Elo no recorte original: função crédito; demais modalidades não confirmadas. A função por carteira do novo cartão Mastercard via Swap segue a validar.",
            "?",
            "Pod: função crédito; demais produtos conforme rede e modalidade.",
            "Elo: Voucher para VA/VR; Crédito para as demais carteiras.",
            "Função crédito; VA/VR também podem aceitar voucher na rede compatível. Não implica concessão de crédito.",
            "Desde 15/10/26: Voucher alimentar; Crédito se local não adaptado. Outros saldos: Crédito.",
            "Voucher / crédito",
            "Voucher: Alimentação, Refeição e Refeição+Alimentação. Crédito à vista: demais carteiras; sem débito ou parcelamento."
          ]
        },
        {
          "label": "Pagar compras com QR Code próprio da solução",
          "criterion": "Verifica se o beneficiário pode pagar compras pelo aplicativo do fornecedor, lendo um QR Code próprio da solução na rede compatível.",
          "status": "+++?+???"
        },
        {
          "label": "Pagar boletos pelo aplicativo",
          "criterion": "Verifica se o beneficiário pode pagar contas por boleto no aplicativo usando um saldo ou uma conta elegível do produto.",
          "status": "++~?++++"
        },
        {
          "label": "Buscar estabelecimentos que aceitam o benefício",
          "criterion": "Verifica se há uma ferramenta para encontrar estabelecimentos específicos onde o beneficiário pode usar o benefício.",
          "status": "+++++???",
          "note": "A busca precisa localizar estabelecimentos. Informação sobre bandeira ou tipo de comércio tem escopo diferente."
        },
        {
          "label": "Custo de emissão informado ao beneficiário",
          "criterion": "Verifica se o fornecedor informa quanto o beneficiário paga pela emissão do cartão ou declara que a emissão é gratuita para ele.",
          "status": "?????++?"
        },
        {
          "label": "Tarifas de uso informadas ao beneficiário",
          "criterion": "Verifica se o fornecedor informa as tarifas que o beneficiário pode pagar em serviços ou operações do produto, incluindo as hipóteses de gratuidade divulgadas.",
          "status": "?+?~++++"
        }
      ],
      "Saldos, créditos e autonomia": [
        {
          "label": "Consultar saldo por carteira",
          "status": "++++++++"
        },
        {
          "label": "Consultar extrato por carteira",
          "criterion": "Verifica se o beneficiário pode consultar o histórico de movimentações de cada carteira ou categoria de benefício.",
          "status": "+++?++?+"
        },
        {
          "label": "Identificar a carteira debitada na compra",
          "criterion": "Verifica se o beneficiário consegue ver, no detalhe da transação, de qual carteira ou categoria saiu o valor da compra.",
          "status": "+?+??+?+"
        },
        {
          "label": "Consultar data do último crédito",
          "status": "+?+?????"
        },
        {
          "label": "Consultar valor do último crédito",
          "status": "+?~?????"
        },
        {
          "label": "Consultar data do próximo crédito",
          "criterion": "Verifica se o beneficiário pode consultar a data prevista de uma carga de benefício antes de ela ficar disponível.",
          "status": "+?++??++",
          "note": "Ticket Edenred documenta consulta de benefícios agendados no Multibenefícios. Na Swile, a data depende de confirmação da empresa."
        },
        {
          "label": "Consultar valor do próximo crédito",
          "criterion": "Verifica se o beneficiário pode consultar quanto receberá em uma carga futura programada antes de ela ficar disponível.",
          "status": "???+??+?",
          "note": "Pluxee e Flash documentam o valor quando o benefício já está agendado."
        },
        {
          "label": "Consultar status do próximo crédito",
          "criterion": "Verifica se o beneficiário pode consultar em que etapa está o crédito futuro, por exemplo, se já foi agendado.",
          "status": "+???????",
          "note": "O FAQ do Ticket Multibenefícios documenta data prevista e status na área de benefícios agendados. As demais fontes consultadas não confirmaram o mesmo status."
        },
        {
          "label": "Receber aviso de crédito",
          "criterion": "Verifica se o beneficiário recebe uma comunicação quando um crédito de benefício entra na carteira.",
          "status": "+??????+"
        },
        {
          "label": "Receber aviso de compra",
          "criterion": "Verifica se o beneficiário recebe uma comunicação após uma transação, por exemplo, uma notificação com o valor da compra.",
          "status": "++???+~?"
        },
        {
          "label": "Configurar notificações",
          "criterion": "Verifica se o beneficiário pode ajustar, na própria solução, suas preferências de avisos, como escolher quais notificações receber.",
          "status": "~??~????"
        },
        {
          "label": "Produtos considerados na comparação de autonomia",
          "criterion": "Identifica as ofertas consideradas ao comparar a autonomia de saldo. As regras podem variar entre produtos da mesma empresa.",
          "status": [
            "Ticket Flex e Ticket Multibenefícios",
            "Multi e Auxílio VR+VA",
            "Alelo Tudo e Alelo Pod",
            "Pluxee Multibenefícios",
            "Cartão iFood Benefícios",
            "Caju Multibenefícios e Auxílio-Alimentação",
            "Saldo Flexível e Política de Pontos",
            "Refeição e Alimentação e carteiras Swile"
          ]
        },
        {
          "label": "Transferir saldo já creditado entre Alimentação e Refeição",
          "criterion": "Verifica se o beneficiário pode transferir valor já disponível entre as carteiras de Alimentação e Refeição, conforme as regras de cada produto.",
          "status": "-?~~--?-",
          "note": "Alelo e Pluxee documentam condições por regime, carteira e liberação do RH. Na Ticket Edenred, alterar a distribuição de crédito futuro tem critério próprio."
        },
        {
          "label": "Ajustar a divisão de um crédito futuro entre Alimentação e Refeição",
          "criterion": "Verifica se o beneficiário pode ajustar quanto de um crédito futuro vai para cada carteira alimentar. O momento em que a mudança vale depende das regras do produto.",
          "status": "+?????~?",
          "note": "No Ticket Multibenefícios, depende de habilitação e faixa definidas pelo RH. A vigência para pedidos já agendados segue em validação. Na Flash, a Política de Pontos depende da configuração da empresa."
        },
        {
          "label": "Transferir saldo de Alimentação ou Refeição para outras categorias",
          "criterion": "Verifica se o beneficiário pode transferir saldo já creditado de uma carteira alimentar para uma categoria não alimentar.",
          "status": "--------",
          "note": "Ausência registrada para as carteiras alimentares no recorte comparado."
        },
        {
          "label": "Transferir saldo de outras categorias para Alimentação ou Refeição",
          "criterion": "Verifica se o beneficiário pode transferir saldo já creditado de uma categoria não alimentar para uma carteira de Alimentação ou Refeição.",
          "status": "--?--?--"
        },
        {
          "label": "Transferir saldo entre categorias não alimentares elegíveis",
          "criterion": "Verifica se o beneficiário pode transferir saldo já creditado entre categorias não alimentares habilitadas para essa operação.",
          "status": "-?~+++?+",
          "note": "A transferência depende da carteira, da configuração do produto e da liberação pelo RH."
        },
        {
          "label": "Solicitar reembolso de despesa com saldo do benefício",
          "criterion": "Verifica se o beneficiário pode apresentar o comprovante de uma despesa elegível para pedir reembolso usando o saldo disponível na carteira do benefício.",
          "status": "!?!??!?+",
          "note": "A Swile documenta solicitação pelo app em categorias elegíveis e limitada ao saldo disponível da carteira."
        }
      ],
      "Autoatendimento e suporte": [
        {
          "label": "Desbloquear cartão pelo app",
          "status": "++++++++"
        },
        {
          "label": "Bloquear cartão temporariamente pelo app",
          "criterion": "Verifica se o beneficiário pode suspender novas compras pelo aplicativo com um bloqueio reversível do cartão.",
          "status": "++++?+??"
        },
        {
          "label": "Cancelar cartão por perda ou roubo",
          "criterion": "Verifica se o beneficiário pode cancelar de forma definitiva um cartão perdido ou roubado pelo canal disponível para o produto.",
          "status": "+?++++++"
        },
        {
          "label": "Solicitar segunda via do cartão",
          "criterion": "Verifica se o beneficiário pode solicitar um cartão de reposição pelo canal oferecido para seu produto.",
          "status": "++++++++",
          "note": "A planilha registra a solicitação nas oito marcas. O canal e a autonomia variam conforme o produto."
        },
        {
          "label": "Custo da segunda via informado ao beneficiário",
          "criterion": "Verifica se o fornecedor informa o valor cobrado do beneficiário pela segunda via ou declara que a reposição é gratuita nas condições analisadas.",
          "status": "???????+"
        },
        {
          "label": "Consultar senha do cartão",
          "status": "+???????"
        },
        {
          "label": "Redefinir senha do cartão",
          "criterion": "Verifica se o beneficiário pode alterar ou recuperar a senha usada nas compras com o cartão. A senha de acesso à conta é avaliada separadamente.",
          "status": "+?++++++"
        },
        {
          "label": "Acessar a central de ajuda",
          "criterion": "Verifica se o beneficiário tem acesso a uma área de consulta com orientações para dúvidas e problemas sobre o cartão ou os benefícios.",
          "status": "++++++++"
        },
        {
          "label": "Acessar atendimento humano por chat",
          "criterion": "Verifica se o beneficiário pode conversar por mensagens com um atendente para tirar dúvidas ou resolver problemas.",
          "status": "???????+"
        },
        {
          "label": "Acessar atendimento por telefone",
          "status": "++++?+~?"
        },
        {
          "label": "Registrar contestação de uma transação",
          "criterion": "Verifica se o beneficiário pode solicitar a análise de uma compra que não reconhece ou de uma cobrança que deseja questionar, pelo canal oferecido para contestação.",
          "status": "+?~??+++",
          "note": "Considera o canal documentado para contestar uma transação, incluindo a central de atendimento."
        },
        {
          "label": "Acompanhar o andamento de uma contestação",
          "criterion": "Verifica se o beneficiário pode consultar o andamento ou o resultado da análise depois de registrar a contestação.",
          "status": "????????",
          "note": "O acompanhamento do andamento de uma contestação segue sem confirmação no recorte comparável."
        },
        {
          "label": "Obter ajuda sobre benefícios com assistente de IA",
          "criterion": "Verifica se o assistente usa inteligência artificial para interpretar dúvidas do beneficiário ou ajudar em solicitações sobre seus benefícios.",
          "status": "+?????+?",
          "note": "A matriz registra assistentes de atendimento. As tarefas que cada um resolve e o encaminhamento para atendimento humano dependem do canal."
        }
      ],
      "Clubes e vantagens": [
        {
          "label": "Acessar clube de descontos",
          "criterion": "Verifica se o beneficiário pode acessar um ambiente que reúne ofertas e condições especiais de parceiros.",
          "status": "++++++++"
        },
        {
          "label": "Usar cupons de desconto",
          "status": "+++?++++"
        },
        {
          "label": "Receber cashback",
          "criterion": "Verifica se o beneficiário pode receber de volta parte do valor após uma compra elegível, conforme as regras da oferta.",
          "status": "?++?????"
        },
        {
          "label": "Obter descontos em farmácias",
          "criterion": "Verifica se a parceria oferece preço reduzido ou outra condição comercial em farmácias. O uso do saldo de Saúde é avaliado em outro critério.",
          "status": "++++++++"
        },
        {
          "label": "Obter descontos em serviços de saúde",
          "criterion": "Verifica se o beneficiário pode obter descontos em serviços de saúde por meio de parcerias da fornecedora.",
          "status": "++++++++"
        },
        {
          "label": "Obter descontos em educação",
          "criterion": "Verifica se o beneficiário pode obter condições especiais em cursos ou outros serviços educacionais por meio de parcerias da fornecedora.",
          "status": "+++??+++"
        },
        {
          "label": "Obter descontos em alimentação",
          "criterion": "Verifica se o benefício dá acesso a condições especiais em compras de alimentos, refeições ou delivery junto a parceiros.",
          "status": "+?+?+++?"
        },
        {
          "label": "Obter descontos em mobilidade",
          "criterion": "Verifica se o benefício dá acesso a condições especiais em serviços de transporte ou deslocamento, como locação de veículos.",
          "status": "+?+???+?"
        },
        {
          "label": "Parceiros identificados por fornecedor",
          "criterion": "Lista exemplos de parceiros identificados na pesquisa. O acesso pode variar por oferta, contrato ou campanha.",
          "status": [
            "TotalPass; Wellhub; Biotreino (saúde/nutrição); Sempre Odonto; Juros Baixos (crédito com garantia de carro/imóvel); Matrix (energia); Alura; Movida; Keeta; DuoGourmet. Acesso e condições variam.",
            "TotalPass, Alura e Uber; elegibilidade e campanhas variáveis.",
            "Estácio, Burger King, farmácias e Veloe; TotalPass Lite/Lite Pro; ofertas variáveis.",
            "Wellhub; Pague Menos, Drogaria São Paulo, Pacheco e Panvel; elegibilidade variável.",
            "Clube iFood (PAT); Colab+: Wellhub, Starbem, Avus e Dasa. Campanha Uber One no manual, vigência não confirmada.",
            "Wellhub, Conexa e Optum; acesso conforme pacote contratado.",
            "Uber, Outback, TotalPass Lite",
            "Swile+: TotalPass e Wellhub conforme plano; Vittude com desconto. Mastercard Surpreenda é programa de pontos; ofertas variam."
          ]
        },
        {
          "label": "Acessar plataforma de academias e bem-estar",
          "criterion": "Verifica se o beneficiário pode aderir a uma plataforma parceira que reúne academias ou serviços de bem-estar, conforme as condições da parceria.",
          "status": "++++++++",
          "note": "O acesso pode depender do pacote da empresa, de campanha ou de assinatura do colaborador."
        },
        {
          "label": "Condições de acesso às plataformas de bem-estar",
          "criterion": "Registra como o beneficiário pode ter acesso à plataforma, por exemplo, por inclusão no pacote da empresa, desconto ou assinatura adicional.",
          "status": [
            "TotalPass TP Lite/Pro; adesão paga pelo usuário.",
            "TotalPass mediante contratação Auxílio pelo empregador; plano e preço negociados.",
            "TotalPass Lite/Lite Pro: adesão paga adicional; cliente Alelo, sem dependentes.",
            "Wellhub via RH; campanhas por porte e contrato; preço do plano individual não confirmado.",
            "Colab+ adicional pelo RH, desde R$16,90/pessoa/mês e mínimo 10; Wellhub por plano elegível, assinatura individual pode ser paga.",
            "Wellhub via módulo Saúde e Bem-estar; pacote e preço sob contratação.",
            "Corporativo ou Lite individual",
            "Swile+ contratado pela empresa; TotalPass por adesão e plano individual. Wellhub depende da oferta; preços não universalizados."
          ]
        },
        {
          "label": "Acessar marketplace",
          "criterion": "Verifica se o beneficiário tem acesso, no ecossistema do fornecedor, a um ambiente de compra de produtos ou serviços, incluindo vales de parceiros quando oferecidos.",
          "status": "++??+~+?"
        },
        {
          "label": "Comprar ou resgatar vale-presente",
          "criterion": "Verifica se o beneficiário pode adquirir ou resgatar vales de parceiros. O saldo ou recurso aceito depende da oferta.",
          "status": "++??+?+?"
        },
        {
          "label": "Consultar histórico de resgates",
          "criterion": "Verifica se o beneficiário pode voltar a consultar os vales ou outros itens que já resgatou.",
          "status": "??????+?"
        }
      ]
    }
  },
  {
    "label": "Mobilidade",
    "sourceLabel": "Matriz funcional revisada · Reanálises de Mobilidade e frotas e de Vale-transporte · Revisão de fontes oficiais em dezembro de 2026",
    "themes": {
      "Mobilidade individual": [
        {
          "label": "Produtos e carteiras de mobilidade individual",
          "criterion": "Identifica os produtos ou carteiras de cada fornecedor usados na comparação de despesas de deslocamento individual.",
          "status": [
            "Saldo Mobilidade no Multibenefícios",
            "Mobilidade VR e Vale-auto",
            "Auxílio Mobilidade e Auxílio Combustível",
            "Carteira Mobilidade no Multibenefícios e Pluxee Combustível",
            "Saldo Mobilidade",
            "Saldo Mobilidade",
            "Categoria Mobilidade",
            "Carteiras Mobilidade e Combustível"
          ],
          "note": "A comparação considera as ofertas de deslocamento individual identificadas em novembro de 2026."
        },
        {
          "label": "Oferecer benefício de mobilidade individual",
          "criterion": "Verifica se a empresa pode oferecer ao colaborador um benefício para despesas de deslocamento individual. O vale-transporte e a gestão de frotas têm critérios próprios.",
          "status": "++++++++"
        },
        {
          "label": "Pagar combustível com benefício de mobilidade",
          "criterion": "Verifica se o colaborador pode pagar pelo abastecimento usando um benefício de mobilidade individual, incluindo uma carteira dedicada a combustível quando oferecida.",
          "status": "++++++++",
          "perspective": "Colaborador",
          "note": "Ticket Edenred: Saldo Mobilidade. Alelo e Swile documentam carteiras próprias de combustível.",
          "evidence": {
            "4": "FAQ iFood Benefícios, seção Saldo Mobilidade."
          }
        },
        {
          "label": "Pagar estacionamento com benefício de mobilidade",
          "criterion": "Verifica se o colaborador pode usar o saldo de uma carteira ou produto de mobilidade individual para pagar estacionamento.",
          "status": "!+++++++",
          "perspective": "Colaborador",
          "note": "A comparação considera a carteira ou o produto de benefício individual.",
          "evidence": {
            "0": "A Tag Edenred aceita recarga com Ticket Car. O MobbyPay cobra pela placa no cartão de crédito. O uso do Saldo Mobilidade do Multibenefícios segue a validar. Fontes na análise de Mobilidade.",
            "4": "FAQ iFood Benefícios, seção Saldo Mobilidade.",
            "5": "Caju, tabela oficial de formas de pagamento por categoria."
          }
        },
        {
          "label": "Pagar pedágio com benefício de mobilidade",
          "criterion": "Verifica se o colaborador pode usar um benefício de mobilidade individual para pagar pedágio ou um serviço de tag associado a esse uso. A tag de frota tem critério próprio.",
          "status": "!?+?++++",
          "perspective": "Colaborador",
          "note": "A comparação considera a carteira ou o produto de benefício individual. A tag de frota tem linha própria.",
          "evidence": {
            "0": "A Tag Edenred aceita recarga com Ticket Car. O MobbyPay cobra pela placa no cartão de crédito. O uso do Saldo Mobilidade do Multibenefícios segue a validar. Fontes na análise de Mobilidade.",
            "4": "FAQ iFood Benefícios, seção Saldo Mobilidade. O FAQ cita despesas com tags.",
            "5": "Caju, tabela oficial de formas de pagamento por categoria."
          }
        },
        {
          "label": "Usar benefício de mobilidade em corridas por aplicativo",
          "criterion": "Verifica se o colaborador pode usar um benefício de mobilidade individual para custear corridas por aplicativo, por pagamento ou crédito elegível conforme a oferta.",
          "status": "+?++++++",
          "perspective": "Colaborador",
          "note": "Ticket Edenred documenta crédito Uber. O meio de pagamento e a aceitação variam por produto.",
          "evidence": {
            "3": "A página Pluxee de soluções de mobilidade cita Uber e 99 com a carteira do Multibenefícios Elo.",
            "4": "FAQ iFood Benefícios, seção Saldo Mobilidade."
          }
        }
      ],
      "Vale-transporte": [
        {
          "label": "Modelo de vale-transporte e destino do crédito",
          "criterion": "Identifica se o crédito é destinado ao bilhete da operadora, a uma categoria de VT ou a uma carteira de mobilidade na oferta analisada.",
          "status": [
            "Ticket Transporte · crédito destinado ao meio da operadora",
            "VR Vale-transporte · crédito destinado ao meio da operadora",
            "Alelo Vale-transporte · crédito destinado ao meio da operadora",
            "Pluxee VT · crédito destinado ao meio da operadora",
            "Carteira Mobilidade · aceita recargas conforme localidade",
            "Categoria VT no cartão Caju",
            "Categoria VT no cartão Flash",
            "Carteira Mobilidade · recarga pelo colaborador, conforme operadora"
          ],
          "note": "O crédito pode ser destinado ao bilhete, a uma categoria de VT ou a uma carteira de mobilidade."
        },
        {
          "label": "RH compra a recarga para o bilhete da operadora",
          "criterion": "Verifica se o RH faz o pedido ao fornecedor de vale-transporte para que a carga seja destinada ao bilhete ou cartão da operadora de transporte.",
          "status": "++++????"
        },
        {
          "label": "RH deposita saldo na categoria VT do cartão de benefícios",
          "criterion": "Verifica se o RH consegue carregar uma categoria dedicada de vale-transporte no cartão de benefícios. O colaborador usa o saldo pelos meios disponíveis para a sua operadora.",
          "status": "?????++?"
        },
        {
          "label": "Colaborador inicia a recarga do bilhete com saldo do benefício",
          "criterion": "Verifica se o colaborador pode iniciar a recarga do próprio bilhete utilizando o saldo de uma carteira elegível, conforme o canal e a operadora.",
          "status": "????++++",
          "perspective": "Colaborador",
          "note": "As operadoras, os canais de recarga e a forma de pagamento variam por oferta.",
          "evidence": {
            "4": "FAQ iFood Benefícios, seção Saldo Mobilidade. A recarga do bilhete está sujeita à disponibilidade local.",
            "5": "A página Transporte Caju documenta recarga pelo colaborador conforme a operadora, inclusive por Pix nas operadoras elegíveis."
          }
        },
        {
          "label": "Gerenciar cartões de transporte",
          "criterion": "Verifica se o RH pode cadastrar ou administrar os cartões de transporte das operadoras associados aos colaboradores.",
          "status": "++++??+?",
          "note": "A operação e o vínculo dependem da operadora."
        },
        {
          "label": "Cadastrar trajetos de vale-transporte",
          "criterion": "Verifica se o RH pode registrar os deslocamentos ou as linhas de transporte usados pelos colaboradores para a gestão do vale-transporte.",
          "status": "++++??+?",
          "note": "Critério registrado na matriz. A forma de cadastro varia conforme a oferta."
        },
        {
          "label": "Consultar e usar o saldo existente no cálculo da recarga",
          "criterion": "Verifica se o saldo disponível pode ser consultado e considerado no cálculo de quanto falta recarregar. A origem do saldo varia conforme a solução.",
          "status": "++++??+?",
          "note": "O saldo considerado no cálculo pode vir da carteira, da operadora ou de dados fornecidos pelo RH.",
          "evidence": {
            "6": "O FAQ da Recarga Inteligente da Flash documenta complemento calculado sobre o saldo remanescente na carteira Flash."
          }
        },
        {
          "label": "RH acompanha o pedido de carga ou depósito",
          "criterion": "Verifica se o RH pode consultar o andamento do pedido, seja de carga para a operadora ou de depósito na carteira do benefício.",
          "status": "++++?~~?",
          "note": "Caju e Flash documentam o depósito na carteira. No Ticket Transporte, a referência é o resumo do pedido."
        },
        {
          "label": "RH consulta o status de processamento por colaborador",
          "criterion": "Verifica se o RH consegue identificar em que etapa está o processamento de uma carga para um colaborador específico.",
          "status": "!~!+????",
          "note": "A Pluxee documenta o histórico individual. Na VR, a cobertura parcial se refere a pendências e devoluções por trabalhador."
        },
        {
          "label": "RH verifica se o crédito já está disponível no bilhete",
          "criterion": "Verifica se o RH pode confirmar que o crédito de um colaborador está disponível para uso no bilhete da operadora.",
          "status": "!!!!????",
          "note": "O status de processamento e a liberação do pedido têm evidências próprias."
        },
        {
          "label": "RH corrige pendências de vale-transporte no portal",
          "criterion": "Verifica se o RH consegue corrigir uma pendência da carga ou reapresentá-la para processamento pelo portal, quando o tipo de pendência permite.",
          "status": "!+!+????",
          "note": "VR e Pluxee documentam correção ou reprocessamento para determinadas pendências."
        },
        {
          "label": "Consultar dados do bilhete da operadora",
          "criterion": "Verifica se o colaborador pode consultar informações do bilhete ou cartão emitido pela operadora de transporte.",
          "status": "??~?????",
          "perspective": "Colaborador",
          "note": "Manter a distinção entre o bilhete da operadora e o cartão de benefícios."
        },
        {
          "label": "Consultar créditos de vale-transporte",
          "criterion": "Verifica se o colaborador consegue consultar o saldo da categoria de VT ou os créditos destinados à operadora, conforme o modelo da oferta.",
          "status": "+~~+?++?",
          "perspective": "Colaborador",
          "note": "A consulta pode se referir ao saldo da categoria ou ao crédito destinado à operadora."
        },
        {
          "label": "Acompanhar a recarga de VT",
          "criterion": "Verifica se o colaborador pode acompanhar o andamento ou a disponibilização da recarga pelo canal oferecido para sua operadora.",
          "status": "?+~+??~?",
          "perspective": "Colaborador",
          "note": "Acompanhamento depende do meio e da operadora.",
          "evidence": {
            "3": "O colaborador pode consultar o Histórico de Recargas no Portal do Usuário após liberação de acesso pelo RH.",
            "6": "FAQ Flash, Como e onde utilizar meu saldo de Vale-Transporte? Há comprovante no extrato para Pix e consulta da efetivação pelo bilhete no terminal, conforme a operadora."
          }
        },
        {
          "label": "Buscar atendimento sobre vale-transporte",
          "criterion": "Verifica se o colaborador tem acesso a um canal de orientação ou suporte para resolver dúvidas ou problemas de vale-transporte.",
          "status": "++++??+?",
          "perspective": "Colaborador"
        }
      ],
      "Cadastro e governança de frota": [
        {
          "label": "Soluções e modelos de controle do abastecimento",
          "criterion": "Identifica a oferta de cada fornecedor e como ela controla o abastecimento, por solução de frota, registro por veículo em despesas ou controle de verba.",
          "status": [
            "Ticket Log · solução dedicada de frota",
            "VExpenses · abastecimento por veículo em despesas",
            "Veloe Go / Frota+ · solução dedicada",
            "Pluxee Frota · solução dedicada",
            "Módulo de frota não identificado no recorte",
            "Caju Despesas · controle de verba de abastecimento",
            "Flash Despesas · operação por veículo conforme plano",
            "Módulo de frota não identificado no recorte"
          ]
        },
        {
          "label": "Oferecer solução dedicada à frota",
          "criterion": "Verifica se o fornecedor tem um produto ou módulo especializado para gerir a operação de uma frota de veículos.",
          "status": "+?++????"
        },
        {
          "label": "Cadastrar veículos",
          "status": "++++?~+?"
        },
        {
          "label": "Cadastrar condutores",
          "status": "++++?~+?"
        },
        {
          "label": "Vincular condutor a veículo",
          "criterion": "Verifica se a solução permite associar um condutor a um veículo na operação da frota.",
          "status": "++++?~+?"
        },
        {
          "label": "Organizar a frota por centro de custo",
          "criterion": "Verifica se é possível separar gastos da frota por centro de custo. O centro pode ser associado ao veículo ou à despesa, conforme a solução.",
          "status": "++++?++?",
          "note": "A matriz inclui centros de custo das soluções de despesas. Verificar o vínculo direto ao veículo quando o escopo for decisivo."
        },
        {
          "label": "Gerenciar acessos por perfil na frota",
          "criterion": "Verifica se a empresa pode administrar permissões de acesso à operação de frota conforme o perfil de cada usuário.",
          "status": "++++?++?"
        },
        {
          "label": "Definir políticas de abastecimento por veículo",
          "criterion": "Verifica se o gestor pode definir regras de abastecimento para cada veículo, como quais combustíveis são permitidos, conforme a solução.",
          "status": "++++?~+?"
        },
        {
          "label": "Vincular cartão à placa do veículo",
          "criterion": "Verifica se o cartão usado para despesas da frota pode ficar associado à placa de um veículo cadastrado. O registro da placa em um abastecimento é avaliado em outra linha.",
          "status": "+~++?~~?"
        },
        {
          "label": "Acessar o portal de gestão de frota",
          "criterion": "Verifica se o gestor tem acesso a uma interface web para administrar a operação, seja em um portal dedicado ou em uma área de outra solução.",
          "status": "++++?~+?"
        },
        {
          "label": "Acessar o aplicativo do condutor para abastecimento",
          "criterion": "Verifica se o condutor pode usar um aplicativo para realizar ou registrar etapas do abastecimento, conforme a solução.",
          "status": "++++?~+?"
        }
      ],
      "Abastecimento e operação do condutor": [
        {
          "label": "Controlar gastos de abastecimento corporativo",
          "criterion": "Verifica se a empresa pode controlar os gastos com abastecimento da sua operação, conforme o produto de frota ou despesas.",
          "status": "++++?++?"
        },
        {
          "label": "Registrar o abastecimento por placa",
          "criterion": "Verifica se um abastecimento pode ficar associado à placa do veículo na operação. O vínculo do cartão à placa é avaliado separadamente.",
          "status": "++++??+?",
          "note": "O canal e a forma de identificação do veículo variam conforme o produto.",
          "evidence": {
            "0": "O procedimento oficial da Ticket Log prevê identificação por placa, matrícula ou número de frota no abastecimento.",
            "2": "O contrato de credenciamento Veloe prevê o uso da placa na aprovação de transações pelo Sistema Veloe."
          }
        },
        {
          "label": "Limitar valor ou volume de abastecimento por veículo",
          "criterion": "Verifica se o gestor pode limitar quanto cada veículo pode gastar ou quantos litros pode abastecer.",
          "status": "+~++?~~?"
        },
        {
          "label": "Registrar a quilometragem no abastecimento",
          "criterion": "Verifica se é possível informar ou registrar a leitura do hodômetro durante o abastecimento.",
          "status": "++++?!+?",
          "note": "Flash: placa e quilometragem conforme o plano. Na Caju, o vínculo do registro de hodômetro ao veículo precisa de confirmação."
        },
        {
          "label": "Bloquear abastecimento por combustível incompatível",
          "criterion": "Verifica se uma regra de autorização impede a transação quando o combustível escolhido é incompatível com o veículo.",
          "status": "!??+??!?",
          "note": "O critério é a existência de uma regra de autorização antes da transação. Ticket Edenred e Flash seguem a validar.",
          "evidence": {
            "3": "FAQ Pluxee Frota, parâmetros de uso. O Perfil Operacional restringe o uso nos cartões vinculados aos veículos. O gestor define o tipo de combustível permitido."
          }
        },
        {
          "label": "Bloquear abastecimento acima da capacidade do tanque",
          "criterion": "Verifica se a autorização impede a transação quando o volume informado ultrapassa a capacidade cadastrada para o veículo.",
          "status": "!??!????",
          "note": "A matriz registra bloqueio por volume em Ticket Edenred e Pluxee. Confirmar a condição da regra no abastecimento."
        },
        {
          "label": "Bloquear abastecimento fora dos dias permitidos",
          "criterion": "Verifica se a regra impede a compra de combustível nos dias em que o abastecimento não foi autorizado.",
          "status": "~??+??!?",
          "note": "Na Flash, falta confirmar se a regra impede a transação e em qual plano.",
          "evidence": {
            "0": "A Ticket Log documenta sugestões de regras pelo TED, inclusive para fins de semana e feriados. A aplicação do bloqueio fica a validar.",
            "3": "FAQ Pluxee Frota, parâmetros de uso. O Perfil Operacional restringe o uso nos cartões vinculados aos veículos. O gestor define as datas e horários para abastecer."
          }
        },
        {
          "label": "Abastecer em rede credenciada de postos",
          "criterion": "Verifica se a solução oferece abastecimento em postos credenciados pela operadora ou pela solução de frota.",
          "status": "+-++?--?",
          "perspective": "Condutor"
        },
        {
          "label": "Abastecer em postos da rede da bandeira",
          "criterion": "Verifica se é possível abastecer em postos que aceitam a bandeira do cartão, dentro das regras do produto.",
          "status": "-+--?++?",
          "perspective": "Condutor"
        },
        {
          "label": "Usar aplicativo do condutor na operação",
          "criterion": "Verifica se o condutor pode realizar etapas da operação de abastecimento em um aplicativo.",
          "status": "++++?++?",
          "perspective": "Condutor"
        },
        {
          "label": "Registrar comprovante digital do abastecimento",
          "criterion": "Verifica se a operação permite guardar uma comprovação digital do abastecimento.",
          "status": "++++?++?",
          "perspective": "Condutor"
        },
        {
          "label": "Ler dados do comprovante de abastecimento por OCR",
          "criterion": "Verifica se a solução usa reconhecimento de texto para extrair dados de um comprovante de combustível.",
          "status": "?+?-?++?",
          "perspective": "Condutor"
        },
        {
          "label": "Bloquear novo uso até comprovar o abastecimento",
          "criterion": "Verifica se a solução impede uma nova utilização enquanto a despesa de abastecimento anterior estiver sem comprovação.",
          "status": "?+?-????",
          "note": "Verificar a regra de trava por produto e autorização."
        },
        {
          "label": "Solicitar reembolso de quilometragem",
          "criterion": "Verifica se o colaborador pode solicitar reembolso pelo percurso realizado, calculado pela distância percorrida.",
          "status": "?+??+~+?",
          "perspective": "Condutor",
          "note": "Capacidade de reembolso no recorte da matriz. Não pressupõe gestão de frota."
        },
        {
          "label": "Selecionar a placa do veículo no aplicativo",
          "criterion": "Verifica se o condutor pode selecionar no aplicativo a placa do veículo para associá-la à operação.",
          "status": "?+????+?",
          "perspective": "Condutor"
        },
        {
          "label": "Informar quilometragem no terminal do posto",
          "criterion": "Verifica se é possível informar a quilometragem no terminal do posto durante o abastecimento.",
          "status": "???+????",
          "perspective": "Condutor"
        },
        {
          "label": "Enviar fotos do painel e do comprovante do posto",
          "criterion": "Verifica se o fluxo permite enviar imagens do painel do veículo e do comprovante para comprovar o abastecimento.",
          "status": "?+????+?",
          "perspective": "Condutor"
        },
        {
          "label": "Enviar nota de combustível por WhatsApp",
          "status": "??????+?",
          "perspective": "Condutor"
        }
      ],
      "Serviços e gestão da frota": [
        {
          "label": "Planejar manutenção preventiva",
          "criterion": "Verifica se o gestor pode planejar manutenções periódicas por prazo ou quilometragem.",
          "status": "+?+!????",
          "note": "A cobertura da Alelo refere-se à oferta Frota+. Na Pluxee, confirmar a rotina de manutenção além da rede de serviços."
        },
        {
          "label": "Gerenciar reparos da frota",
          "criterion": "Verifica se a solução oferece um fluxo para registrar e controlar reparos após uma falha ou ocorrência.",
          "status": "+?+!????"
        },
        {
          "label": "Usar rede de oficinas credenciadas",
          "criterion": "Verifica se a solução oferece acesso a oficinas credenciadas. O fluxo de gestão de reparos tem critério próprio.",
          "status": "+?+?????",
          "note": "Aceitação em oficinas e gestão do atendimento em oficina têm escopos diferentes."
        },
        {
          "label": "Gerenciar orçamentos de oficina",
          "criterion": "Verifica se a solução permite tratar orçamentos de serviços de oficina, como revisar ou aprovar os valores propostos.",
          "status": "+?+!????"
        },
        {
          "label": "Consultar histórico de manutenção do veículo",
          "criterion": "Verifica se o gestor pode consultar o registro de manutenções e serviços já realizados em um veículo.",
          "status": "+?+!????"
        },
        {
          "label": "Usar tag de pedágio da frota",
          "criterion": "Verifica se há uma tag de pedágio oferecida ou integrada à operação da frota.",
          "status": "+?+???~?",
          "note": "Na Alelo, a referência é a Frota+.",
          "evidence": {
            "0": "Gestão de Pedágio da Edenred Mobilidade: a empresa solicita a tag e a vincula ao veículo."
          }
        },
        {
          "label": "Usar tag de estacionamento da frota",
          "criterion": "Verifica se a tag de frota pode ser usada para pagar estacionamentos na rede compatível.",
          "status": "+?+???~?",
          "evidence": {
            "0": "Gestão de Pedágio da Edenred Mobilidade: a tag também cobre estacionamento na rede credenciada."
          }
        },
        {
          "label": "Passar automaticamente com a tag da frota",
          "criterion": "Verifica se a passagem pode ser processada automaticamente pela tag, conforme os locais e as modalidades cobertos.",
          "status": "+?+???~?",
          "evidence": {
            "0": "Gestão de Pedágio da Edenred Mobilidade: a tag permite passagem automática em pedágios, inclusive free flow, e em estacionamentos credenciados."
          }
        },
        {
          "label": "Consultar relatórios de passagens da frota",
          "criterion": "Verifica se o gestor pode consultar os registros de passagens realizadas com as tags, com recortes como veículo ou período.",
          "status": "+?+?????"
        },
        {
          "label": "Gerenciar tags da frota",
          "criterion": "Verifica se a empresa pode cadastrar e controlar as tags da frota de forma centralizada.",
          "status": "+?+?????"
        },
        {
          "label": "Consultar e acompanhar multas da frota",
          "criterion": "Verifica se a solução permite consultar infrações e acompanhar sua tratativa.",
          "status": "!?+!????",
          "note": "Confirmar o módulo exato na Ticket Log e o escopo técnico na Pluxee. Alelo: oferta Frota+."
        },
        {
          "label": "Indicar o condutor em uma infração",
          "criterion": "Verifica se o gestor pode indicar quem conduzia o veículo para tratar uma infração.",
          "status": "!???????"
        },
        {
          "label": "Receber alertas de documentos da frota",
          "criterion": "Verifica se a solução avisa o gestor sobre prazos ou vencimentos de documentos da frota.",
          "status": "!???????"
        },
        {
          "label": "Consultar documentos da frota",
          "criterion": "Verifica se o gestor tem acesso centralizado aos documentos ou registros de documentação dos veículos.",
          "status": "!?!!????"
        }
      ],
      "Relatórios, alertas e telemetria": [
        {
          "label": "Consultar painel de gestão da frota",
          "criterion": "Verifica se há um painel para consultar indicadores ou informações da operação da frota.",
          "status": "++++?~+?"
        },
        {
          "label": "Consultar gastos de abastecimento por veículo",
          "criterion": "Verifica se os gastos de combustível podem ser consultados separadamente por veículo.",
          "status": "++++?~+?",
          "note": "A Caju documenta controle de verba de abastecimento. A visão por veículo aparece como parcial na matriz."
        },
        {
          "label": "Acompanhar consumo médio em km/l",
          "status": "++++??+?"
        },
        {
          "label": "Calcular custo por quilômetro",
          "criterion": "Verifica se a solução calcula o custo da operação em relação à distância percorrida, apresentado em valor por quilômetro.",
          "status": "++++??+?"
        },
        {
          "label": "Receber alertas de desvio no abastecimento",
          "criterion": "Verifica se a solução sinaliza ao gestor possíveis desvios no abastecimento. O bloqueio antes da autorização tem critério próprio.",
          "status": "++++?~+?",
          "note": "Um alerta pode aparecer depois do evento. O bloqueio preventivo é avaliado em linha própria."
        },
        {
          "label": "Consultar indicadores de emissões de CO₂",
          "criterion": "Verifica se a solução apresenta indicadores de emissões de dióxido de carbono da frota.",
          "status": "+??+????"
        },
        {
          "label": "Monitorar o veículo com dados de telemetria",
          "criterion": "Verifica se a solução recebe dados do próprio veículo para acompanhar sua operação por telemetria.",
          "status": "+?+?????",
          "note": "Ticket Log e Veloe Go na oferta Frota+. Localização no app e registro manual de hodômetro não comprovam telemetria veicular."
        }
      ]
    },
    "slug": "mobilidade"
  },
  {
    "label": "Sistemas de RH",
    "sourceLabel": "Matriz funcional revisada · Reanálise de Sistemas e rotinas de RH · Documentação dos fornecedores e parceiros, nov–dez de 2026",
    "themes": {
      "Admissão, cadastro e desligamento": [
        {
          "label": "Iniciar uma admissão digital",
          "criterion": "Verifica se o RH pode abrir um processo de admissão digital para uma pessoa e iniciar as etapas admissionais.",
          "status": "?+!??++?",
          "note": "VR RH Digital, Caju Pessoas e Flash documentam fluxo admissional. A Alelo apresenta o conceito em pesquisa."
        },
        {
          "label": "Personalizar etapas e documentos da admissão",
          "criterion": "Verifica se o RH pode adaptar o fluxo de admissão, como definir etapas, checklists ou modelos de documentos.",
          "status": "?+!??++?",
          "note": "VR permite configurar etapas. Caju divulga customização do processo. Flash documenta checklists e modelos de documentos."
        },
        {
          "label": "Coletar documentos no fluxo de admissão",
          "criterion": "Verifica se a entrega de documentos da pessoa admitida integra o processo de admissão na solução.",
          "status": "?+!??++?",
          "note": "Caju e Flash integram a coleta ao processo admissional. Na VR, o novo colaborador recebe as etapas e envia os documentos."
        },
        {
          "label": "Acompanhar o status e as pendências da admissão",
          "criterion": "Verifica se o RH pode ver em que etapa está cada admissão e identificar o que ainda precisa ser resolvido.",
          "status": "?+!??++?",
          "note": "O fluxo dedicado permite acompanhar o andamento por pessoa e etapa."
        },
        {
          "label": "Solicitar assinatura de documentos na admissão",
          "criterion": "Verifica se é possível pedir a assinatura de documentos como parte do fluxo admissional, inclusive por um parceiro integrado.",
          "status": "?+???++?",
          "note": "Caju Pessoas entrega a assinatura via ClickSign. VR RH Digital e Flash documentam assinatura no fluxo."
        },
        {
          "label": "Cadastrar admissões individualmente ou em lote",
          "criterion": "Verifica se o RH pode cadastrar uma admissão individual ou preparar várias admissões em uma operação. O cadastro para conceder benefícios tem critério próprio.",
          "status": "?+??????",
          "note": "VR documenta pré-cadastro admissional individual e em massa. Cadastro em lote para benefícios tem critério próprio."
        },
        {
          "label": "Iniciar e acompanhar um processo de desligamento",
          "criterion": "Verifica se o RH pode abrir um fluxo de desligamento e consultar suas etapas.",
          "status": "?????++?",
          "note": "Caju e Flash documentam etapas e acompanhamento. Inativação cadastral e guarda de documentos são ações distintas."
        },
        {
          "label": "Configurar checklist de desligamento",
          "criterion": "Verifica se o RH pode definir uma lista de tarefas ou verificações a cumprir durante o desligamento.",
          "status": "?????++?",
          "note": "Caju Pessoas e Flash documentam checklists dentro do fluxo."
        }
      ],
      "Ponto, jornada e escalas": [
        {
          "label": "Registrar marcações de ponto pelo aplicativo",
          "criterion": "Verifica se o colaborador pode registrar suas marcações de jornada pelo aplicativo.",
          "status": "++!+??+?",
          "note": "Ticket Edenred via DIMEP/Kairos e Pluxee via Pontotel. Alelo divulga ponto como conceito em avaliação."
        },
        {
          "label": "Configurar horários, turnos ou escalas de trabalho",
          "criterion": "Verifica se o RH ou o gestor pode definir horários, turnos ou escalas que orientam a jornada da equipe.",
          "status": "++?+??+?",
          "note": "Kairos oferece escalas em planos específicos. VR, Pontotel e Flash documentam regras de jornada ou escalas."
        },
        {
          "label": "Solicitar ajuste de ponto",
          "criterion": "Verifica se o colaborador pode solicitar a correção de uma marcação de jornada.",
          "status": "++?+??+?",
          "note": "O colaborador pode solicitar correção de marcações nos fluxos documentados de DIMEP, VR, Pontotel e Flash."
        },
        {
          "label": "Aprovar ou recusar ajustes de ponto",
          "criterion": "Verifica se o gestor ou o RH pode aceitar ou recusar a correção de ponto solicitada, conforme seu perfil.",
          "status": "++?+??+?",
          "note": "A ação de aprovação é do gestor ou do RH, conforme os perfis e as regras do produto."
        },
        {
          "label": "Acompanhar e compensar banco de horas",
          "criterion": "Verifica se a solução permite acompanhar o saldo de horas e operar a compensação de jornada, conforme as regras do produto.",
          "status": "++?+??+?",
          "note": "O banco de horas do Pontotel pode exigir ativação. Na Ticket Edenred, a capacidade é do Kairos."
        },
        {
          "label": "Consultar espelho de ponto",
          "criterion": "Verifica se o usuário pode consultar o resumo das marcações e ocorrências de ponto de um período.",
          "status": "++?+??+?",
          "note": "A consulta reúne marcações e ocorrências do período."
        },
        {
          "label": "Fechar o ponto por período",
          "criterion": "Verifica se o RH pode consolidar as marcações e ocorrências de jornada de um período para encerrar sua apuração.",
          "status": "++?+??+?",
          "note": "O fechamento consolida as ocorrências para controle de jornada e pode alimentar o sistema de folha."
        }
      ],
      "Férias, ausências e licenças": [
        {
          "label": "Solicitar férias pelo portal ou aplicativo",
          "status": "++!??++?",
          "note": "Ticket Conecta, VR RH Digital, Caju Ciclos e Flash documentam a solicitação. Alelo apresenta a proposta em pesquisa."
        },
        {
          "label": "Aprovar ou recusar solicitações de férias",
          "criterion": "Verifica se um responsável pode aceitar ou recusar o pedido de férias registrado na solução, conforme as permissões.",
          "status": "++!??++?",
          "note": "Os responsáveis pela aprovação variam por produto e configuração de acesso."
        },
        {
          "label": "Consultar saldo e períodos aquisitivos de férias",
          "criterion": "Verifica se é possível consultar os dias de férias disponíveis e os períodos de trabalho em que o direito foi ou está sendo adquirido.",
          "status": "?+???++?",
          "note": "VR, Caju e Flash documentam saldo e períodos aquisitivos."
        },
        {
          "label": "Planejar férias da equipe em painel",
          "criterion": "Verifica se o gestor pode usar um painel ou calendário para organizar e acompanhar as férias das pessoas da equipe.",
          "status": "?+???++?",
          "note": "VR, Caju e Flash permitem acompanhar os períodos da equipe."
        },
        {
          "label": "Registrar ou tratar licenças e afastamentos",
          "criterion": "Verifica se a solução oferece registro ou tratamento de licenças e afastamentos da jornada pela área responsável.",
          "status": "++!!?!+?",
          "note": "Conecta cobre licenças. VR e Flash documentam o registro. Pontotel documenta apontamentos; validar o pacote Pluxee. Caju divulga ausências sem detalhar o fluxo."
        },
        {
          "label": "Registrar ausência com atestado",
          "criterion": "Verifica se uma ausência pode ser registrada junto com o atestado correspondente.",
          "status": "!+?!??+?",
          "note": "VR e Flash documentam atestado. Confirmar o fluxo no Conecta e na oferta Pluxee Pontotel."
        },
        {
          "label": "Gerenciar folgas da equipe",
          "criterion": "Verifica se é possível organizar, registrar ou aprovar folgas da equipe na solução.",
          "status": "?+?!??+?",
          "note": "VR documenta férias e folgas. Flash inclui Day Off nas aprovações do Controle de Jornada."
        }
      ],
      "Folha, holerites e documentos": [
        {
          "label": "Importar informações para distribuir holerites",
          "criterion": "Verifica se a solução recebe dados ou arquivos usados na disponibilização de holerites aos colaboradores.",
          "status": "?+???!+?",
          "note": "VR importa dados do eSocial. Flash importa demonstrativos individuais ou em lote. Caju confirma distribuição e precisa detalhar a entrada."
        },
        {
          "label": "Distribuir holerites aos colaboradores",
          "criterion": "Verifica se o RH pode disponibilizar os demonstrativos de pagamento aos colaboradores pela solução.",
          "status": "?+???++?",
          "note": "VR RH Digital, Caju Pessoas e Flash documentam entrega digital."
        },
        {
          "label": "Centralizar documentos de RH",
          "criterion": "Verifica se o RH pode guardar e consultar documentos em um repositório da solução.",
          "status": "++???++?",
          "note": "Ticket Conecta, GED da VR, Caju Pessoas e GED da Flash."
        },
        {
          "label": "Solicitar assinatura eletrônica de documentos",
          "status": "++???++?",
          "note": "Ticket Conecta, VR RH Digital, Flash e Caju Pessoas via ClickSign."
        },
        {
          "label": "Enviar dados de ponto para a folha",
          "criterion": "Verifica se a solução pode repassar informações de jornada para o processamento na folha, por arquivo ou integração conforme a oferta.",
          "status": "++?!??~?",
          "note": "DIMEP avalia o layout da folha; VR exporta arquivo. Validar escopo na Pluxee Pontotel. Flash documenta preparar dados para envio."
        },
        {
          "label": "Calcular e fechar a folha de pagamento mensal",
          "criterion": "Verifica se a solução cobre o cálculo da remuneração e o fechamento da folha do mês. A entrega de holerites e o envio de dados de ponto têm critérios próprios.",
          "status": "!?????!?",
          "note": "Confirmar o escopo integral do processamento no FolhaFlash e se a solução de folha da DIMEP está incluída na oferta via Ticket Edenred."
        }
      ],
      "Gestão de pessoas e comunicação": [
        {
          "label": "Publicar vagas e acompanhar candidaturas",
          "criterion": "Verifica se a solução permite divulgar vagas e acompanhar as candidaturas no processo seletivo.",
          "status": "??????+?",
          "note": "Flash documenta um fluxo de recrutamento e seleção."
        },
        {
          "label": "Reaproveitar dados da seleção na admissão",
          "criterion": "Verifica se os dados do candidato aprovado podem seguir do recrutamento para o fluxo admissional.",
          "status": "??????+?",
          "note": "Na Flash, os dados do candidato aprovado passam para a admissão digital."
        },
        {
          "label": "Criar treinamentos e trilhas de capacitação",
          "status": "??????+?",
          "note": "Flash permite montar trilhas e segmentar públicos."
        },
        {
          "label": "Acompanhar progresso e conclusão de treinamentos",
          "criterion": "Verifica se a plataforma mostra a evolução dos participantes e quais treinamentos eles concluíram.",
          "status": "??????+?",
          "note": "Flash permite acompanhar progresso, desempenho e indicadores de treinamento."
        },
        {
          "label": "Executar ciclos de avaliação de desempenho",
          "criterion": "Verifica se o RH pode conduzir um ciclo estruturado de avaliação, registrando avaliações ou feedback conforme a solução.",
          "status": "??????+?",
          "note": "Flash documenta avaliações, notas e apoio à escrita de feedback."
        },
        {
          "label": "Aplicar pesquisas de clima e engajamento",
          "criterion": "Verifica se o RH pode aplicar pesquisas estruturadas sobre clima ou engajamento dos colaboradores.",
          "status": "????~?+?",
          "note": "Flash documenta modelos de pesquisa. O iFood RH+ divulga um canal de escuta; confirmar modelo de pesquisa e disponibilidade."
        },
        {
          "label": "Publicar comunicados internos",
          "status": "+?????!?",
          "note": "O Conecta centraliza comunicados e notícias. O FolhaFlash lista Comunicações; validar o escopo de publicação."
        },
        {
          "label": "Realizar ações de reconhecimento de colaboradores",
          "criterion": "Verifica se o RH pode conduzir ações de reconhecimento, como campanhas, elogios ou premiações.",
          "status": "+????++?",
          "note": "Conecta oferece campanhas, elogios e prêmios. Caju Premiações opera incentivos; Flash tem fluxo de reconhecimento e mérito."
        },
        {
          "label": "Oferecer canal de atendimento do RH ao colaborador",
          "criterion": "Verifica se há um canal pelo qual o colaborador pode fazer solicitações ou buscar orientação do próprio RH.",
          "status": "????!???",
          "note": "O iFood divulga atendimento no RH+; confirmar disponibilidade e como os chamados são tratados."
        }
      ],
      "Integrações com RH, folha e benefícios": [
        {
          "label": "Reaproveitar cadastro do RH no sistema de benefícios",
          "criterion": "Verifica se os dados cadastrais do sistema de RH podem ser usados no sistema de benefícios por um fluxo de integração documentado.",
          "status": "!++?!!++",
          "note": "VR RH Digital, APIs Alelo e Flash, e Swile via TOTVS RM ou API. A integração da Ticket Edenred precisa ser confirmada por produto e perfil de acesso."
        },
        {
          "label": "Criar ou enviar pedido de benefícios pelo sistema conectado",
          "criterion": "Verifica se o pedido ou os dados necessários para criá-lo podem ser transmitidos a partir do sistema conectado.",
          "status": "!+~?!!++",
          "note": "VR RH Digital para VR/VA. Alelo envia dados e valores de carga. Flash documenta criação via API; Swile recebe pedidos via TOTVS RM e API."
        },
        {
          "label": "Confirmar pedido e encaminhar pagamento pela integração",
          "criterion": "Verifica se o fluxo integrado alcança a confirmação do pedido e o encaminhamento para pagamento, conforme o produto.",
          "status": "!~??!!+?",
          "note": "VR finaliza o pedido no RH Digital. Flash documenta confirmação e pagamento; FlashCash exige aprovação na plataforma."
        },
        {
          "label": "Consultar status ou resultado da operação pela integração",
          "criterion": "Verifica se o sistema conectado pode consultar o andamento ou receber o resultado da operação enviada.",
          "status": "!?~?!!++",
          "note": "Alelo permite consultar cargas realizadas. Flash e Swile documentam status por API. O TOTVS RM também devolve logs de envio."
        },
        {
          "label": "Corrigir uma pendência pela integração",
          "criterion": "Verifica se é possível agir sobre uma pendência no fluxo integrado, como corrigir dados ou reenviar a operação. O alcance depende das ações que cada integração oferece.",
          "status": "!???!!~!",
          "note": "Flash permite cancelar um depósito. Na Swile, o log ajuda a identificar o retorno; confirmar a correção e o reenvio no sistema de origem."
        }
      ]
    },
    "slug": "sistemas-rh"
  },
  {
    "label": "Despesas corporativas",
    "sourceLabel": "Matriz funcional revisada · Reanálise de Despesas Corporativas · Documentação dos fornecedores, nov–dez de 2026. Na coluna da Ticket Edenred, o recorte é o Empresarial Edenred.",
    "themes": {
      "Cartões e adiantamentos": [
        {
          "label": "Usar cartão corporativo físico",
          "status": "+++??++?",
          "note": "Pluxee Frota fica em Mobilidade. Na Factorial, a integração com iFood é de benefícios. A Swile anunciou despesas e viagens no Brasil; a oferta comercial segue a confirmar."
        },
        {
          "label": "Emitir ou habilitar cartão virtual de despesas",
          "criterion": "Verifica se a solução permite emitir ou habilitar um cartão virtual para gastos corporativos.",
          "status": "!+???++?",
          "note": "VR/VExpenses, Caju e Flash documentam cartão virtual de despesas. No Empresarial Edenred, validar o cartão virtual: a documentação pública do Pagamentos Edenred Virtual trata de outra oferta."
        },
        {
          "label": "Distribuir saldo ou limite para cartões de despesas",
          "criterion": "Verifica se a empresa pode disponibilizar verba ou definir o valor autorizado para uso em um cartão corporativo.",
          "status": "+++??++?",
          "note": "Empresarial Edenred, Alelo, Caju e Flash documentam distribuição de saldo ou recarga. A VExpenses permite ao gestor definir o valor disponível."
        },
        {
          "label": "Solicitar saldo adicional para o cartão",
          "criterion": "Verifica se o colaborador pode solicitar um valor adicional para usar no cartão ou num saldo de despesas já disponibilizado.",
          "status": "++???~+?",
          "note": "Empresarial Edenred, VExpenses e Flash documentam pedidos de saldo. Na Caju, a orientação trata de saldo adicional dentro de um adiantamento."
        },
        {
          "label": "Consultar saldo e movimentações de despesas",
          "criterion": "Verifica se é possível consultar o valor disponível e o histórico de movimentações do cartão ou da verba de despesas.",
          "status": "+++??++?",
          "note": "Considera os dados do cartão ou saldo corporativo de despesas."
        },
        {
          "label": "Bloquear ou desbloquear o cartão",
          "criterion": "Verifica se a empresa ou o portador pode suspender ou restabelecer o uso do cartão pelos canais do produto.",
          "status": "++~???+?",
          "note": "Alelo documenta bloqueio mediante solicitação à emissora. Nos demais casos confirmados, há controles no produto."
        },
        {
          "label": "Solicitar adiantamento antes de realizar a despesa",
          "criterion": "Verifica se o colaborador pode pedir uma verba para um gasto que ainda será realizado. A solicitação de reforço de saldo tem critério próprio.",
          "status": "~+???~~?",
          "note": "VR/VExpenses documenta solicitação específica. Empresarial Edenred e Flash documentam pedido de saldo; na Caju, está documentado o pedido de saldo adicional de um adiantamento."
        },
        {
          "label": "Liberar adiantamento com prazo de uso",
          "criterion": "Verifica se a empresa pode liberar a verba com um período definido para sua utilização.",
          "status": "~+???+~?",
          "note": "VExpenses e Caju têm fluxo de adiantamento. Empresarial Edenred e Flash liberam saldo corporativo; validar a vigência por adiantamento."
        },
        {
          "label": "Recuperar o saldo não usado de um adiantamento",
          "criterion": "Verifica se o valor que sobrou de um adiantamento pode retornar à empresa após o uso ou o fechamento.",
          "status": "?????+??",
          "note": "Na Caju, a empresa pode configurar o retorno do saldo remanescente do adiantamento."
        }
      ],
      "Políticas, limites e permissões": [
        {
          "label": "Definir limite por colaborador ou cartão",
          "criterion": "Verifica se a empresa pode definir o máximo que um colaborador ou cartão pode usar, por limite de uso ou por verba disponível.",
          "status": "+++??++?",
          "note": "A regra pode operar por limite de uso, por valor disponibilizado ou por vencimento do saldo."
        },
        {
          "label": "Definir teto por categoria de despesa",
          "criterion": "Verifica se a empresa pode estabelecer um valor máximo de gasto para uma categoria de despesa.",
          "status": "~+???++?",
          "note": "Empresarial Edenred documenta categorias de lojas e limites periódicos. VExpenses e Flash documentam tetos por categoria. Na Caju, a regra depende da modalidade ou do plano."
        },
        {
          "label": "Restringir compras por dias ou horários",
          "criterion": "Verifica se a empresa pode definir os dias ou horários em que as compras são permitidas.",
          "status": "++???!~?",
          "note": "Empresarial Edenred e VExpenses documentam dias e horários. Flash documenta dias da semana. Na Caju, está documentada a validade do adiantamento."
        },
        {
          "label": "Aplicar política por equipe ou centro de custo",
          "criterion": "Verifica se uma política de gastos pode ser aplicada a uma equipe ou centro de custo específico.",
          "status": "~+???~+?",
          "note": "Empresarial Edenred documenta verba por departamento. Caju permite definir regras e centro de custo no adiantamento. VExpenses e Flash documentam contexto ou público da política."
        },
        {
          "label": "Definir permissões para administrar recursos e aprovar gastos",
          "criterion": "Verifica se a empresa pode atribuir permissões para administrar verbas ou aprovar gastos conforme o perfil do usuário.",
          "status": "++!??++?",
          "note": "Considera perfis de administração ou aprovação. Na Alelo, confirmar a granularidade dos perfis no portal do cartão."
        },
        {
          "label": "Bloquear compra fora da política na autorização",
          "criterion": "Verifica se a política impede que uma compra incompatível seja autorizada no momento do pagamento.",
          "status": "+-!??+!?",
          "note": "Na VExpenses, a política de despesas é verificada após a compra. A política do cartão tem controles próprios. Caju documenta bloqueio por categoria em plano pago. Validar o alcance das regras na Alelo e na Flash."
        },
        {
          "label": "Sinalizar despesa fora da política na prestação de contas",
          "criterion": "Verifica se a solução aponta uma violação da política ao registrar ou revisar uma despesa na prestação de contas.",
          "status": "?+???!+?",
          "note": "VR/VExpenses e Flash mostram a violação após o lançamento. Na Flash, a orientação de reembolso especifica o aviso no fluxo web."
        },
        {
          "label": "Disponibilizar a política de gastos para consulta do colaborador",
          "criterion": "Verifica se o colaborador consegue consultar a política de gastos aplicável pela solução.",
          "status": "?+??????",
          "note": "VExpenses permite publicar o PDF de política para consulta dos usuários."
        },
        {
          "label": "Exigir comprovante na prestação de contas",
          "criterion": "Verifica se a empresa pode configurar o envio do comprovante como requisito da prestação de contas.",
          "status": "?+???++?",
          "note": "Caju documenta exigência de comprovante em adiantamentos no plano pago. VExpenses e Flash documentam condições nas políticas ou no fluxo."
        }
      ],
      "Comprovantes e prestação de contas": [
        {
          "label": "Registrar e enviar a prestação de contas pelo aplicativo",
          "criterion": "Verifica se o colaborador pode registrar e enviar pelo aplicativo a prestação de contas de um gasto corporativo.",
          "status": "++???++?",
          "note": "A capacidade é de prestação de contas de gasto corporativo no celular."
        },
        {
          "label": "Fotografar ou anexar o comprovante",
          "criterion": "Verifica se o colaborador pode fotografar ou anexar um documento para comprovar o gasto.",
          "status": "++???++?",
          "note": "Considera o anexo no fluxo de comprovação da despesa."
        },
        {
          "label": "Vincular comprovante à transação do cartão",
          "criterion": "Verifica se é possível associar o documento à transação específica do cartão na prestação de contas.",
          "status": "!+???++?",
          "note": "Caju e Flash anexam comprovante à transação. VExpenses documenta vínculo com a transação da fatura. Empresarial Edenred documenta anexos ao relatório; validar vínculo individual."
        },
        {
          "label": "Classificar a despesa por categoria",
          "criterion": "Verifica se é possível classificar um gasto já registrado em uma categoria de despesa.",
          "status": "!+???++?",
          "note": "A categorização compara o lançamento da despesa. As categorias autorizadas para pagar com o cartão têm critério próprio."
        },
        {
          "label": "Extrair dados do comprovante por leitura automática",
          "criterion": "Verifica se a solução lê automaticamente o comprovante para identificar dados da compra.",
          "status": "?+???++?",
          "note": "VExpenses usa Intelliscan. Caju divulga leitura inteligente. Flash documenta leitura de comprovante na prestação de contas por WhatsApp."
        },
        {
          "label": "Preencher valor e data automaticamente no lançamento",
          "criterion": "Verifica se os campos de valor e data do lançamento são preenchidos automaticamente, conforme o fluxo oferecido.",
          "status": "?+???!~?",
          "note": "VExpenses documenta preenchimento no Intelliscan. Flash documenta leitura e conferência desses dados no WhatsApp. Na Caju, confirmar quais campos são preenchidos."
        },
        {
          "label": "Alertar sobre divergência entre comprovante e transação",
          "criterion": "Verifica se a solução aponta diferenças entre os dados do comprovante e os da transação, como valor, data ou estabelecimento.",
          "status": "?????!+?",
          "note": "Flash mostra divergência de valor, data ou estabelecimento no WhatsApp. Na Caju, confirmar se a leitura inteligente aciona alerta de divergência."
        },
        {
          "label": "Prestar contas de compra do cartão pelo WhatsApp",
          "criterion": "Verifica se o colaborador pode enviar o comprovante e concluir pelo WhatsApp a prestação de contas de uma compra do cartão.",
          "status": "??????+?",
          "note": "Flash documenta notificação, envio de comprovante e confirmação da prestação pelo WhatsApp."
        }
      ],
      "Aprovação e auditoria": [
        {
          "label": "Aprovar ou reprovar a prestação de contas",
          "criterion": "Verifica se o responsável pode aceitar ou rejeitar uma despesa apresentada na prestação de contas.",
          "status": "++???++?",
          "note": "Aprovação documentada dos gastos reportados. A solicitação de reembolso tem critério próprio."
        },
        {
          "label": "Configurar múltiplos níveis de aprovação",
          "criterion": "Verifica se a empresa pode definir mais de uma etapa ou alçada de aprovação para despesas.",
          "status": "!+???!+?",
          "note": "Flash documenta fluxos personalizados no plano Gestão Completa. VExpenses permite selecionar aprovadores e configurar níveis; validar o detalhe no Empresarial Edenred e na Caju."
        },
        {
          "label": "Encaminhar aprovação conforme valor da despesa",
          "criterion": "Verifica se o valor do gasto pode determinar para qual aprovador ou etapa a despesa é encaminhada.",
          "status": "!!???!+?",
          "note": "Flash documenta gatilhos na configuração da política do plano completo. Validar a regra específica nos outros produtos com fluxo de aprovação."
        },
        {
          "label": "Encaminhar aprovação conforme categoria ou centro de custo",
          "criterion": "Verifica se a categoria da despesa ou o centro de custo pode determinar a etapa ou pessoa responsável pela aprovação.",
          "status": "!!???!+?",
          "note": "Flash permite usar contexto da política e responsável do centro de custo. Validar a regra exata no Empresarial Edenred, na VExpenses e na Caju."
        },
        {
          "label": "Devolver a despesa para correção e novo envio",
          "criterion": "Verifica se o colaborador pode receber a despesa de volta, ajustar o lançamento e encaminhá-lo novamente para aprovação.",
          "status": "!+???!+?",
          "note": "Flash tem ação de solicitar revisão. VExpenses documenta correção e novo envio após reprovação, conforme o fluxo."
        },
        {
          "label": "Notificar o aprovador sobre pendências",
          "criterion": "Verifica se o aprovador pode receber um aviso sobre despesas que aguardam sua ação.",
          "status": "!+???!+?",
          "note": "Flash documenta notificação na plataforma e por WhatsApp. Na VExpenses, o fluxo prevê alertas conforme configuração."
        },
        {
          "label": "Sinalizar possível duplicidade de despesa ou comprovante",
          "criterion": "Verifica se a solução sinaliza que um lançamento ou comprovante pode ter sido apresentado mais de uma vez.",
          "status": "?+???!+?",
          "note": "O Hórus da VExpenses é um recurso adicional para comprovantes fiscais. A Flash descreve alerta de potencial duplicidade quando habilitado."
        },
        {
          "label": "Sinalizar itens restritos dentro da nota fiscal",
          "criterion": "Verifica se a solução analisa itens individuais do comprovante e sinaliza aqueles que a política da empresa restringe.",
          "status": "?+????+?",
          "note": "O Hórus da VExpenses documenta leitura por item e tags restritivas. A Flash permite configurar a identificação de itens pessoais na política."
        },
        {
          "label": "Consultar histórico de aprovação de uma despesa",
          "criterion": "Verifica se é possível consultar o histórico de etapas, decisões ou ações de aprovação de uma despesa.",
          "status": "!+???!+?",
          "note": "VExpenses documenta linha do tempo. Flash registra o status e as ações de aprovação; validar a extensão do histórico no Empresarial Edenred e na Caju."
        }
      ],
      "Reembolsos e pagamentos": [
        {
          "label": "Solicitar reembolso de despesa paga com recursos próprios",
          "criterion": "Verifica se o colaborador pode registrar um gasto que pagou e pedir que a empresa devolva o valor.",
          "status": "!+???++?",
          "note": "A documentação do Empresarial Edenred descreve um fluxo para evitar o adiantamento pelo colaborador; na matriz há registros divergentes de reembolso."
        },
        {
          "label": "Aprovar pedido de reembolso",
          "criterion": "Verifica se um responsável pode aprovar a solicitação de restituição de um gasto pago pelo colaborador.",
          "status": "!+???++?",
          "note": "O critério exige um fluxo de gasto pago pelo colaborador."
        },
        {
          "label": "Acompanhar o status da solicitação de reembolso",
          "criterion": "Verifica se é possível consultar em que etapa está a solicitação de reembolso, como em análise, aprovada ou paga.",
          "status": "!+???~+?",
          "note": "Caju mostra aprovação e crédito no aplicativo. Confirmar a visibilidade de todas as etapas para o colaborador."
        },
        {
          "label": "Efetuar o reembolso do colaborador pela solução",
          "criterion": "Verifica se o pagamento ao colaborador é executado pelo fluxo da solução. A confirmação de um pagamento já realizado tem critério próprio.",
          "status": "!-???+-?",
          "note": "Caju documenta pagamento via Conta Caju ou banco da empresa. Na VExpenses e na Flash, a empresa efetua o pagamento fora da plataforma de despesas."
        },
        {
          "label": "Efetuar pagamentos de reembolso em lote",
          "criterion": "Verifica se vários reembolsos podem ser pagos em uma operação pela solução.",
          "status": "!-???+-?",
          "note": "Caju documenta pagamento em massa desde o Plano Essencial. VExpenses permite confirmar pagamentos já feitos em lote. Flash orienta pagar externamente."
        },
        {
          "label": "Registrar ou receber a confirmação do pagamento do reembolso",
          "criterion": "Verifica se a solução registra o pagamento já realizado, por confirmação manual ou retorno de um sistema integrado.",
          "status": "!+???++?",
          "note": "VExpenses registra manualmente ou recebe do ERP. Caju registra no fluxo de pagamento. Flash permite marcar como reembolsado."
        }
      ],
      "Fechamento, conciliação e integração contábil": [
        {
          "label": "Consultar gastos por área ou centro de custo",
          "criterion": "Verifica se a empresa consegue consultar gastos agrupados por área ou centro de custo.",
          "status": "~++??++?",
          "note": "Empresarial Edenred documenta relatórios e controle de saldos por departamento. Caju documenta monitoramento de gastos por centro de custo ou departamento."
        },
        {
          "label": "Exportar relatórios ou dados de despesas",
          "criterion": "Verifica se é possível extrair os dados ou relatórios de despesas para uso fora da plataforma.",
          "status": "++!??~+?",
          "note": "Alelo documenta relatórios no portal; confirmar formatos de exportação. Caju documenta exportação do extrato de créditos."
        },
        {
          "label": "Conciliar a prestação de contas com a fatura do cartão",
          "criterion": "Verifica se a solução associa os gastos comprovados às transações correspondentes da fatura do cartão.",
          "status": "?+????~?",
          "note": "VExpenses concilia com a fatura enviada pelo banco. Flash documenta vínculo de compra com prestação de contas."
        },
        {
          "label": "Conciliar reserva de viagem com despesa e pagamento",
          "criterion": "Verifica se a solução permite relacionar dados da reserva de viagem, da despesa registrada e do pagamento correspondente.",
          "status": "?+??????",
          "note": "O módulo de viagens da VExpenses reúne dados da reserva, do pagamento e da despesa."
        },
        {
          "label": "Enviar despesas aprovadas diretamente ao ERP",
          "criterion": "Verifica se a solução pode enviar despesas já aprovadas ao sistema de gestão empresarial por integração.",
          "status": "!+???!+?",
          "note": "VExpenses e Flash documentam envio ao Omie. Na Flash, requer plano compatível e o envio ocorre em lotes de até 24 horas. Na Caju e no Empresarial Edenred, confirmar sistema e operação coberta."
        },
        {
          "label": "Receber do ERP a confirmação de pagamento",
          "criterion": "Verifica se o ERP pode devolver à plataforma de despesas o status de um pagamento efetuado.",
          "status": "!+???!!?",
          "note": "VExpenses documenta retorno via Omie ou Conta Azul. Na Flash, a integração consultada comprova envio de despesas aprovadas; validar eventual retorno."
        },
        {
          "label": "Corrigir e reenviar um lançamento rejeitado pelo ERP",
          "criterion": "Verifica se é possível ajustar os dados de um lançamento rejeitado pelo ERP e enviá-lo novamente.",
          "status": "!+???!+?",
          "note": "VExpenses documenta reenvio. Flash documenta correção de dados da despesa e reenvio em cenários de rejeição no Omie."
        },
        {
          "label": "Comparar orçamento com despesas realizadas",
          "criterion": "Verifica se a empresa consegue comparar a verba planejada com o gasto efetivo no mesmo recorte, como período ou centro de custo.",
          "status": "!!???!!?",
          "note": "A matriz traz registros positivos ou parciais. A documentação consultada confirma rotinas relacionadas, como limites e relatórios; validar a comparação lado a lado."
        }
      ]
    },
    "slug": "despesas",
    "companyLabels": [
      "Ticket Edenred",
      "VR / VExpenses"
    ]
  }
];
