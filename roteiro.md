ID: CT01 - Teste de Interatividade da Dashboard

Objetivo: Validar navegação de data e resistência a cliques múltiplos.

# Automação de Testes - Dashboard de Qualidade da Água

## Objetivo
Validar as funcionalidades de filtro de data e a estabilidade da navegação do dashboard usando Selenium WebDriver.

## Casos de Teste Desenvolvidos

Cenário | Passos | Resultado Esperado | Status |

Inserir a data manualmente | 1. Localizar input e digitar '10/12/2025' | Os gráficos/dados devem atualizar para o dia 10. | ✅ Passou |
Escolher no calendário | 1. Escolher a data pelo JS (03/12/2025) <br> | O sistema deve atualizar para o dia 3. | ✅ Passou |
Anterior/Próximo | 1. Clicar em "Anterior" <br> 2. Clicar em "Próximo" | A data deve ir 1 dia de acordo com a escolha | ✅ Passou |
Teste de Stress (Cliques) | 1. Clicar 5x rápidas em "Anterior" | O sistema deve processar os cliques sem travar e retroceder 5 dias corretamente. | ✅ Passou |

## Como rodar o projeto
1. Inicie o servidor local do dashboard (`http://localhost:8100/dashboard`).
2. Rode o comando `node testarDashboard.js` na pasta do Selenium.

