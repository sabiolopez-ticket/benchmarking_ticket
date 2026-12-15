const portfolioData = {
  "families": {
    "Benefícios": {
      "BEN01": "Alimentação e refeição",
      "BEN02": "Multibenefícios",
      "BEN03": "Premiação"
    },
    "Despesas": {
      "DES01": "Pagamentos",
      "DES02": "Gestão de despesas",
      "DES03": "Reembolsos",
      "DES04": "Viagens"
    },
    "Mobilidade": {
      "MOB01": "Vale-transporte",
      "MOB02": "Mobilidade flexível",
      "MOB03": "Abastecimento",
      "MOB04": "Frota"
    },
    "Sistemas de RH": {
      "RH01": "ATS",
      "RH02": "Admissão",
      "RH03": "Administração de pessoal",
      "RH04": "Folha salarial",
      "RH05": "Ponto",
      "RH06": "Desempenho"
    }
  },
  "companies": [
    {
      "name": "Ticket Edenred",
      "group": "Incumbente",
      "blocks": {
        "Benefícios": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "BEN01": {
              "identified": true,
              "offer": "Ticket Alimentação/Restaurante",
              "caveat": null
            },
            "BEN02": {
              "identified": true,
              "offer": "Ticket Multi/Flex",
              "caveat": null
            },
            "BEN03": {
              "identified": true,
              "offer": "Presente Perfeito/Duo",
              "caveat": null
            }
          },
          "origin": "Da marca",
          "context": "O Portal Ticket documenta pedido em tela, arquivo e consulta de status. Falta confirmar a sequência conectada de cadastro, pedido e retorno por integração.",
          "sources": [
            {
              "label": "Portal Ticket documenta pedido em tela, arquivo e consulta de status"
            }
          ]
        },
        "Despesas": {
          "autonomy": 4,
          "integration": 1,
          "status": "Preliminar",
          "families": {
            "DES01": {
              "identified": true,
              "offer": "Empresarial Edenred",
              "caveat": null
            },
            "DES02": {
              "identified": true,
              "offer": "Empresarial Edenred",
              "caveat": null
            },
            "DES03": {
              "identified": true,
              "offer": "Empresarial Edenred",
              "caveat": null
            },
            "DES04": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Do grupo",
          "context": "Demonstrar pagamento de reembolso e o que segue ao ERP para conciliação ou fechamento.",
          "sources": [
            {
              "label": "Análise de despesas"
            }
          ]
        },
        "Mobilidade": {
          "autonomy": 4,
          "integration": 1.5,
          "status": "Preliminar",
          "families": {
            "MOB01": {
              "identified": true,
              "offer": "Ticket Transporte",
              "caveat": null
            },
            "MOB02": {
              "identified": true,
              "offer": "Saldo Mobilidade",
              "caveat": null
            },
            "MOB03": {
              "identified": true,
              "offer": "Ticket Log",
              "caveat": null
            },
            "MOB04": {
              "identified": true,
              "offer": "Ticket Log/GoHub",
              "caveat": null
            }
          },
          "origin": "Da marca + aquisição em VT + oferta do grupo em frota",
          "context": "Verificar status individual da carga e tratativa da pendência em duas operadoras. Confirmar o fluxo entre os produtos do grupo.",
          "sources": [
            {
              "label": "Análise de mobilidade e frota"
            },
            {
              "label": "análise de vale-transporte"
            }
          ]
        },
        "Sistemas de RH": {
          "autonomy": 1,
          "integration": 2,
          "status": "Preliminar",
          "families": {
            "RH01": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH02": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH03": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH04": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH05": {
              "identified": true,
              "offer": "Oitchau/DIMEP",
              "caveat": null
            },
            "RH06": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Da marca + parceria para ponto",
          "context": "Demonstrar se dados de colaboradores e ocorrências passam do portal ao parceiro e voltam ao RH.",
          "sources": [
            {
              "label": "Análise de sistemas de RH"
            }
          ]
        }
      }
    },
    {
      "name": "Alelo",
      "group": "Incumbente",
      "blocks": {
        "Benefícios": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "BEN01": {
              "identified": true,
              "offer": "Alelo Alimentação/Refeição",
              "caveat": null
            },
            "BEN02": {
              "identified": true,
              "offer": "Alelo Multi/Tudo/Pod",
              "caveat": null
            },
            "BEN03": {
              "identified": true,
              "offer": "Alelo Premiação",
              "caveat": null
            }
          },
          "origin": "Da marca",
          "context": "A API documenta beneficiários e valores de carga. Falta confirmar acompanhamento de ponta a ponta no recorte.",
          "sources": []
        },
        "Despesas": {
          "autonomy": 4,
          "integration": 1,
          "status": "Preliminar",
          "families": {
            "DES01": {
              "identified": true,
              "offer": "Alelo Despesas",
              "caveat": null
            },
            "DES02": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "DES03": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "DES04": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Da marca, com emissão pelo grupo",
          "context": "Verificar se comprovantes, aprovação e dados de fechamento transitam pelo produto.",
          "sources": [
            {
              "label": "Análise de despesas"
            }
          ]
        },
        "Mobilidade": {
          "autonomy": 4,
          "integration": 2,
          "status": "Preliminar",
          "families": {
            "MOB01": {
              "identified": true,
              "offer": "Alelo Gestão VT",
              "caveat": null
            },
            "MOB02": {
              "identified": true,
              "offer": "Categoria Mobilidade",
              "caveat": null
            },
            "MOB03": {
              "identified": false,
              "offer": null,
              "caveat": "Veloe Go: vínculo atual a confirmar"
            },
            "MOB04": {
              "identified": false,
              "offer": null,
              "caveat": "Veloe Go: vínculo atual a confirmar"
            }
          },
          "origin": "Portfólio da marca",
          "context": "Verificar retorno por colaborador no VT e compartilhamento de dados nos fluxos de frota.",
          "sources": [
            {
              "label": "Análise de mobilidade e frota"
            },
            {
              "label": "análise de vale-transporte"
            }
          ]
        },
        "Sistemas de RH": {
          "autonomy": null,
          "integration": null,
          "status": "Pendente",
          "families": {
            "RH01": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH02": {
              "identified": false,
              "offer": null,
              "caveat": "Plataforma em avaliação"
            },
            "RH03": {
              "identified": false,
              "offer": null,
              "caveat": "Plataforma em avaliação"
            },
            "RH04": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH05": {
              "identified": false,
              "offer": null,
              "caveat": "Plataforma em avaliação"
            },
            "RH06": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Em avaliação",
          "context": "Confirmar produto em operação antes de testar passagem de dados.",
          "sources": [
            {
              "label": "Análise de sistemas de RH"
            }
          ]
        }
      }
    },
    {
      "name": "VR",
      "group": "Incumbente",
      "blocks": {
        "Benefícios": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "BEN01": {
              "identified": true,
              "offer": "VR Alimentação/Refeição",
              "caveat": null
            },
            "BEN02": {
              "identified": true,
              "offer": "VR Multi",
              "caveat": null
            },
            "BEN03": {
              "identified": true,
              "offer": "VR Premiação",
              "caveat": null
            }
          },
          "origin": "Da marca",
          "context": "A sincronização do cadastro para o pedido de benefícios está documentada. Falta confirmar o retorno do status no fluxo conectado.",
          "sources": [
            {
              "label": "sincronização do cadastro para o pedido de benefícios"
            }
          ]
        },
        "Despesas": {
          "autonomy": 4,
          "integration": 2,
          "status": "Preliminar",
          "families": {
            "DES01": {
              "identified": true,
              "offer": "VExpenses",
              "caveat": null
            },
            "DES02": {
              "identified": true,
              "offer": "VExpenses",
              "caveat": null
            },
            "DES03": {
              "identified": true,
              "offer": "VExpenses",
              "caveat": null
            },
            "DES04": {
              "identified": true,
              "offer": "VExpenses",
              "caveat": null
            }
          },
          "origin": "Aquisição · plataforma do grupo",
          "context": "A integração com Omie envia despesas aprovadas e devolve a confirmação registrada no ERP.",
          "sources": [
            {
              "label": "Análise de despesas"
            },
            {
              "label": "Envio ao Omie"
            },
            {
              "label": "retorno da confirmação"
            }
          ]
        },
        "Mobilidade": {
          "autonomy": 4,
          "integration": 1.6666666666666667,
          "status": "Preliminar",
          "families": {
            "MOB01": {
              "identified": true,
              "offer": "VR Transporte",
              "caveat": null
            },
            "MOB02": {
              "identified": true,
              "offer": "VR Mobilidade",
              "caveat": null
            },
            "MOB03": {
              "identified": true,
              "offer": "VExpenses combustível",
              "caveat": null
            },
            "MOB04": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Da marca + aquisição em abastecimento",
          "context": "O pedido de VT tem pendências e devoluções documentadas. Verificar crédito efetivo por pessoa e ligação entre despesas e frota.",
          "sources": [
            {
              "label": "Análise de mobilidade e frota"
            },
            {
              "label": "análise de vale-transporte"
            }
          ]
        },
        "Sistemas de RH": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "RH01": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH02": {
              "identified": true,
              "offer": "RH Digital",
              "caveat": null
            },
            "RH03": {
              "identified": true,
              "offer": "RH Digital",
              "caveat": null
            },
            "RH04": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH05": {
              "identified": true,
              "offer": "Pontomais",
              "caveat": null
            },
            "RH06": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Aquisição incorporada",
          "context": "Cadastro pode alimentar o pedido de benefícios. Falta confirmar como o RH acompanha o retorno no fluxo conectado.",
          "sources": [
            {
              "label": "Análise de sistemas de RH"
            },
            {
              "label": "Integração de ponto e admissão"
            }
          ]
        }
      }
    },
    {
      "name": "Pluxee",
      "group": "Incumbente",
      "blocks": {
        "Benefícios": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "BEN01": {
              "identified": true,
              "offer": "Pluxee Alimentação/Refeição",
              "caveat": null
            },
            "BEN02": {
              "identified": true,
              "offer": "Pluxee Multi",
              "caveat": null
            },
            "BEN03": {
              "identified": true,
              "offer": "Pluxee Gift",
              "caveat": null
            }
          },
          "origin": "Da marca",
          "context": "As fontes revisadas ainda deixam em aberto quais etapas de benefícios se conectam a sistemas externos e com qual retorno.",
          "sources": []
        },
        "Despesas": {
          "autonomy": null,
          "integration": null,
          "status": "Pendente",
          "families": {
            "DES01": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "DES02": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "DES03": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "DES04": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Oferta vigente a confirmar",
          "context": "A avaliação dos fluxos depende de confirmar a oferta comercial.",
          "sources": [
            {
              "label": "Análise de despesas"
            }
          ]
        },
        "Mobilidade": {
          "autonomy": 4,
          "integration": 1.5,
          "status": "Preliminar",
          "families": {
            "MOB01": {
              "identified": true,
              "offer": "Pluxee VT",
              "caveat": null
            },
            "MOB02": {
              "identified": true,
              "offer": "Pluxee Multi",
              "caveat": null
            },
            "MOB03": {
              "identified": true,
              "offer": "Pluxee Frota",
              "caveat": null
            },
            "MOB04": {
              "identified": true,
              "offer": "Pluxee Frota",
              "caveat": null
            }
          },
          "origin": "Da marca",
          "context": "A plataforma documenta consulta por colaborador e status de processamento. Validar confirmação no bilhete e conexão entre produtos.",
          "sources": [
            {
              "label": "Análise de mobilidade e frota"
            },
            {
              "label": "análise de vale-transporte"
            },
            {
              "label": "Status de compra de VT"
            }
          ]
        },
        "Sistemas de RH": {
          "autonomy": 1,
          "integration": 1,
          "status": "Preliminar",
          "families": {
            "RH01": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH02": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH03": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH04": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH05": {
              "identified": true,
              "offer": "Pontotel",
              "caveat": null
            },
            "RH06": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Parceria",
          "context": "Verificar reaproveitamento de cadastro e retorno de eventos para folha ou ERP.",
          "sources": [
            {
              "label": "Análise de sistemas de RH"
            }
          ]
        }
      }
    },
    {
      "name": "Caju",
      "group": "Insurgente",
      "blocks": {
        "Benefícios": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "BEN01": {
              "identified": true,
              "offer": "Alimentação/Refeição",
              "caveat": null
            },
            "BEN02": {
              "identified": true,
              "offer": "Caju Multi",
              "caveat": null
            },
            "BEN03": {
              "identified": true,
              "offer": "Caju Premiações",
              "caveat": null
            }
          },
          "origin": "Da marca",
          "context": "O portal documenta status de pagamento por colaborador. A matriz registra integração, mas falta comprovar se cadastro, pedido e retorno estão conectados em um fluxo.",
          "sources": [
            {
              "label": "status de pagamento por colaborador"
            }
          ]
        },
        "Despesas": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "DES01": {
              "identified": true,
              "offer": "Caju Despesas",
              "caveat": null
            },
            "DES02": {
              "identified": true,
              "offer": "Caju Despesas",
              "caveat": null
            },
            "DES03": {
              "identified": true,
              "offer": "Caju Despesas",
              "caveat": null
            },
            "DES04": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Da marca",
          "context": "A matriz registra ERP. Falta comprovar objeto, ação e retorno no fechamento.",
          "sources": [
            {
              "label": "Análise de despesas"
            },
            {
              "label": "Escopo do Caju Despesas"
            }
          ]
        },
        "Mobilidade": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "MOB01": {
              "identified": true,
              "offer": "VT saldo dedicado",
              "caveat": null
            },
            "MOB02": {
              "identified": true,
              "offer": "Caju Mobilidade",
              "caveat": null
            },
            "MOB03": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "MOB04": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Da marca",
          "context": "Verificar a recarga em duas praças e distinguir saldo depositado, crédito no bilhete e atendimento em caso de falha.",
          "sources": [
            {
              "label": "Análise de mobilidade e frota"
            },
            {
              "label": "análise de vale-transporte"
            }
          ]
        },
        "Sistemas de RH": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "RH01": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH02": {
              "identified": true,
              "offer": "Caju Pessoas",
              "caveat": null
            },
            "RH03": {
              "identified": true,
              "offer": "Caju Pessoas",
              "caveat": null
            },
            "RH04": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH05": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH06": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Da marca + parceria para assinatura digital",
          "context": "Validar onde admissão atualiza cadastro e quais informações retornam da assinatura ou da folha.",
          "sources": [
            {
              "label": "Análise de sistemas de RH"
            }
          ]
        }
      }
    },
    {
      "name": "Flash",
      "group": "Insurgente",
      "blocks": {
        "Benefícios": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "BEN01": {
              "identified": true,
              "offer": "Alimentação/Refeição",
              "caveat": null
            },
            "BEN02": {
              "identified": true,
              "offer": "Flash Multi",
              "caveat": null
            },
            "BEN03": {
              "identified": true,
              "offer": "Flash Premiação",
              "caveat": null
            }
          },
          "origin": "Da marca",
          "context": "A API de benefícios documenta criação de pedido, inclusão de itens, confirmação, pagamento e acompanhamento.",
          "sources": []
        },
        "Despesas": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "DES01": {
              "identified": true,
              "offer": "Flash Despesas",
              "caveat": null
            },
            "DES02": {
              "identified": true,
              "offer": "Flash Despesas",
              "caveat": null
            },
            "DES03": {
              "identified": true,
              "offer": "Flash Despesas",
              "caveat": null
            },
            "DES04": {
              "identified": true,
              "offer": "Flash Viagens",
              "caveat": null
            }
          },
          "origin": "Da marca",
          "context": "Omie recebe relatórios de reembolso aprovados e prestações de contas. Confirmar retorno de pagamento para fechar o nível.",
          "sources": [
            {
              "label": "Análise de despesas"
            },
            {
              "label": "Escopo da integração com Omie"
            }
          ]
        },
        "Mobilidade": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "MOB01": {
              "identified": true,
              "offer": "Flash VT saldo dedicado",
              "caveat": null
            },
            "MOB02": {
              "identified": true,
              "offer": "Flash Mobilidade",
              "caveat": null
            },
            "MOB03": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "MOB04": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Da marca",
          "context": "Recarga Inteligente usa o saldo da carteira para calcular complemento. Verificar crédito no bilhete e separar alerta de bloqueio de frota.",
          "sources": [
            {
              "label": "Análise de mobilidade e frota"
            },
            {
              "label": "análise de vale-transporte"
            },
            {
              "label": "Recarga Inteligente"
            }
          ]
        },
        "Sistemas de RH": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "RH01": {
              "identified": true,
              "offer": "Flash ATS",
              "caveat": null
            },
            "RH02": {
              "identified": true,
              "offer": "Fluxo de Pessoas",
              "caveat": null
            },
            "RH03": {
              "identified": true,
              "offer": "Flash Pessoas",
              "caveat": null
            },
            "RH04": {
              "identified": false,
              "offer": null,
              "caveat": "FolhaCerta não comprova folha salarial"
            },
            "RH05": {
              "identified": true,
              "offer": "FolhaCerta",
              "caveat": null
            },
            "RH06": {
              "identified": true,
              "offer": "Performance/Treinamentos",
              "caveat": null
            }
          },
          "origin": "Da marca + aquisição em ponto e jornada",
          "context": "Demonstrar o que é reaproveitado entre módulos e se existe retorno do evento para a folha.",
          "sources": [
            {
              "label": "Análise de sistemas de RH"
            }
          ]
        }
      }
    },
    {
      "name": "iFood Benefícios",
      "group": "Insurgente",
      "blocks": {
        "Benefícios": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "BEN01": {
              "identified": true,
              "offer": "VA/VR",
              "caveat": null
            },
            "BEN02": {
              "identified": true,
              "offer": "Cartão iFood",
              "caveat": null
            },
            "BEN03": {
              "identified": true,
              "offer": "Saldo Livre",
              "caveat": null
            }
          },
          "origin": "Da marca",
          "context": "A documentação pública do iFood descreve cadastro, recargas e consultas financeiras por API. Falta confirmar vínculo entre o retorno de status e a recarga no mesmo fluxo e em quais condições de acesso.",
          "sources": [
            {
              "label": "documentação pública do iFood"
            }
          ]
        },
        "Despesas": {
          "autonomy": null,
          "integration": null,
          "status": "Pendente",
          "families": {
            "DES01": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "DES02": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "DES03": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "DES04": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Parceria divulgada · vigência a confirmar",
          "context": "Demonstrar se há transferência de dados entre as plataformas ou apenas encaminhamento comercial.",
          "sources": [
            {
              "label": "Análise de despesas"
            },
            {
              "label": "Catálogo de parceiros: Espresso em despesas"
            }
          ]
        },
        "Mobilidade": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "MOB01": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "MOB02": {
              "identified": true,
              "offer": "Saldo Mobilidade",
              "caveat": null
            },
            "MOB03": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "MOB04": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Da marca",
          "context": "Verificar pedido do RH, crédito na operadora e retorno de status em cada modalidade ofertada.",
          "sources": [
            {
              "label": "Análise de mobilidade e frota"
            },
            {
              "label": "análise de vale-transporte"
            },
            {
              "label": "Catálogo de parceiros: Beneo em VT"
            }
          ]
        },
        "Sistemas de RH": {
          "autonomy": null,
          "integration": null,
          "status": "Pendente",
          "families": {
            "RH01": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH02": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH03": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH04": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH05": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH06": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Oferta divulgada · contratação a confirmar",
          "context": "A integração de benefícios recebe avaliação na frente Benefícios. Verificar fluxo próprio de RH antes de classificar.",
          "sources": [
            {
              "label": "Análise de sistemas de RH"
            },
            {
              "label": "Catálogo de parceiros: Factorial em RH"
            }
          ]
        }
      }
    },
    {
      "name": "Swile",
      "group": "Insurgente",
      "blocks": {
        "Benefícios": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "BEN01": {
              "identified": true,
              "offer": "Carteiras VA/VR",
              "caveat": null
            },
            "BEN02": {
              "identified": true,
              "offer": "Cartão Swile",
              "caveat": null
            },
            "BEN03": {
              "identified": true,
              "offer": "Incentivos",
              "caveat": null
            }
          },
          "origin": "Da marca",
          "context": "A Corporate API documenta cadastro, pedidos, pagamentos e consulta a estados de crédito. A condição de acesso depende do fluxo contratado.",
          "sources": []
        },
        "Despesas": {
          "autonomy": null,
          "integration": null,
          "status": "Pendente",
          "families": {
            "DES01": {
              "identified": false,
              "offer": null,
              "caveat": "Expansão anunciada; disponibilidade a verificar"
            },
            "DES02": {
              "identified": false,
              "offer": null,
              "caveat": "Expansão anunciada; disponibilidade a verificar"
            },
            "DES03": {
              "identified": false,
              "offer": null,
              "caveat": "Expansão anunciada; disponibilidade a verificar"
            },
            "DES04": {
              "identified": false,
              "offer": null,
              "caveat": "Expansão anunciada; disponibilidade a verificar"
            }
          },
          "origin": "Prova de conceito no Brasil",
          "context": "Confirmar lançamento e fluxo em produção antes de comparar integração.",
          "sources": [
            {
              "label": "Análise de despesas"
            }
          ]
        },
        "Mobilidade": {
          "autonomy": 4,
          "integration": 3,
          "status": "Preliminar",
          "families": {
            "MOB01": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "MOB02": {
              "identified": true,
              "offer": "Vale Mobilidade",
              "caveat": null
            },
            "MOB03": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "MOB04": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Da marca",
          "context": "Acompanhar saldo na carteira e crédito no bilhete como etapas distintas. O retorno ao RH ainda precisa de evidência.",
          "sources": [
            {
              "label": "Análise de mobilidade e frota"
            },
            {
              "label": "análise de vale-transporte"
            }
          ]
        },
        "Sistemas de RH": {
          "autonomy": null,
          "integration": null,
          "status": "Pendente",
          "families": {
            "RH01": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH02": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH03": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH04": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH05": {
              "identified": false,
              "offer": null,
              "caveat": null
            },
            "RH06": {
              "identified": false,
              "offer": null,
              "caveat": null
            }
          },
          "origin": "Integração com sistemas externos",
          "context": "As tarefas de integração documentadas entram na avaliação de Benefícios.",
          "sources": [
            {
              "label": "Análise de sistemas de RH"
            }
          ]
        }
      }
    }
  ]
};
