/*
 * Dados demonstrativos do Protótipo 3 (Automação de Planilhas e Relatórios).
 * Arquivo gerado automaticamente por prototipos/gerar_demos_estaticas.py.
 */
window.DADOS_DEMO_PLANILHAS = {
  "cabecalhos": [
    "codigo_pedido",
    "data_pedido",
    "cliente",
    "categoria",
    "unidade",
    "valor",
    "status_nf",
    "status_entrega"
  ],
  "kpis": {
    "planilhas_lidas": 3,
    "registros_brutos": 13,
    "registros_consolidados": 11,
    "duplicados_removidos": 2,
    "total_alertas": 10,
    "alertas_alta": 4,
    "faturamento_total": 40961.25,
    "ticket_medio": 4096.12
  },
  "entradas": [
    {
      "arquivo": "vendas_semana_filial_mg.xlsx",
      "rotulo": "Filial MG",
      "total_linhas": 4,
      "linhas": [
        {
          "linha_excel": 2,
          "codigo_pedido": "PED-2026-201",
          "data_pedido": "23/11/2026",
          "cliente": "Clínica Vida Plena",
          "categoria": "Equipamentos",
          "unidade": "Filial MG",
          "valor_bruto": "7400.00",
          "status_nf": "Emitida",
          "status_entrega": "Entregue",
          "flags": []
        },
        {
          "linha_excel": 3,
          "codigo_pedido": "PED-2026-202",
          "data_pedido": "24/11/2026",
          "cliente": "metalúrgica passo firme",
          "categoria": "Peças",
          "unidade": "Filial MG",
          "valor_bruto": "2680.00",
          "status_nf": "Pendente",
          "status_entrega": "Atrasado",
          "flags": [
            {
              "nivel": "info",
              "texto": "Padronizar texto"
            },
            {
              "nivel": "aviso",
              "texto": "NF pendente"
            },
            {
              "nivel": "erro",
              "texto": "Entrega atrasada"
            }
          ]
        },
        {
          "linha_excel": 4,
          "codigo_pedido": "PED-2026-203",
          "data_pedido": "25/11/2026",
          "cliente": "",
          "categoria": "Insumos",
          "unidade": "Filial MG",
          "valor_bruto": "1350.00",
          "status_nf": "Emitida",
          "status_entrega": "Em trânsito",
          "flags": [
            {
              "nivel": "erro",
              "texto": "Cliente em branco"
            }
          ]
        },
        {
          "linha_excel": 5,
          "codigo_pedido": "PED-2026-204",
          "data_pedido": "26/11/2026",
          "cliente": "Transportadora Rota Sul",
          "categoria": "Manutenção",
          "unidade": "Filial MG",
          "valor_bruto": "R$ 5.200,00",
          "status_nf": "Emitida",
          "status_entrega": "Entregue",
          "flags": [
            {
              "nivel": "info",
              "texto": "Valor em texto (R$)"
            }
          ]
        }
      ]
    },
    {
      "arquivo": "vendas_semana_filial_pr.xlsx",
      "rotulo": "Filial PR",
      "total_linhas": 4,
      "linhas": [
        {
          "linha_excel": 2,
          "codigo_pedido": "PED-2026-301",
          "data_pedido": "24/11/2026",
          "cliente": "Agropecuária Vale Claro",
          "categoria": "Insumos",
          "unidade": "Filial PR",
          "valor_bruto": "3890.75",
          "status_nf": "Emitida",
          "status_entrega": "Entregue",
          "flags": []
        },
        {
          "linha_excel": 3,
          "codigo_pedido": "PED-2026-302",
          "data_pedido": "25/11/2026",
          "cliente": "Construtora Alvorada",
          "categoria": "Equipamentos",
          "unidade": "Filial PR",
          "valor_bruto": "9150.00",
          "status_nf": "Pendente",
          "status_entrega": "Em trânsito",
          "flags": [
            {
              "nivel": "aviso",
              "texto": "NF pendente"
            }
          ]
        },
        {
          "linha_excel": 4,
          "codigo_pedido": "PED-2026-303",
          "data_pedido": "26/11/2026",
          "cliente": "Padaria Trigo Dourado",
          "categoria": "Manutenção",
          "unidade": "Filial PR",
          "valor_bruto": "1420.00",
          "status_nf": "Emitida",
          "status_entrega": "Entregue",
          "flags": []
        },
        {
          "linha_excel": 5,
          "codigo_pedido": "PED-2026-201",
          "data_pedido": "23/11/2026",
          "cliente": "Clínica Vida Plena",
          "categoria": "Equipamentos",
          "unidade": "Filial PR",
          "valor_bruto": "7400.00",
          "status_nf": "Emitida",
          "status_entrega": "Entregue",
          "flags": [
            {
              "nivel": "aviso",
              "texto": "Duplicado (vendas_semana_filial_mg.xlsx)"
            }
          ]
        }
      ]
    },
    {
      "arquivo": "vendas_semana_filial_sp.xlsx",
      "rotulo": "Filial SP",
      "total_linhas": 5,
      "linhas": [
        {
          "linha_excel": 2,
          "codigo_pedido": "PED-2026-101",
          "data_pedido": "23/11/2026",
          "cliente": "  Distribuidora Horizonte Ltda ",
          "categoria": "Equipamentos",
          "unidade": "Filial SP",
          "valor_bruto": "4850.00",
          "status_nf": "Emitida",
          "status_entrega": "Entregue",
          "flags": [
            {
              "nivel": "info",
              "texto": "Padronizar texto"
            }
          ]
        },
        {
          "linha_excel": 3,
          "codigo_pedido": "PED-2026-102",
          "data_pedido": "24/11/2026",
          "cliente": "Comercial Serra Verde",
          "categoria": "Insumos",
          "unidade": "Filial SP",
          "valor_bruto": "R$ 1.920,50",
          "status_nf": "Pendente",
          "status_entrega": "Em trânsito",
          "flags": [
            {
              "nivel": "info",
              "texto": "Valor em texto (R$)"
            },
            {
              "nivel": "aviso",
              "texto": "NF pendente"
            }
          ]
        },
        {
          "linha_excel": 4,
          "codigo_pedido": "PED-2026-103",
          "data_pedido": "24/11/2026",
          "cliente": "Oficina Central Express",
          "categoria": "Manutenção",
          "unidade": "Filial SP",
          "valor_bruto": "3100.00",
          "status_nf": "Emitida",
          "status_entrega": "Atrasado",
          "flags": [
            {
              "nivel": "erro",
              "texto": "Entrega atrasada"
            }
          ]
        },
        {
          "linha_excel": 5,
          "codigo_pedido": "PED-2026-101",
          "data_pedido": "23/11/2026",
          "cliente": "Distribuidora Horizonte Ltda",
          "categoria": "Equipamentos",
          "unidade": "Filial SP",
          "valor_bruto": "4850.00",
          "status_nf": "Emitida",
          "status_entrega": "Entregue",
          "flags": [
            {
              "nivel": "aviso",
              "texto": "Duplicado (vendas_semana_filial_sp.xlsx)"
            }
          ]
        },
        {
          "linha_excel": 6,
          "codigo_pedido": "PED-2026-104",
          "data_pedido": "25/11/2026",
          "cliente": "Mercado Bom Preço",
          "categoria": "Insumos",
          "unidade": "Filial SP",
          "valor_bruto": "0.00",
          "status_nf": "Pendente",
          "status_entrega": "Aguardando",
          "flags": [
            {
              "nivel": "erro",
              "texto": "Valor zerado"
            },
            {
              "nivel": "aviso",
              "texto": "NF pendente"
            }
          ]
        }
      ]
    }
  ],
  "resumo_unidades": [
    {
      "unidade": "Filial MG",
      "pedidos": 4,
      "nf_pendente": 1,
      "atrasados": 1,
      "faturamento": 16630.0
    },
    {
      "unidade": "Filial PR",
      "pedidos": 3,
      "nf_pendente": 1,
      "atrasados": 0,
      "faturamento": 14460.75
    },
    {
      "unidade": "Filial SP",
      "pedidos": 4,
      "nf_pendente": 2,
      "atrasados": 1,
      "faturamento": 9870.5
    }
  ],
  "resumo_categorias": [
    {
      "categoria": "Equipamentos",
      "pedidos": 3,
      "faturamento": 21400.0
    },
    {
      "categoria": "Manutenção",
      "pedidos": 3,
      "faturamento": 9720.0
    },
    {
      "categoria": "Insumos",
      "pedidos": 4,
      "faturamento": 7161.25
    },
    {
      "categoria": "Peças",
      "pedidos": 1,
      "faturamento": 2680.0
    }
  ],
  "alertas": [
    {
      "severidade": "Alta",
      "tipo": "Cliente em branco",
      "codigo_pedido": "PED-2026-203",
      "unidade": "Filial MG",
      "detalhe": "Linha 4 sem nome de cliente preenchido.",
      "arquivo": "vendas_semana_filial_mg.xlsx"
    },
    {
      "severidade": "Alta",
      "tipo": "Entrega atrasada",
      "codigo_pedido": "PED-2026-103",
      "unidade": "Filial SP",
      "detalhe": "Pedido de Oficina Central Express marcado como 'Atrasado'.",
      "arquivo": "vendas_semana_filial_sp.xlsx"
    },
    {
      "severidade": "Alta",
      "tipo": "Entrega atrasada",
      "codigo_pedido": "PED-2026-202",
      "unidade": "Filial MG",
      "detalhe": "Pedido de Metalúrgica Passo Firme marcado como 'Atrasado'.",
      "arquivo": "vendas_semana_filial_mg.xlsx"
    },
    {
      "severidade": "Alta",
      "tipo": "Valor inválido ou zerado",
      "codigo_pedido": "PED-2026-104",
      "unidade": "Filial SP",
      "detalhe": "Valor informado inválido (0); revisar financeiro.",
      "arquivo": "vendas_semana_filial_sp.xlsx"
    },
    {
      "severidade": "Média",
      "tipo": "NF pendente",
      "codigo_pedido": "PED-2026-102",
      "unidade": "Filial SP",
      "detalhe": "Cliente Comercial Serra Verde aguardando emissão de nota fiscal.",
      "arquivo": "vendas_semana_filial_sp.xlsx"
    },
    {
      "severidade": "Média",
      "tipo": "NF pendente",
      "codigo_pedido": "PED-2026-104",
      "unidade": "Filial SP",
      "detalhe": "Cliente Mercado Bom Preço aguardando emissão de nota fiscal.",
      "arquivo": "vendas_semana_filial_sp.xlsx"
    },
    {
      "severidade": "Média",
      "tipo": "NF pendente",
      "codigo_pedido": "PED-2026-202",
      "unidade": "Filial MG",
      "detalhe": "Cliente Metalúrgica Passo Firme aguardando emissão de nota fiscal.",
      "arquivo": "vendas_semana_filial_mg.xlsx"
    },
    {
      "severidade": "Média",
      "tipo": "NF pendente",
      "codigo_pedido": "PED-2026-302",
      "unidade": "Filial PR",
      "detalhe": "Cliente Construtora Alvorada aguardando emissão de nota fiscal.",
      "arquivo": "vendas_semana_filial_pr.xlsx"
    },
    {
      "severidade": "Média",
      "tipo": "Registro duplicado",
      "codigo_pedido": "PED-2026-101",
      "unidade": "Filial SP",
      "detalhe": "Duplicado removido (já lido em vendas_semana_filial_sp.xlsx).",
      "arquivo": "vendas_semana_filial_sp.xlsx"
    },
    {
      "severidade": "Média",
      "tipo": "Registro duplicado",
      "codigo_pedido": "PED-2026-201",
      "unidade": "Filial PR",
      "detalhe": "Duplicado removido (já lido em vendas_semana_filial_mg.xlsx).",
      "arquivo": "vendas_semana_filial_pr.xlsx"
    }
  ],
  "base_consolidada": [
    {
      "codigo_pedido": "PED-2026-201",
      "data_pedido": "23/11/2026",
      "cliente": "Clínica Vida Plena",
      "categoria": "Equipamentos",
      "unidade": "Filial MG",
      "valor": 7400.0,
      "status_nf": "Emitida",
      "status_entrega": "Entregue",
      "arquivo_origem": "vendas_semana_filial_mg.xlsx"
    },
    {
      "codigo_pedido": "PED-2026-202",
      "data_pedido": "24/11/2026",
      "cliente": "Metalúrgica Passo Firme",
      "categoria": "Peças",
      "unidade": "Filial MG",
      "valor": 2680.0,
      "status_nf": "Pendente",
      "status_entrega": "Atrasado",
      "arquivo_origem": "vendas_semana_filial_mg.xlsx"
    },
    {
      "codigo_pedido": "PED-2026-203",
      "data_pedido": "25/11/2026",
      "cliente": "(Não informado)",
      "categoria": "Insumos",
      "unidade": "Filial MG",
      "valor": 1350.0,
      "status_nf": "Emitida",
      "status_entrega": "Em trânsito",
      "arquivo_origem": "vendas_semana_filial_mg.xlsx"
    },
    {
      "codigo_pedido": "PED-2026-204",
      "data_pedido": "26/11/2026",
      "cliente": "Transportadora Rota Sul",
      "categoria": "Manutenção",
      "unidade": "Filial MG",
      "valor": 5200.0,
      "status_nf": "Emitida",
      "status_entrega": "Entregue",
      "arquivo_origem": "vendas_semana_filial_mg.xlsx"
    },
    {
      "codigo_pedido": "PED-2026-301",
      "data_pedido": "24/11/2026",
      "cliente": "Agropecuária Vale Claro",
      "categoria": "Insumos",
      "unidade": "Filial PR",
      "valor": 3890.75,
      "status_nf": "Emitida",
      "status_entrega": "Entregue",
      "arquivo_origem": "vendas_semana_filial_pr.xlsx"
    },
    {
      "codigo_pedido": "PED-2026-302",
      "data_pedido": "25/11/2026",
      "cliente": "Construtora Alvorada",
      "categoria": "Equipamentos",
      "unidade": "Filial PR",
      "valor": 9150.0,
      "status_nf": "Pendente",
      "status_entrega": "Em trânsito",
      "arquivo_origem": "vendas_semana_filial_pr.xlsx"
    },
    {
      "codigo_pedido": "PED-2026-303",
      "data_pedido": "26/11/2026",
      "cliente": "Padaria Trigo Dourado",
      "categoria": "Manutenção",
      "unidade": "Filial PR",
      "valor": 1420.0,
      "status_nf": "Emitida",
      "status_entrega": "Entregue",
      "arquivo_origem": "vendas_semana_filial_pr.xlsx"
    },
    {
      "codigo_pedido": "PED-2026-101",
      "data_pedido": "23/11/2026",
      "cliente": "Distribuidora Horizonte Ltda",
      "categoria": "Equipamentos",
      "unidade": "Filial SP",
      "valor": 4850.0,
      "status_nf": "Emitida",
      "status_entrega": "Entregue",
      "arquivo_origem": "vendas_semana_filial_sp.xlsx"
    },
    {
      "codigo_pedido": "PED-2026-102",
      "data_pedido": "24/11/2026",
      "cliente": "Comercial Serra Verde",
      "categoria": "Insumos",
      "unidade": "Filial SP",
      "valor": 1920.5,
      "status_nf": "Pendente",
      "status_entrega": "Em trânsito",
      "arquivo_origem": "vendas_semana_filial_sp.xlsx"
    },
    {
      "codigo_pedido": "PED-2026-103",
      "data_pedido": "24/11/2026",
      "cliente": "Oficina Central Express",
      "categoria": "Manutenção",
      "unidade": "Filial SP",
      "valor": 3100.0,
      "status_nf": "Emitida",
      "status_entrega": "Atrasado",
      "arquivo_origem": "vendas_semana_filial_sp.xlsx"
    },
    {
      "codigo_pedido": "PED-2026-104",
      "data_pedido": "25/11/2026",
      "cliente": "Mercado Bom Preço",
      "categoria": "Insumos",
      "unidade": "Filial SP",
      "valor": 0.0,
      "status_nf": "Pendente",
      "status_entrega": "Aguardando",
      "arquivo_origem": "vendas_semana_filial_sp.xlsx"
    }
  ]
};
