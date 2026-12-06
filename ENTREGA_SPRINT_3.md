# Entrega da Sprint 3 — Atualização de Status das Ordens de Produção

## 1. Contextualização
Esta entrega implementa uma funcionalidade do módulo de Monitoramento da Produção do Industrial Control Tower. O documento base prevê o cadastro e acompanhamento de ordens de produção, o controle de status e a identificação de atrasos e gargalos.

## 2. Objetivo
Disponibilizar uma interface para alterar o status de uma ordem de produção e registrar informações de rastreabilidade da atividade: evidência Git, responsável e horas reais gastas.

## 3. Funcionalidades implementadas
- Exibição das ordens em quadro Kanban.
- Organização por quatro etapas demonstrativas: A Fazer, Em andamento, Em revisão e Concluído.
- Abertura de formulário para atualização de uma ordem.
- Registro opcional de hash de commit ou link de Pull Request.
- Seleção de responsável.
- Registro de horas reais gastas, aceitando valores decimais não negativos.
- Atualização do quadro após o salvamento.
- Mensagens de validação e tratamento de erros.
- API REST para consulta e atualização.
- Persistência em PostgreSQL.

## 4. Regras de validação
1. O identificador da ordem deve ser um número inteiro positivo.
2. O status deve pertencer às etapas disponíveis no Kanban.
3. O responsável é obrigatório.
4. As horas reais devem ser numéricas e iguais ou superiores a zero.
5. A evidência Git é opcional e limitada a 500 caracteres.
6. A API retorna erro 404 quando a ordem não existe e 400 para dados inválidos.

## 5. Tecnologias e arquitetura
- React: construção da interface.
- CSS: apresentação responsiva.
- Node.js e Express: API e regras de validação.
- PostgreSQL: armazenamento das ordens e dos dados de atualização.

Fluxo: usuário atualiza o formulário → React envia requisição PATCH → Express valida os dados → PostgreSQL atualiza o registro → API retorna a ordem atualizada → interface reflete o novo status.

## 6. Estrutura da entrega
- `frontend/`: aplicação React.
- `backend/`: API Express.
- `database/schema.sql`: criação da tabela e dados fictícios iniciais.
- `README.md`: instruções de instalação e execução.

## 7. Cenários de teste sugeridos
| Cenário | Entrada/Ação | Resultado esperado |
|---|---|---|
| Atualização válida | Status, responsável e horas válidos | Ordem atualizada |
| Status inválido | Valor fora das etapas | API retorna 400 |
| Responsável vazio | Campo em branco | API retorna 400 |
| Horas negativas | Valor menor que zero | API retorna 400 |
| Ordem inexistente | ID não cadastrado | API retorna 404 |
| Evidência ausente | Campo Git vazio | Atualização permitida |
| Evidência extensa | Mais de 500 caracteres | API retorna 400 |

## 8. Critérios de aceite
- O usuário consegue localizar uma ordem no quadro.
- O formulário apresenta os campos da referência visual.
- Os dados são validados antes de persistir.
- Uma atualização válida altera o status e os metadados da ordem.
- O quadro apresenta o novo status após a atualização.
- A interface se adapta a telas menores.

## 9. Limitações e próximos passos
Os dados iniciais são fictícios e os responsáveis estão pré-cadastrados para demonstração. Em uma próxima integração, a lista de responsáveis deve vir do módulo de usuários e as ordens devem ser vinculadas aos pedidos, produtos, linhas e materiais conforme a modelagem geral do sistema. O documento base não especifica os nomes definitivos das etapas Kanban; portanto, as quatro etapas desta entrega são uma proposta demonstrativa que deve ser validada pela equipe.

## 10. Conclusão
A funcionalidade atende ao objetivo de acompanhar e atualizar o andamento das ordens de produção, registrando responsável, esforço realizado e evidência de versionamento. A implementação cria uma base funcional para integração com os demais módulos do Industrial Control Tower.
