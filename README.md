# Pingnet — Observatório Local da Internet

![Pingnet](assets/logo.svg)

*Sua internet, sem mistérios.*

## Manual de software

<a id="sumario"></a>

## Sumário

- <a id="sumario-1-apresentacao"></a>[1. Apresentação](#1-apresentacao)
  - <a id="sumario-1-1-finalidade-e-publico"></a>[1.1 Finalidade e público](#1-1-finalidade-e-publico)
  - <a id="sumario-1-2-o-que-o-pingnet-nao-mede"></a>[1.2 O que o Pingnet não mede](#1-2-o-que-o-pingnet-nao-mede)
  - <a id="sumario-1-3-roteiro-de-uso-cotidiano"></a>[1.3 Roteiro de uso cotidiano](#1-3-roteiro-de-uso-cotidiano)
- <a id="sumario-2-instalacao-e-navegacao"></a>[2. Instalação e navegação](#2-instalacao-e-navegacao)
  - <a id="sumario-2-1-primeiro-acesso"></a>[2.1 Primeiro acesso](#2-1-primeiro-acesso)
  - <a id="sumario-2-2-instalacao-como-aplicativo"></a>[2.2 Instalação como aplicativo](#2-2-instalacao-como-aplicativo)
  - <a id="sumario-2-3-cabecalho-menu-e-rodape"></a>[2.3 Cabeçalho, menu e rodapé](#2-3-cabecalho-menu-e-rodape)
  - <a id="sumario-2-4-menu-de-acesso-rapido"></a>[2.4 Menu de acesso rápido](#2-4-menu-de-acesso-rapido)
- <a id="sumario-3-monitoramento-da-conexao"></a>[3. Monitoramento da conexão](#3-monitoramento-da-conexao)
  - <a id="sumario-3-1-referencias-e-frequencia"></a>[3.1 Referências e frequência](#3-1-referencias-e-frequencia)
  - <a id="sumario-3-2-condicoes-observadas"></a>[3.2 Condições observadas](#3-2-condicoes-observadas)
  - <a id="sumario-3-3-restricoes-e-continuidade"></a>[3.3 Restrições e continuidade](#3-3-restricoes-e-continuidade)
  - <a id="sumario-3-4-sessoes-e-lacunas"></a>[3.4 Sessões e lacunas](#3-4-sessoes-e-lacunas)
- <a id="sumario-4-painel-inicio"></a>[4. Painel Início](#4-painel-inicio)
  - <a id="sumario-4-1-monitoramento-e-coletas"></a>[4.1 Monitoramento e coletas](#4-1-monitoramento-e-coletas)
  - <a id="sumario-4-2-qualidade-da-conexao"></a>[4.2 Qualidade da conexão](#4-2-qualidade-da-conexao)
  - <a id="sumario-4-3-nota-e-interpretacao-conjunta"></a>[4.3 Nota e interpretação conjunta](#4-3-nota-e-interpretacao-conjunta)
- <a id="sumario-5-linha-do-tempo-e-historico"></a>[5. Linha do tempo e histórico](#5-linha-do-tempo-e-historico)
  - <a id="sumario-5-1-leitura-da-faixa-diaria"></a>[5.1 Leitura da faixa diária](#5-1-leitura-da-faixa-diaria)
  - <a id="sumario-5-2-consulta-do-historico"></a>[5.2 Consulta do histórico](#5-2-consulta-do-historico)
  - <a id="sumario-5-3-calendario-da-qualidade"></a>[5.3 Calendário da qualidade](#5-3-calendario-da-qualidade)
- <a id="sumario-6-comparativos-e-horarios-criticos"></a>[6. Comparativos e horários críticos](#6-comparativos-e-horarios-criticos)
  - <a id="sumario-6-1-comparacao-entre-periodos"></a>[6.1 Comparação entre períodos](#6-1-comparacao-entre-periodos)
  - <a id="sumario-6-2-identificacao-de-horarios-criticos"></a>[6.2 Identificação de horários críticos](#6-2-identificacao-de-horarios-criticos)
  - <a id="sumario-6-3-comparacao-entre-perfis"></a>[6.3 Comparação entre perfis](#6-3-comparacao-entre-perfis)
  - <a id="sumario-6-4-ping-detective"></a>[6.4 Ping Detective](#6-4-ping-detective)
  - <a id="sumario-6-5-ping-news"></a>[6.5 Ping News](#6-5-ping-news)
  - <a id="sumario-6-6-retrospectiva-anual"></a>[6.6 Retrospectiva anual](#6-6-retrospectiva-anual)
  - <a id="sumario-6-7-livro-dos-recordes-e-evolucao-das-notas"></a>[6.7 Livro dos recordes e evolução das notas](#6-7-livro-dos-recordes-e-evolucao-das-notas)
- <a id="sumario-7-organizacao-dos-registros"></a>[7. Organização dos registros](#7-organizacao-dos-registros)
  - <a id="sumario-7-1-perfis-de-conexao"></a>[7.1 Perfis de conexão](#7-1-perfis-de-conexao)
  - <a id="sumario-7-2-exclusao-de-perfis"></a>[7.2 Exclusão de perfis](#7-2-exclusao-de-perfis)
  - <a id="sumario-7-3-anotacoes-pessoais"></a>[7.3 Anotações pessoais](#7-3-anotacoes-pessoais)
  - <a id="sumario-7-4-diario-de-protocolos"></a>[7.4 Diário de protocolos](#7-4-diario-de-protocolos)
  - <a id="sumario-7-5-associacao-geografica-de-perfis"></a>[7.5 Associação geográfica de perfis](#7-5-associacao-geografica-de-perfis)
  - <a id="sumario-7-6-reconhecimento-assistido-e-piloto-automatico"></a>[7.6 Reconhecimento assistido e piloto automático](#7-6-reconhecimento-assistido-e-piloto-automatico)
  - <a id="sumario-7-7-permissoes-e-protecao-contra-trocas-indevidas"></a>[7.7 Permissões e proteção contra trocas indevidas](#7-7-permissoes-e-protecao-contra-trocas-indevidas)
- <a id="sumario-8-ping-e-experiencia-audiovisual"></a>[8. Ping e experiência audiovisual](#8-ping-e-experiencia-audiovisual)
  - <a id="sumario-8-1-personagem-e-comunicacao"></a>[8.1 Personagem e comunicação](#8-1-personagem-e-comunicacao)
  - <a id="sumario-8-2-comedy-club-e-efeitos-tateis"></a>[8.2 Comedy Club e efeitos táteis](#8-2-comedy-club-e-efeitos-tateis)
  - <a id="sumario-8-3-lembretes-de-backup"></a>[8.3 Lembretes de backup](#8-3-lembretes-de-backup)
  - <a id="sumario-8-4-agenda-e-camarim-do-comedy-club"></a>[8.4 Agenda e camarim do Comedy Club](#8-4-agenda-e-camarim-do-comedy-club)
  - <a id="sumario-8-5-coreografias-contextuais"></a>[8.5 Coreografias contextuais](#8-5-coreografias-contextuais)
  - <a id="sumario-8-6-personalidades-contextuais-do-ping"></a>[8.6 Personalidades contextuais do Ping](#8-6-personalidades-contextuais-do-ping)
  - <a id="sumario-8-7-museu-do-ping"></a>[8.7 Museu do Ping](#8-7-museu-do-ping)
  - <a id="sumario-8-8-palco-do-ping"></a>[8.8 Palco do Ping](#8-8-palco-do-ping)
- <a id="sumario-9-configuracoes-e-identidade-visual"></a>[9. Configurações e identidade visual](#9-configuracoes-e-identidade-visual)
  - <a id="sumario-9-1-preferencias-do-personagem"></a>[9.1 Preferências do personagem](#9-1-preferencias-do-personagem)
  - <a id="sumario-9-2-aparencia-e-temas"></a>[9.2 Aparência e temas](#9-2-aparencia-e-temas)
  - <a id="sumario-9-3-coletas-e-dados"></a>[9.3 Coletas e dados](#9-3-coletas-e-dados)
  - <a id="sumario-9-4-modo-silencioso-e-atalhos"></a>[9.4 Modo silencioso e atalhos](#9-4-modo-silencioso-e-atalhos)
  - <a id="sumario-9-5-expressividade-e-acessibilidade"></a>[9.5 Expressividade e acessibilidade](#9-5-expressividade-e-acessibilidade)
  - <a id="sumario-9-6-modo-sentinela"></a>[9.6 Modo Sentinela](#9-6-modo-sentinela)
- <a id="sumario-10-design-da-gestalt-e-acessibilidade"></a>[10. Design da Gestalt e acessibilidade](#10-design-da-gestalt-e-acessibilidade)
  - <a id="sumario-10-1-proximidade-similaridade-e-regiao-comum"></a>[10.1 Proximidade, similaridade e região comum](#10-1-proximidade-similaridade-e-regiao-comum)
  - <a id="sumario-10-2-continuidade-fechamento-e-pregnancia"></a>[10.2 Continuidade, fechamento e pregnância](#10-2-continuidade-fechamento-e-pregnancia)
  - <a id="sumario-10-3-figura-fundo-e-ponto-focal"></a>[10.3 Figura-fundo e ponto focal](#10-3-figura-fundo-e-ponto-focal)
  - <a id="sumario-10-4-identidade-visual-das-ferramentas"></a>[10.4 Identidade visual das ferramentas](#10-4-identidade-visual-das-ferramentas)
- <a id="sumario-11-backup-e-restauracao"></a>[11. Backup e restauração](#11-backup-e-restauracao)
  - <a id="sumario-11-1-salvar-os-dados"></a>[11.1 Salvar os dados](#11-1-salvar-os-dados)
  - <a id="sumario-11-2-abrir-e-restaurar"></a>[11.2 Abrir e restaurar](#11-2-abrir-e-restaurar)
  - <a id="sumario-11-3-confirmacoes-de-salvamento"></a>[11.3 Confirmações de salvamento](#11-3-confirmacoes-de-salvamento)
- <a id="sumario-12-relatorios-e-impressao"></a>[12. Relatórios e impressão](#12-relatorios-e-impressao)
  - <a id="sumario-12-1-dossie-da-conexao"></a>[12.1 Dossiê da conexão](#12-1-dossie-da-conexao)
  - <a id="sumario-12-2-exportacao-csv"></a>[12.2 Exportação CSV](#12-2-exportacao-csv)
- <a id="sumario-13-privacidade-funcionamento-offline-e-atualizacoes"></a>[13. Privacidade, funcionamento offline e atualizações](#13-privacidade-funcionamento-offline-e-atualizacoes)
  - <a id="sumario-13-1-cobertura-e-servidores"></a>[13.1 Cobertura e servidores](#13-1-cobertura-e-servidores)
- <a id="sumario-14-solucao-de-problemas"></a>[14. Solução de problemas](#14-solucao-de-problemas)
  - <a id="sumario-14-1-monitoramento-e-indicadores"></a>[14.1 Monitoramento e indicadores](#14-1-monitoramento-e-indicadores)
  - <a id="sumario-14-2-audio-vibracao-e-arquivos"></a>[14.2 Áudio, vibração e arquivos](#14-2-audio-vibracao-e-arquivos)
  - <a id="sumario-14-3-localizacao-e-monitoramento-prolongado"></a>[14.3 Localização e monitoramento prolongado](#14-3-localizacao-e-monitoramento-prolongado)
- <a id="sumario-15-publicacao-e-manutencao"></a>[15. Publicação e manutenção](#15-publicacao-e-manutencao)
  - <a id="sumario-15-1-central-de-manutencao-e-integridade"></a>[15.1 Central de manutenção e integridade](#15-1-central-de-manutencao-e-integridade)

---

<a id="1-apresentacao"></a>

## 1. Apresentação

[↩ Sumário](#sumario-1-apresentacao)

O Pingnet é uma aplicação web progressiva destinada à observação da conectividade cotidiana. Seu propósito é transformar respostas de serviços externos em registros compreensíveis, permitindo acompanhar a disponibilidade percebida da internet, identificar alterações ao longo do dia e documentar situações que mereçam investigação. A aplicação reúne ferramentas de observação, análise, organização pessoal e documentação em uma interface que pode ser instalada como aplicativo, sem exigir cadastro ou assinatura.

[Voltar ao sumário](#sumario)

<a id="1-1-finalidade-e-publico"></a>

### 1.1 Finalidade e público

[↩ Sumário](#sumario-1-1-finalidade-e-publico)

O software atende pessoas que trabalham, estudam ou utilizam serviços digitais e desejam conhecer melhor o comportamento da conexão. Pode ser empregado em uma residência, escritório ou ambiente de estudo, tanto para acompanhar uma rede habitual quanto para comparar registros de diferentes locais. A observação é realizada a partir do dispositivo em uso; portanto, dois computadores conectados à mesma rede podem apresentar resultados diferentes em razão de suas condições particulares.

Uma utilização típica consiste em manter o aplicativo aberto durante o trabalho, consultar o painel quando uma página demora a carregar e registrar uma anotação caso ocorra uma dificuldade percebida. Ao final do dia, o histórico e a linha do tempo permitem recuperar o contexto daquela experiência, sem depender exclusivamente da memória do usuário. O relatório reúne esses registros para consulta posterior ou comunicação com o suporte técnico.

[Voltar ao sumário](#sumario)

<a id="1-2-o-que-o-pingnet-nao-mede"></a>

### 1.2 O que o Pingnet não mede

[↩ Sumário](#sumario-1-2-o-que-o-pingnet-nao-mede)

O Pingnet não realiza um teste de velocidade contratada, não mede a capacidade máxima de download ou upload e não determina isoladamente a responsabilidade da operadora. Os tempos apresentados correspondem a operações HTTP realizadas pelo navegador, incluindo fatores como processamento do dispositivo, rede local, caminho até o destino e resposta do serviço remoto. Não equivalem ao comando ping tradicional nem a uma medição isolada da latência da rede.

Uma resposta válida demonstra que aquela consulta foi concluída conforme o critério adotado. Não demonstra que todos os sites estavam disponíveis naquele instante. Da mesma forma, uma resposta ausente não prova uma interrupção geral. A interpretação depende da sequência de observações, da diversidade de destinos e da cobertura temporal. O aplicativo é um instrumento de acompanhamento pessoal, não um equipamento de certificação ou perícia.

[Voltar ao sumário](#sumario)

<a id="1-3-roteiro-de-uso-cotidiano"></a>

### 1.3 Roteiro de uso cotidiano

[↩ Sumário](#sumario-1-3-roteiro-de-uso-cotidiano)

Para começar, instale ou abra o Pingnet, crie um perfil com um nome que identifique a conexão e confira se as coletas estão ativas. Aguarde respostas de diferentes referências antes de interpretar a nota. Durante o dia, registre dificuldades percebidas em Anotações e consulte a Linha do tempo para localizar ocorrências. Ao final do período, examine a cobertura e os indicadores em conjunto. Salve um backup regularmente e gere relatórios quando precisar documentar a experiência.

Se utiliza mais de uma rede, organize um perfil para cada contexto. A localização inteligente é opcional e pode ajudar na seleção, mas não substitui a identificação da rede utilizada. Para monitoramento prolongado, consulte o Modo Sentinela. Para reduzir distrações, ajuste a expressividade ou use o modo silencioso.

[Voltar ao sumário](#sumario)

---

<a id="2-instalacao-e-navegacao"></a>

## 2. Instalação e navegação

[↩ Sumário](#sumario-2-instalacao-e-navegacao)

[Voltar ao sumário](#sumario)

<a id="2-1-primeiro-acesso"></a>

### 2.1 Primeiro acesso

[↩ Sumário](#sumario-2-1-primeiro-acesso)

Abra o [Pingnet](https://magpe-stack.github.io/Pingnet/) preferencialmente no Chrome atualizado. A primeira abertura exige conexão para obter os arquivos da aplicação. Aguarde a preparação da interface e do cache local. A apresentação inicial dura quatro segundos, com animação, logotipo e vinheta eletrônica original. O navegador pode bloquear a reprodução sonora automática; a ausência de som não impede o funcionamento das ferramentas.

Após a abertura, o painel Início apresenta o perfil ativo e os primeiros resultados disponíveis. Se a coleta automática estiver habilitada, o monitoramento começa sem exigir um comando adicional. Os cartões podem apresentar travessões enquanto aguardam respostas. Não é necessário recarregar a página para obter cada nova observação. Mantenha a aplicação aberta para permitir que os temporizadores do navegador executem as consultas.

[Voltar ao sumário](#sumario)

<a id="2-2-instalacao-como-aplicativo"></a>

### 2.2 Instalação como aplicativo

[↩ Sumário](#sumario-2-2-instalacao-como-aplicativo)

Quando o navegador disponibilizar a instalação, utilize a opção Instalar Pingnet nas configurações ou no menu do próprio navegador. A instalação cria uma forma independente de abrir a aplicação, com ícone e janela próprios quando suportado. O procedimento não cria uma conta nem transfere os registros para um servidor. A disponibilidade do comando depende do navegador, do sistema operacional e dos requisitos de instalação da aplicação.

A instalação não concede ao Pingnet privilégios equivalentes aos de um serviço nativo de monitoramento permanente. O sistema pode suspender a execução em segundo plano ou quando a tela estiver bloqueada. Se desejar acompanhar uma atividade importante, mantenha a janela disponível e confira se o horário da última atualização continua avançando. A instalação e o monitoramento são recursos distintos.

[Voltar ao sumário](#sumario)

<a id="2-3-cabecalho-menu-e-rodape"></a>

### 2.3 Cabeçalho, menu e rodapé

[↩ Sumário](#sumario-2-3-cabecalho-menu-e-rodape)

O logotipo conduz ao Início. No cabeçalho, o menu de acesso rápido reúne os controles de aparência, tela cheia e outras ações frequentes, sem alterar os dados. O menu hambúrguer reúne Observatório, Configurações, Ajuda e Arquivo. Observatório reúne as ferramentas de monitoramento, análise, documentação e entretenimento descritas neste manual. Configurações reúne Configurações, Minha conexão e Central de manutenção. Ajuda oferece Manual e Sobre. Arquivo concentra Salvar, Abrir e Imprimir.

As categorias podem ser expandidas ou recolhidas para reduzir a quantidade de opções simultaneamente visíveis. O item ativo recebe destaque para indicar a localização atual. O menu é compacto, mas permite rolagem quando a altura da tela ou a ampliação do texto exigirem. O rodapé disponibiliza acessos institucionais e de ajuda. Utilize a tecla Escape para fechar o menu quando estiver navegando por teclado.

[Voltar ao sumário](#sumario)

<a id="2-4-menu-de-acesso-rapido"></a>

### 2.4 Menu de acesso rápido

[↩ Sumário](#sumario-2-4-menu-de-acesso-rapido)

O menu de acesso rápido do cabeçalho abre para a esquerda e fecha para a direita, sem deslocar o conteúdo. Os oito atalhos são: Salvar, Abrir, claro/escuro, próximo tema, modo silencioso, Sentinela, tela cheia e Minha Conexão. O tema avança na ordem da galeria e retorna ao primeiro após o último. Salvar e Abrir utilizam os mesmos fluxos do menu Arquivo. A barra abaixo dos servidores acompanha o intervalo programado pelo motor de coleta, normalmente 12 segundos. Ela zera no início de uma consulta real, ajusta-se aos atrasos e aguarda a próxima consulta quando chega ao fim. O preenchimento não indica sucesso nem progresso da transferência. Esc ou toque fora fecha o painel.



O painel flutua sobre o cabeçalho, sem modificar sua altura. A seta indica a direção de abertura ou recolhimento. Use o botão de tema para percorrer as doze opções; para escolher diretamente uma delas, abra a galeria Visual. O botão Sentinela alterna o modo de monitoramento prolongado; o botão silencioso atua sobre os efeitos do personagem, não sobre a coleta. Em telas estreitas, o painel pode cobrir temporariamente parte do título.

[Voltar ao sumário](#sumario)

---

<a id="3-monitoramento-da-conexao"></a>

## 3. Monitoramento da conexão

[↩ Sumário](#sumario-3-monitoramento-da-conexao)

[Voltar ao sumário](#sumario)

<a id="3-1-referencias-e-frequencia"></a>

### 3.1 Referências e frequência

[↩ Sumário](#sumario-3-1-referencias-e-frequencia)

O motor consulta Cloudflare Speed Test, Wikimedia, GitHub, USGS e jsDelivr em sequência alternada. O intervalo nominal entre consultas é de doze segundos, com pelo menos sessenta segundos entre solicitações ao mesmo destino durante a execução do motor. Assim, em condições normais, são realizadas cinco consultas por minuto, sem limite fixo de rodadas. A frequência efetiva pode diminuir devido a restrições dos serviços, suspensão do navegador ou demora na execução.

Cada solicitação possui limite de espera de cinco segundos. O navegador é instruído a não utilizar cache e a omitir credenciais. A Cloudflare utiliza uma resposta vazia esperada, a Wikimedia utiliza uma resposta estruturada de informações do serviço e as demais referências utilizam consultas de cabeçalho. Os critérios de validação não são idênticos: por isso, os tempos de resposta devem ser entendidos como observações de operações diferentes, não como uma comparação laboratorial uniforme entre servidores.

[Voltar ao sumário](#sumario)

<a id="3-2-condicoes-observadas"></a>

### 3.2 Condições observadas

[↩ Sumário](#sumario-3-2-condicoes-observadas)

Uma resposta válida de até 350 milissegundos é classificada como conexão estável, salvo quando representa uma recuperação. Uma resposta válida acima desse limite é classificada como engasgo. O limite é uma convenção do aplicativo, não uma norma universal. Quando uma consulta elegível falha e o navegador ainda indica conexão, o motor pode apresentar possível sinal enganoso; quando o navegador indica desconexão, pode apresentar verificação de interrupção.

A interrupção observada exige pelo menos três falhas elegíveis envolvendo dois ou mais destinos distintos. Uma resposta válida após o estado de interrupção pode indicar recuperação. Restrições identificadas, respostas inesperadas e falhas de referências experimentais ainda não comprovadas podem gerar observações inconclusivas. A indicação de conectividade do navegador é apenas um sinal auxiliar e não garante acesso efetivo à internet.

[Voltar ao sumário](#sumario)

<a id="3-3-restricoes-e-continuidade"></a>

### 3.3 Restrições e continuidade

[↩ Sumário](#sumario-3-3-restricoes-e-continuidade)

Ao ocultar o aplicativo, as consultas continuam somente enquanto o navegador permitir. Ao retornar, uma coleta atrasada pode ser retomada automaticamente, sem reativar uma pausa manual. Consultas que durarem mais de 90 segundos são descartadas; lacunas superiores a 90 segundos separam sessões e não contam como quedas. O Chrome pode suspender ou encerrar a página; não há garantia de coleta com tela bloqueada ou aplicativo fechado.

Respostas HTTP 403, 429 e 503 acionam espera individual para a referência, com aumento progressivo do intervalo e consideração do cabeçalho Retry-After quando acessível. Os demais destinos continuam elegíveis. Uma consulta não executada durante a espera não deve ser interpretada como nova falha. O cartão pode manter a última resposta conhecida, identificada pelo horário e, quando aplicável, pela indicação de resultado anterior.

O uso contínuo dos destinos externos ainda depende de confirmação de suas políticas e autorizações. A disponibilidade pública de uma URL não constitui permissão irrestrita para consultas automatizadas. O monitoramento é experimental e pode ser pausado em Configurações, na área Coletas. Não tente contornar bloqueios aumentando a frequência, alternando identidades ou removendo os mecanismos de espera.

[Voltar ao sumário](#sumario)

<a id="3-4-sessoes-e-lacunas"></a>

### 3.4 Sessões e lacunas

[↩ Sumário](#sumario-3-4-sessoes-e-lacunas)

As observações são agrupadas em sessões. Uma separação superior a noventa segundos entre observações reinicia a sessão e a confirmação de estados. Isso evita atribuir automaticamente a um período não observado a condição registrada antes de uma pausa. Fechar o aplicativo, suspender o computador ou bloquear o celular pode criar lacunas. O tempo não observado não é automaticamente tempo de conexão estável nem tempo de interrupção.

[Voltar ao sumário](#sumario)

---

<a id="4-painel-inicio"></a>

## 4. Painel Início

[↩ Sumário](#sumario-4-painel-inicio)

[Voltar ao sumário](#sumario)

<a id="4-1-monitoramento-e-coletas"></a>

### 4.1 Monitoramento e coletas

[↩ Sumário](#sumario-4-1-monitoramento-e-coletas)

O primeiro bloco reúne a condição recente, os cartões das cinco referências, os horários individuais e o resumo das coletas do dia. Consulte os horários antes de comparar os números: as solicitações são alternadas e, portanto, os valores não foram necessariamente obtidos no mesmo instante. Um travessão indica que não existe resposta validada para apresentar naquele cartão. A última atualização identifica a conclusão mais recente registrada.

Coletas realizadas representa a quantidade de consultas efetivamente registradas. Coletas OK conta as respostas verificadas; Coletas não OK reúne as demais respostas registradas. Respostas válidas é o percentual de consultas verificadas sobre o total. A barra proporcional facilita a leitura desse resultado. Por exemplo, 90 respostas válidas em 100 consultas correspondem a 90%, independentemente da duração do período observado. Consultas não realizadas durante uma espera não entram nessa contagem.

[Voltar ao sumário](#sumario)

<a id="4-2-qualidade-da-conexao"></a>

### 4.2 Qualidade da conexão

[↩ Sumário](#sumario-4-2-qualidade-da-conexao)

O segundo bloco reúne tempo de resposta, estabilidade, quedas, tempo interrompido, maior interrupção e engasgos. O tempo de resposta é a média das respostas válidas no período. A estabilidade representa a proporção do tempo classificado como disponível em relação ao tempo classificado total. Não utiliza o dia inteiro como denominador quando existem lacunas. Estados inconclusivos e períodos sem classificação suficiente ficam fora desse cálculo.

Quedas hoje conta entradas no estado de interrupção observada. Tempo interrompido soma intervalos estimados nesse estado e maior interrupção indica a sequência estimada mais longa. Engasgos conta observações classificadas como lentas. A duração é estimada entre observações consecutivas da mesma sessão, sem extrapolar após a última coleta. Uma interrupção detectada pode ter começado antes da confirmação; por isso, os números não representam cronômetros exatos de indisponibilidade.

[Voltar ao sumário](#sumario)

<a id="4-3-nota-e-interpretacao-conjunta"></a>

### 4.3 Nota e interpretação conjunta

[↩ Sumário](#sumario-4-3-nota-e-interpretacao-conjunta)

A nota do Ping aparece no bloco de qualidade, acompanhada de uma estrela. Varia de zero a dez, com até uma casa decimal, e utiliza respostas válidas recentes de pelo menos duas referências quando a condição permite. Uma interrupção confirmada pode receber zero. A nota desaparece quando os dados são insuficientes ou a última observação está desatualizada. Ela é uma avaliação simplificada da experiência observada, não uma nota oficial da operadora.

As médias de notas do dia, da semana ISO 8601 (segunda-feira a domingo, numerada de 01 a 52 ou 53), do mês e do ano aparecem no Início e são atualizadas a cada minuto. O bloco Qualidade da Conexão reúne a estrela Notas e cinco cartões compactos: Agora, Hoje, semana ISO numerada, mês e ano. Os rótulos compactos identificam os períodos e acompanham as cores do tema ativo. A data local aparece no cabeçalho de Monitoramento da conexão, no formato DD-MMM-AAAA, e não é repetida nos cartões de notas. As médias são reconstruídas a partir das observações elegíveis do perfil, com a mesma escala da nota instantânea, sem preencher lacunas. O relatório inclui também a média do período selecionado e usa a data final do relatório como referência para as quatro janelas. O traço indica ausência de notas válidas. As médias são aritméticas por observação, não ponderadas por duração.

Não confunda nota, percentual de respostas válidas e estabilidade. São medidas diferentes, com critérios e janelas temporais diferentes. Uma conexão pode apresentar estabilidade elevada durante um período classificado e, simultaneamente, possuir respostas não verificadas. Uma nota elevada também não garante que um serviço específico esteja funcionando. Examine os três indicadores em conjunto com a cobertura temporal e o histórico.

[Voltar ao sumário](#sumario)

---

<a id="5-linha-do-tempo-e-historico"></a>

## 5. Linha do tempo e histórico

[↩ Sumário](#sumario-5-linha-do-tempo-e-historico)

[Voltar ao sumário](#sumario)

<a id="5-1-leitura-da-faixa-diaria"></a>

### 5.1 Leitura da faixa diária

[↩ Sumário](#sumario-5-1-leitura-da-faixa-diaria)

A linha do tempo representa as vinte e quatro horas do dia. No Início, apresenta o dia atual; na página Linha do tempo, permite selecionar uma data. Verde representa estabilidade, amarelo engasgos, roxo possível sinal enganoso, vermelho interrupção, cinza-azulado observação inconclusiva e branco ausência de monitoramento, incluindo períodos futuros. A legenda mantém a interpretação explícita e evita depender exclusivamente da memória das cores.

Uma faixa branca pela manhã pode significar que o aplicativo ainda não estava aberto. Uma faixa vermelha representa uma interrupção observada, não necessariamente todo o intervalo real em que a internet esteve indisponível. Uma única observação não estabelece duração. Ao investigar uma faixa curta, consulte o Histórico e os horários registrados. A resolução nominal de doze segundos não garante que todos os eventos mais curtos sejam detectados.

[Voltar ao sumário](#sumario)

<a id="5-2-consulta-do-historico"></a>

### 5.2 Consulta do histórico

[↩ Sumário](#sumario-5-2-consulta-do-historico)

Abra Observatório, Histórico. Selecione o período e, quando necessário, a condição que deseja investigar. Os registros são apresentados do mais recente para o mais antigo, com carregamento progressivo em grupos de trinta. A ferramenta privilegia mudanças de estado e primeiras observações de sessões, além de incluir anotações manuais. Não é uma reprodução integral de cada solicitação HTTP na tela.

Para investigar uma dificuldade percebida, escolha o dia correspondente, procure a ocorrência próxima do horário e examine as respostas disponíveis. Uma anotação pode complementar a informação com o nome do serviço utilizado ou a descrição da atividade interrompida. Não transforme a coincidência de horários em conclusão causal: ela serve como ponto de partida para investigação, não como diagnóstico definitivo.

[Voltar ao sumário](#sumario)

<a id="5-3-calendario-da-qualidade"></a>

### 5.3 Calendário da qualidade

[↩ Sumário](#sumario-5-3-calendario-da-qualidade)

O Calendário da qualidade, no menu Observatório, permite escolher um mês e consultar cada dia. A cor representa a condição predominante pela duração dos intervalos observados; em empate prevalece a condição mais crítica. Branco indica ausência de intervalos observados, incluindo dias futuros. Selecione um dia para consultar nota média, coletas, interrupções, engasgos, duração classificada, linha do tempo e anotações do perfil ativo. A consulta é local e atualizada ao abrir a página ou mudar o mês.

[Voltar ao sumário](#sumario)

---

<a id="6-comparativos-e-horarios-criticos"></a>

## 6. Comparativos e horários críticos

[↩ Sumário](#sumario-6-comparativos-e-horarios-criticos)

[Voltar ao sumário](#sumario)

<a id="6-1-comparacao-entre-periodos"></a>

### 6.1 Comparação entre períodos

[↩ Sumário](#sumario-6-1-comparacao-entre-periodos)

Comparativos permite confrontar ontem com anteontem, os últimos sete dias completos com os sete anteriores ou os últimos trinta dias completos com os trinta anteriores. O dia em andamento é excluído para evitar comparação direta entre um dia parcial e um dia completo. A análise utiliza registros da metodologia alternada, que podem incluir conjuntos diferentes de referências ao longo do histórico.

Observe a cobertura classificada de cada período antes de interpretar diferenças. Um período com muitas horas observadas naturalmente oferece mais oportunidades de registrar ocorrências do que outro com poucos minutos. As contagens não são normalizadas pela duração. Se a cobertura for muito desigual, prefira interpretar as proporções com cautela e evite concluir que uma redução de ocorrências significa necessariamente melhoria da conexão.

[Voltar ao sumário](#sumario)

<a id="6-2-identificacao-de-horarios-criticos"></a>

### 6.2 Identificação de horários críticos

[↩ Sumário](#sumario-6-2-identificacao-de-horarios-criticos)

Horários críticos distribui as observações em vinte e quatro faixas horárias. Escolha hoje, os últimos sete dias completos ou os últimos trinta dias completos. Cada faixa apresenta a proporção de tempo classificado associada a condições problemáticas, incluindo engasgos, possível sinal enganoso e interrupção, conforme o cálculo da ferramenta. São necessários pelo menos cinco minutos classificados na faixa para apresentar um percentual.

Selecione uma faixa para examinar suas durações. Uma faixa com percentual elevado pode orientar a escolha de um horário para observação adicional. Não representa uma previsão garantida de problemas futuros. Para obter uma interpretação mais útil, acompanhe vários dias com horários semelhantes de utilização e compare a cobertura disponível. A ausência de percentual significa informação insuficiente, não ausência de problemas.

[Voltar ao sumário](#sumario)

<a id="6-3-comparacao-entre-perfis"></a>

### 6.3 Comparação entre perfis

[↩ Sumário](#sumario-6-3-comparacao-entre-perfis)

Em Observatório → Comparação entre perfis, selecione dois perfis distintos e as datas inicial e final. Consulte notas, cobertura, estabilidade, respostas e interrupções lado a lado. A seleção não altera o perfil ativo. Não há classificação automática de vencedor; horários e cobertura diferentes limitam a interpretação.

[Voltar ao sumário](#sumario)

<a id="6-4-ping-detective"></a>

### 6.4 Ping Detective

[↩ Sumário](#sumario-6-4-ping-detective)

Em Observatório → Ping Detective, selecione 7, 30 ou 90 dias e clique em Investigar. A análise usa somente o perfil ativo. Exige três dias com tempo classificado, uma hora classificada e 30 coletas. Horários recorrentes exigem três dias com pelo menos cinco minutos classificados e 20% de engasgos ou interrupções, além de 20% no conjunto elegível. Destinos exigem 20 coletas próprias, 40 nos demais, respostas não verificadas em três dias, taxa de 20% e diferença de 15 pontos percentuais. Três entradas em interrupção geram um indício adicional. Ausência de indícios não garante ausência de problemas. Não identifica causas nem responsáveis.

[Voltar ao sumário](#sumario)

<a id="6-5-ping-news"></a>

### 6.5 Ping News

[↩ Sumário](#sumario-6-5-ping-news)

Em Observatório → Ping News, escolha edição diária, semanal, mensal ou anual. Use Anterior, Seguinte e Atual para navegar por períodos de calendário; semanas começam na segunda-feira. A edição atual é parcial. O boletim reúne manchete, notas, cobertura, estabilidade, coletas, interrupções e agilidade HTTP, exclusivamente a partir do perfil ativo. Não há notícias externas, novas requisições ou diagnóstico causal. As edições são reconstruídas na consulta, não arquivadas como documentos imutáveis.

[Voltar ao sumário](#sumario)

<a id="6-6-retrospectiva-anual"></a>

### 6.6 Retrospectiva anual

[↩ Sumário](#sumario-6-6-retrospectiva-anual)

A Retrospectiva anual, em Observatório, permite consultar um ano do perfil ativo, com oito indicadores, médias mensais, destaques e uma apresentação manual em quatro quadros. A vinheta utiliza a sonoplastia existente e respeita o modo silencioso. Meses sem notas aparecem com travessão; o ano atual é parcial. Não gera novas coletas.

[Voltar ao sumário](#sumario)

<a id="6-7-livro-dos-recordes-e-evolucao-das-notas"></a>

### 6.7 Livro dos recordes e evolução das notas

[↩ Sumário](#sumario-6-7-livro-dos-recordes-e-evolucao-das-notas)

O Livro dos recordes, no menu Observatório, reúne as melhores e piores médias diárias, semanais ISO, mensais e anuais, as respostas HTTP mais rápida e mais lenta, o maior período estável e a maior interrupção observada. Use Atualizar para consultar novamente. As médias incluem períodos parciais e exibem a quantidade de notas; empates favorecem o primeiro período cronológico. Intervalos são estimados entre coletas consecutivas da mesma sessão, sem contar lacunas. Os recordes são exclusivos do perfil ativo. A menor média só aparece quando há pelo menos dois períodos válidos; não significa necessariamente uma condição crítica. Em Horários críticos, o mapa de calor semanal cruza os sete dias com as 24 horas, em dois blocos de 12 horas, usando o período selecionado. Cada célula mostra a proporção de tempo com problemas entre intervalos classificados, com mínimo de cinco minutos; selecione uma célula para consultar os tempos. Lacunas e inconclusivos não entram no percentual.

Na página Comparativos, Evolução das notas apresenta médias mensais, semanas ISO de um ano ou os últimos 30 dias. Escolha o período e o ano e pressione Consultar para atualizar. O gráfico usa a escala de zero a dez, sem unir pontos separados por lacunas. Abra Valores e quantidade de notas para consultar as amostras. Os períodos em andamento são parciais; a consulta usa apenas o perfil ativo e os registros locais.

[Voltar ao sumário](#sumario)

---

<a id="7-organizacao-dos-registros"></a>

## 7. Organização dos registros

[↩ Sumário](#sumario-7-organizacao-dos-registros)

[Voltar ao sumário](#sumario)

<a id="7-1-perfis-de-conexao"></a>

### 7.1 Perfis de conexão

[↩ Sumário](#sumario-7-1-perfis-de-conexao)

Em Configurações, Minha conexão, crie um perfil para cada rede ou contexto que deseja acompanhar separadamente. Informe um nome identificável, como Casa Wi-Fi ou Escritório. Os campos opcionais permitem registrar operadora, plano, velocidade contratada, contrato, titular, local e observações. Esses dados são fornecidos manualmente e não são obtidos automaticamente da rede.

Selecione o perfil correspondente antes de iniciar uma atividade. A troca encerra a sessão anterior e pode iniciar outra conforme a preferência de coleta automática. Ela não altera a conexão física do dispositivo. Se mudar de rede sem trocar o perfil, as novas observações continuarão associadas ao perfil selecionado. O nome apresentado no painel ajuda a evitar essa confusão.

[Voltar ao sumário](#sumario)

<a id="7-2-exclusao-de-perfis"></a>

### 7.2 Exclusão de perfis

[↩ Sumário](#sumario-7-2-exclusao-de-perfis)

Abra a edição do perfil e localize a Zona de perigo abaixo dos controles de edição. O botão Excluir perfil exige confirmação. A exclusão remove os registros associados, incluindo medições, sessões, ocorrências e anotações. O perfil padrão é recriado vazio quando excluído. Faça um backup antes de confirmar caso exista qualquer possibilidade de precisar recuperar os registros posteriormente.

[Voltar ao sumário](#sumario)

<a id="7-3-anotacoes-pessoais"></a>

### 7.3 Anotações pessoais

[↩ Sumário](#sumario-7-3-anotacoes-pessoais)

Abra Observatório, Anotações, e escolha Nova anotação. Informe data, horário, título de até cem caracteres e descrição de até quatro mil caracteres. Utilize um título objetivo, como Reunião interrompida, e descreva o que foi observado, evitando afirmar uma causa que não tenha sido confirmada. Salve o registro no perfil ativo.

A pesquisa permite localizar anotações pelo conteúdo. Utilize Editar para corrigir informações e Excluir para remover um registro mediante confirmação. As anotações aparecem também no histórico e nos relatórios, mas não modificam os indicadores de conectividade. Essa separação preserva a distinção entre observação automatizada e relato pessoal.

[Voltar ao sumário](#sumario)

<a id="7-4-diario-de-protocolos"></a>

### 7.4 Diário de protocolos

[↩ Sumário](#sumario-7-4-diario-de-protocolos)

Em Observatório → Diário de protocolos, cadastre o número, a operadora, a data do atendimento, o motivo e a situação. O prazo é opcional. Use a descrição para registrar o acompanhamento. Pesquise, filtre, edite ou exclua registros com confirmação. Prazos vencidos são protocolos abertos ou aguardando solução cujo prazo já passou. O Ping pode lembrar uma vez por dia, por perfil, sobre prazos vencidos ou nas próximas 24 horas, enquanto estiver visível e disponível. Os protocolos integram o backup e são excluídos junto com o perfil. Backups antigos sem protocolos continuam compatíveis; na restauração por substituição, protocolos atuais são apagados.

[Voltar ao sumário](#sumario)

<a id="7-5-associacao-geografica-de-perfis"></a>

### 7.5 Associação geográfica de perfis

[↩ Sumário](#sumario-7-5-associacao-geografica-de-perfis)

Em Minha Conexão, abra a edição de um perfil no local que deseja associar. Informe o raio de reconhecimento, entre 50 e 2.000 metros, e pressione Associar localização atual. Autorize o acesso solicitado pelo navegador e confira a precisão estimada. Salve o perfil para conservar a associação. Para excluir as coordenadas, utilize Remover localização e salve novamente. O raio inicial é de 100 metros; escolha um valor coerente com a dimensão do local e com a precisão obtida.

A associação não altera a rede física do dispositivo. Por exemplo, estar em casa não significa necessariamente estar conectado ao Wi-Fi residencial: o celular pode utilizar dados móveis. Se dois perfis representam redes diferentes no mesmo endereço, prefira a seleção manual, pois a posição geográfica não permite distingui-las com segurança.

[Voltar ao sumário](#sumario)

<a id="7-6-reconhecimento-assistido-e-piloto-automatico"></a>

### 7.6 Reconhecimento assistido e piloto automático

[↩ Sumário](#sumario-7-6-reconhecimento-assistido-e-piloto-automatico)

Em Configurações → Localização, escolha Desativado, Assistido ou Piloto automático. A primeira opção impede consultas automáticas; a segunda apresenta uma recomendação com os comandos Mudar perfil e Agora não; a terceira seleciona o perfil reconhecido sem confirmação adicional. Utilize Verificar localização para solicitar uma nova tentativa quando o recurso estiver habilitado.

O reconhecimento consulta a posição enquanto a página estiver visível, normalmente com intervalo de 30 segundos. São necessárias duas observações separadas por pelo menos 30 segundos. O cálculo considera a distância geográfica, a incerteza da posição atual e a precisão registrada no cadastro. Se mais de um local for possível, ou se a margem de incerteza ultrapassar o raio, o perfil permanece inalterado. A última troca é guardada nas preferências, não como um diário de trajetos.

Comece pelo modo assistido. Cadastre dois locais distintos, observe as sugestões e confirme a rede em uso antes de aceitar. Só habilite o piloto automático quando as associações se mostrarem adequadas à sua rotina. Se a localização for desconhecida, selecione manualmente o perfil correto. A troca encerra a sessão anterior e respeita a pausa manual das coletas. Não há reconhecimento garantido com a página suspensa ou fechada.

[Voltar ao sumário](#sumario)

<a id="7-7-permissoes-e-protecao-contra-trocas-indevidas"></a>

### 7.7 Permissões e proteção contra trocas indevidas

[↩ Sumário](#sumario-7-7-permissoes-e-protecao-contra-trocas-indevidas)

A localização começa desativada. No modo Sentinela, a primeira consulta de reconhecimento não exige alta precisão; a confirmação de um candidato solicita maior precisão. Falhas temporárias aumentam o intervalo de consulta progressivamente até cinco minutos. A permissão negada interrompe as consultas até nova tentativa ou retomada. Ao ocultar a página, as sugestões e confirmações pendentes são invalidadas. O aplicativo não registra trajetos nem envia coordenadas a servidores próprios; o navegador e o sistema operacional podem usar seus serviços de localização.

Antes de trocar de perfil, confira a rede efetivamente utilizada. A troca encerra a sessão anterior e respeita a pausa manual. Durante edição de perfil, restauração ou troca manual, a troca automática é bloqueada ou invalidada. A associação geográfica não é prova de identidade da rede. Para apagar coordenadas, remova a associação em Minha Conexão e salve; cópias anteriores de backup ainda podem conter os dados. Guarde os backups em local privado e nunca os inclua no repositório público.

Se a permissão tiver sido negada, revise as permissões do site no navegador e tente novamente. Em computadores sem localização precisa, a posição pode ser estimada por outros meios e não corresponder ao endereço real. Não amplie indiscriminadamente o raio para compensar esse problema: isso pode tornar locais próximos ambíguos.

[Voltar ao sumário](#sumario)

---

<a id="8-ping-e-experiencia-audiovisual"></a>

## 8. Ping e experiência audiovisual

[↩ Sumário](#sumario-8-ping-e-experiencia-audiovisual)

[Voltar ao sumário](#sumario)

<a id="8-1-personagem-e-comunicacao"></a>

### 8.1 Personagem e comunicação

[↩ Sumário](#sumario-8-1-personagem-e-comunicacao)

Ping é um personagem flutuante que acompanha a navegação e comenta as observações. Seu repertório inclui expressões faciais, gestos, comentários sobre a conexão e manifestações de humor fictício. Arraste-o com mouse ou toque para uma posição conveniente. Com foco no personagem, utilize as setas para deslocá-lo. Toque para solicitar uma fala. A posição e as preferências são armazenadas localmente.

A voz Pinglish é uma síntese eletrônica original, acompanhada de texto progressivo. Não é uma voz humana nem exige um serviço remoto de inteligência artificial. O texto transmite o conteúdo da mensagem, enquanto os sons e expressões complementam a personalidade. A nota deve acompanhar apenas comentários relacionados à leitura da conexão, não opiniões sobre temas, lembretes ou piadas.

[Voltar ao sumário](#sumario)

<a id="8-2-comedy-club-e-efeitos-tateis"></a>

### 8.2 Comedy Club e efeitos táteis

[↩ Sumário](#sumario-8-2-comedy-club-e-efeitos-tateis)

O espetáculo completo acontece a cada duas horas de programação, com oito piadas consecutivas, abertura, encerramento e anúncios aos 60, 30, 15, 5 e 1 minutos. As piadas espontâneas mantêm o intervalo mínimo de oito minutos, fora do espetáculo. O monitoramento continua durante o show. Em Configurações → Ping, é possível desligar o show completo separadamente ou iniciar oito piadas imediatamente pelo botão Show Ping Comedy Club agora, sem alterar o horário automático. A programação é local e depende de o aplicativo estar visível; ao retornar, um show vencido pode começar, sem acumular apresentações. Toque no Ping para interromper o espetáculo. Os efeitos respeitam os controles de som e vibração.

O Ping Comedy Club possui 202 piadas: 41 do pontinho e 161 de humor variado, incluindo perguntas e respostas, diálogos e monólogo. O motor alterna os dois grupos, sorteando sem repetir dentro de cada ciclo. As piadas originais do pontinho mantêm suspense de cinco segundos; as novas respeitam as pausas cadastradas. Diálogos são apresentados em falas sucessivas. Efeitos de bateria, risadas e sons sintetizados complementam a apresentação. A biblioteca local inclui seis novas reações de plateia, duas vinhetas de abertura, música de encerramento, trompete cômico, efeito de mola, toque musical e uma segunda bateria. O motor alterna gravações e seleciona reações variadas após a revelação da piada. As vinhetas antecedem a abertura e sucedem a despedida, sem competir com a voz. O controle de efeitos de plateia e seu volume também se aplicam às gravações. Os arquivos são fornecidos pelo usuário; a licença de redistribuição deve ser confirmada antes da publicação pública. As piadas espontâneas possuem frequência moderada e podem ocorrer após interações com o personagem. Em Configurações, Ping, utilize Contar uma piada agora para solicitar uma apresentação diretamente.

Os efeitos de vibração são reservados a momentos especiais, em vez de acompanhar todas as falas. A preferência permite ativá-los ou desativá-los e ajustar a intensidade percebida pela duração dos pulsos. A API do navegador não controla diretamente a potência física do motor. Utilize Testar vibração para verificar a resposta do dispositivo; a aceitação do comando não comprova que houve vibração física.

[Voltar ao sumário](#sumario)

<a id="8-3-lembretes-de-backup"></a>

### 8.3 Lembretes de backup

[↩ Sumário](#sumario-8-3-lembretes-de-backup)

O Ping lembra o usuário de proteger os registros quando não existe salvamento confirmado nas últimas duas horas. Os avisos ficam separados por pelo menos duas horas e são verificados aproximadamente a cada minuto enquanto o aplicativo está em execução. Uma fala em andamento, a abertura, a invisibilidade do personagem ou a suspensão da página podem adiar a apresentação. O aviso não interrompe uma piada nem inclui a nota da conexão.

Após salvar com sucesso, o intervalo de duas horas começa novamente. Se o aplicativo for fechado, não há garantia de aviso externo ou notificação do sistema. A preferência Lembretes de backup, ativada por padrão, permite desativar essa comunicação. O lembrete não realiza o backup automaticamente: é necessário utilizar Arquivo, Salvar, e confirmar a operação.

[Voltar ao sumário](#sumario)

<a id="8-4-agenda-e-camarim-do-comedy-club"></a>

### 8.4 Agenda e camarim do Comedy Club

[↩ Sumário](#sumario-8-4-agenda-e-camarim-do-comedy-club)

Em Observatório → Ping Comedy Club, consulte a agenda automática, a contagem regressiva, o progresso do espetáculo e os shows concluídos nesta aba. Inicie um show ou uma piada manualmente. O camarim permite visualizar os acessórios originais. Microfone, cartola, bateria e trompete acompanham momentos da apresentação. A agenda depende do aplicativo aberto e visível. Os contadores de shows desta aba reiniciam ao recarregar. Verifique a licença dos novos arquivos antes de publicar.


**Sonoplastia ampliada**

A sonoplastia inclui novas vinhetas, reações cômicas e três montagens curtas. As trilhas variam na abertura e no encerramento; os efeitos de humor variam após as piadas, com efeitos de flatulência reservados a textos com palavras relacionadas. O volume e a chave de sonoplastia existentes continuam válidos. Os créditos estão em assets/comedy-creditos.txt; confirme as licenças antes de publicar.

[Voltar ao sumário](#sumario)

<a id="8-5-coreografias-contextuais"></a>

### 8.5 Coreografias contextuais

[↩ Sumário](#sumario-8-5-coreografias-contextuais)

Motor de coreografias contextuais: o Ping combina até dois acessórios com as expressões, gestos e efeitos existentes. As cenas de comédia têm prioridade sobre lembretes e leituras. Os acessórios desaparecem automaticamente, ao cancelar uma apresentação ou ocultar a aba. O modo silencioso e a redução de movimento continuam respeitados.

[Voltar ao sumário](#sumario)

<a id="8-6-personalidades-contextuais-do-ping"></a>

### 8.6 Personalidades contextuais do Ping

[↩ Sumário](#sumario-8-6-personalidades-contextuais-do-ping)

As 12 personalidades do Ping são Detective, Jornalista, Cientista, Comediante, Mecânico, Professor, Artista, Maestro, Bibliotecário, Estatístico, Fiscal e Guardião. Toque no pequeno acessório ao lado do título de uma ferramenta para convidar o personagem a apresentar seu papel. A cena usa dois objetos, expressão e gesto do motor existente, diálogo e, em papéis selecionados, uma vinheta após a fala. O modo silencioso é respeitado. O convite não interrompe espetáculos ou lembretes e não altera medições.

[Voltar ao sumário](#sumario)

<a id="8-7-museu-do-ping"></a>

### 8.7 Museu do Ping

[↩ Sumário](#sumario-8-7-museu-do-ping)

Em Observatório → Museu do Ping, explore o acervo por categoria ou busca por nome, emoji e código. Selecione um item para ampliar. Adicione até dois acessórios ao guarda-roupa e pressione Experimentar no Ping. A cena dura sete segundos, quando o personagem estiver disponível. Expressões e gestos são apenas consultáveis. A seleção é temporária e não altera medições ou preferências. Nomes sem tradução usam a nomenclatura Unicode em inglês.

[Voltar ao sumário](#sumario)

<a id="8-8-palco-do-ping"></a>

### 8.8 Palco do Ping

[↩ Sumário](#sumario-8-8-palco-do-ping)

Em Observatório → Palco do Ping, escolha uma encenação fictícia ou Surpreenda-me. Para interromper, use Parar apresentação ou toque no Ping. Interlúdios ocasionais podem ocorrer com as piadas ativadas, quando o personagem estiver livre. O modo silencioso é respeitado; as medições continuam independentes.

[Voltar ao sumário](#sumario)

---

<a id="9-configuracoes-e-identidade-visual"></a>

## 9. Configurações e identidade visual

[↩ Sumário](#sumario-9-configuracoes-e-identidade-visual)

[Voltar ao sumário](#sumario)

<a id="9-1-preferencias-do-personagem"></a>

### 9.1 Preferências do personagem

[↩ Sumário](#sumario-9-1-preferencias-do-personagem)

Em Configurações, abra a área Ping. É possível controlar visibilidade, voz Pinglish, animações, lembretes, vibração, volume, tamanho e frequência das falas. As opções Reservado, Equilibrado, Conversador e Tagarela permitem adequar a presença do personagem à atividade. Os efeitos de plateia, o volume correspondente e as piadas possuem controles próprios. Desativar a voz não impede necessariamente a apresentação de texto.

[Voltar ao sumário](#sumario)

<a id="9-2-aparencia-e-temas"></a>

### 9.2 Aparência e temas

[↩ Sumário](#sumario-9-2-aparencia-e-temas)

A área Visual reúne Jardim, Verão, Vulcão, Ecológico, Elegante, Sol, Aço, Oceano, Místico, Café, Cereja e Extravagante. Cada tema possui modos claro e escuro, totalizando vinte e quatro combinações. Café claro é a configuração inicial. Selecione uma opção na galeria para alterar a identidade cromática. O controle de modo também está disponível no menu de acesso rápido, assim como tela cheia quando suportada.

Ping pode comentar a seleção de um tema com opiniões fictícias que variam conforme o dia. O repertório possui quinze opiniões por tema. Essas manifestações são parte da personalidade do personagem, não avaliações técnicas de acessibilidade ou qualidade da conexão. Escolha a aparência que favoreça sua leitura e conforto, independentemente da opinião apresentada.

[Voltar ao sumário](#sumario)

<a id="9-3-coletas-e-dados"></a>

### 9.3 Coletas e dados

[↩ Sumário](#sumario-9-3-coletas-e-dados)

Na área Coletas, controle o início automático e utilize os comandos de iniciar ou pausar o monitoramento. Pausar não apaga o histórico. Na área Dados, consulte as informações disponíveis sobre o armazenamento local. As preferências integram o backup, permitindo recuperar a configuração junto com os registros. A disponibilidade de determinados recursos depende das APIs oferecidas pelo navegador.

[Voltar ao sumário](#sumario)

<a id="9-4-modo-silencioso-e-atalhos"></a>

### 9.4 Modo silencioso e atalhos

[↩ Sumário](#sumario-9-4-modo-silencioso-e-atalhos)

O modo silencioso pode ser alternado pelo botão de alto-falante no menu de acesso rápido ou em Configurações → Ping. Suspende voz, vinhetas, efeitos sonoros e vibração, inclusive durante apresentações, sem modificar os volumes ou as preferências individuais. Os textos, acessórios, animações e coletas continuam disponíveis. A preferência integra o backup JSON. Os atalhos do aplicativo instalado permitem abrir Início, Histórico, Diário de protocolos e Ping Comedy Club; sua disponibilidade depende do navegador e do sistema operacional.

[Voltar ao sumário](#sumario)

<a id="9-5-expressividade-e-acessibilidade"></a>

### 9.5 Expressividade e acessibilidade

[↩ Sumário](#sumario-9-5-expressividade-e-acessibilidade)

Em Configurações → Ping, escolha Minimalista (sem mãos, acessórios ou movimentos do personagem), Discreto (até um acessório, sem interlúdios automáticos), Natural (até dois acessórios, interlúdios com intervalo mínimo de 45 minutos), Teatral (30 minutos) ou Espetacular (15 minutos). A frequência real depende da disponibilidade e da seleção aleatória. O nível não altera coletas, voz, volume ou programação do Comedy Club. A opção Exibir diálogo completo imediatamente desativa a revelação progressiva, sem alterar a sincronização sonora. As preferências são guardadas no backup; backups antigos usam Natural por padrão. No nível Minimalista a experimentação de acessórios fica indisponível.

[Voltar ao sumário](#sumario)

<a id="9-6-modo-sentinela"></a>

### 9.6 Modo Sentinela

[↩ Sumário](#sumario-9-6-modo-sentinela)

O Modo Sentinela, em Configurações → Coletas, abaixo dos controles de coleta, solicita a manutenção da tela ligada pela Screen Wake Lock API. Ative ou desative nessa seção ou pelo menu de acesso rápido. O estado informa se o bloqueio foi concedido; caso seja liberado, retorne ao primeiro plano ou toque em Tentar manter tela ligada. O Ping fica temporariamente oculto e seus sons, vibrações e apresentações são suspensos. As preferências originais são preservadas e o modo termina ao recarregar. Coletas pausadas permanecem pausadas. Não há garantia de execução em segundo plano ou com tela bloqueada. O consumo de bateria pode aumentar.

Para uma sessão prolongada, selecione o perfil correto, inicie as coletas se estiverem pausadas e ative o Sentinela. Confira se a solicitação de tela ligada foi concedida e observe o horário da última coleta. Ao terminar, desative o modo. A tela ligada pode consumir mais energia; não confunda a redução dos efeitos do Ping com uma garantia de economia total de bateria.

[Voltar ao sumário](#sumario)

---

<a id="10-design-da-gestalt-e-acessibilidade"></a>

## 10. Design da Gestalt e acessibilidade

[↩ Sumário](#sumario-10-design-da-gestalt-e-acessibilidade)

[Voltar ao sumário](#sumario)

<a id="10-1-proximidade-similaridade-e-regiao-comum"></a>

### 10.1 Proximidade, similaridade e região comum

[↩ Sumário](#sumario-10-1-proximidade-similaridade-e-regiao-comum)

A interface agrupa elementos relacionados para facilitar a compreensão. Os cartões das referências e os contadores de coletas compartilham uma região, enquanto os indicadores de qualidade ocupam outra. Essa organização aplica proximidade e região comum: informações que pertencem ao mesmo processo são percebidas como conjunto. A similaridade aparece na repetição de formas, bordas, hierarquia tipográfica e estrutura dos cartões.

Ao utilizar o aplicativo, leia primeiro o título do bloco e depois seus valores. Essa sequência reduz a necessidade de interpretar números isolados. A repetição dos padrões entre páginas facilita reconhecer controles e indicadores mesmo quando o tema é alterado. A cor não deve ser a única pista para interpretar um resultado; títulos, legendas e valores fornecem contexto adicional.

[Voltar ao sumário](#sumario)

<a id="10-2-continuidade-fechamento-e-pregnancia"></a>

### 10.2 Continuidade, fechamento e pregnância

[↩ Sumário](#sumario-10-2-continuidade-fechamento-e-pregnancia)

A linha do tempo utiliza continuidade para organizar observações em uma sequência cronológica. O alinhamento dos cartões e a repetição de intervalos visuais favorecem a leitura ordenada. O fechamento é explorado pela delimitação de painéis e pela percepção de conjuntos mesmo quando existem espaços entre elementos. As lacunas da linha do tempo, contudo, não devem ser preenchidas mentalmente como se fossem dados reais.

A pregnância, ou boa forma, orienta a preferência por estruturas simples, reconhecíveis e com poucos elementos concorrentes. O menu agrupado, os títulos diretos e a redução de textos redundantes ajudam a preservar essa organização. A compactação não deve impedir a leitura: quando necessário, a rolagem permanece disponível para acomodar telas pequenas ou ampliação de texto.

[Voltar ao sumário](#sumario)

<a id="10-3-figura-fundo-e-ponto-focal"></a>

### 10.3 Figura-fundo e ponto focal

[↩ Sumário](#sumario-10-3-figura-fundo-e-ponto-focal)

Os painéis, bordas e superfícies temáticas distinguem conteúdo e fundo. A nota, posicionada dentro do bloco de qualidade, funciona como ponto focal sem ocupar o cabeçalho global. Os valores numéricos recebem maior destaque que seus rótulos, enquanto horários e explicações complementares possuem hierarquia secundária. Essa distribuição procura equilibrar atenção e contexto, evitando que um único indicador substitua a interpretação do conjunto.

A acessibilidade é favorecida por controles identificados, navegação por teclado, legendas textuais, opções de contraste e respeito à preferência de movimento reduzido quando aplicável. Esses recursos não equivalem a uma certificação formal de conformidade. Se uma combinação visual dificultar a leitura, altere o tema ou o modo, amplie o texto e utilize a rolagem disponível. A homologação com tecnologias assistivas e dispositivos reais continua importante.

[Voltar ao sumário](#sumario)

<a id="10-4-identidade-visual-das-ferramentas"></a>

### 10.4 Identidade visual das ferramentas

[↩ Sumário](#sumario-10-4-identidade-visual-das-ferramentas)

Os menus e títulos das ferramentas usam acessórios tridimensionais locais, com tamanho padronizado. Os textos e botões continuam disponíveis; os ícones decorativos não são anunciados por leitores de tela e não aparecem na impressão. Os botões de personalidade continuam independentes.

[Voltar ao sumário](#sumario)

---

<a id="11-backup-e-restauracao"></a>

## 11. Backup e restauração

[↩ Sumário](#sumario-11-backup-e-restauracao)

[Voltar ao sumário](#sumario)

<a id="11-1-salvar-os-dados"></a>

### 11.1 Salvar os dados

[↩ Sumário](#sumario-11-1-salvar-os-dados)

Abra Arquivo, Salvar. No primeiro salvamento do dia, escolha a pasta e o arquivo sugerido Pingnet-AAAA-MM-DD.json. Nos salvamentos seguintes, o aplicativo tenta reutilizar o mesmo arquivo e a autorização correspondente. Em outro dia, sugere um novo arquivo. A operação depende da API de acesso a arquivos, disponível em navegadores desktop compatíveis. Não existe download automático alternativo nesta implementação.

O arquivo é cumulativo e reúne todos os perfis, sessões, medições, eventos, anotações, protocolos, preferências e memória do Ping. Não inclui as autorizações de acesso aos arquivos do dispositivo. Aguarde a confirmação de salvamento antes de fechar a aplicação. Guarde cópias em local seguro e, periodicamente, mantenha uma cópia separada do dispositivo principal. O JSON não é criptografado e pode conter informações pessoais cadastradas manualmente.

[Voltar ao sumário](#sumario)

<a id="11-2-abrir-e-restaurar"></a>

### 11.2 Abrir e restaurar

[↩ Sumário](#sumario-11-2-abrir-e-restaurar)

Antes de restaurar, salve uma cópia dos dados atuais e feche outras abas do Pingnet. Abra Arquivo, Abrir, selecione o JSON e leia as confirmações. A substituição integral remove os dados locais abrangidos pelo backup e os substitui pelos importados. A mesclagem preserva registros locais com identificadores coincidentes, acrescenta registros ausentes e aplica preferências e memória importadas. Escolha conforme a finalidade da recuperação.

O aplicativo valida a estrutura básica do arquivo antes de escrever os registros. Um arquivo inválido ou incompatível pode ser recusado. Após uma restauração bem-sucedida, a interface recarrega. Confira o perfil ativo, as anotações e o histórico antes de retomar o uso. Não edite manualmente o JSON sem conhecer sua estrutura; alterações indevidas podem comprometer a recuperação.

[Voltar ao sumário](#sumario)

<a id="11-3-confirmacoes-de-salvamento"></a>

### 11.3 Confirmações de salvamento

[↩ Sumário](#sumario-11-3-confirmacoes-de-salvamento)

Após salvar uma anotação, protocolo, perfil ou backup, uma confirmação temporária aparece por três segundos. O aviso de sucesso é exibido somente após a gravação efetiva; cancelamentos e falhas não geram confirmação.

A mensagem distingue o registro local, o perfil e o backup conforme a operação. Uma confirmação de anotação ou perfil não significa que um arquivo JSON externo foi atualizado. Para proteger todo o histórico, execute também o comando Salvar do menu Arquivo ou do acesso rápido.

[Voltar ao sumário](#sumario)

---

<a id="12-relatorios-e-impressao"></a>

## 12. Relatórios e impressão

[↩ Sumário](#sumario-12-relatorios-e-impressao)

Selecione o perfil desejado e abra Arquivo, Imprimir. Escolha Hoje, Ontem, Últimos sete dias (incluindo hoje), Mês atual, Ano atual, Personalizado ou Todo o histórico. Gere o relatório e confira a prévia antes de utilizar Imprimir / Salvar PDF. O navegador oferece as opções de impressora, papel e destino PDF. Utilize A4 e revise a paginação antes de confirmar.

O documento reúne identificação da conexão, indicadores, ocorrências, intervalos estimados de interrupção, anotações e metodologia. O personagem e seus controles não fazem parte da impressão. Os dados pessoais cadastrados no perfil podem aparecer no documento; revise-os antes de compartilhar. O relatório pode auxiliar a comunicação com o suporte, mas não constitui laudo certificado nem comprova responsabilidade da operadora.

[Voltar ao sumário](#sumario)

<a id="12-1-dossie-da-conexao"></a>

### 12.1 Dossiê da conexão

[↩ Sumário](#sumario-12-1-dossie-da-conexao)

Em Observatório → Dossiê da conexão, selecione o período e gere a prévia. O documento reúne identificação do perfil, notas, indicadores, ocorrências, interrupções, anotações, protocolos cadastrados no período e distribuição temporal por condição. Use Imprimir / Salvar PDF para guardar o documento. Os protocolos mostram a situação atual cadastrada, não um histórico de alterações. Confira os dados pessoais antes de compartilhar. O dossiê é um registro auxiliar, não um laudo certificado.

[Voltar ao sumário](#sumario)

<a id="12-2-exportacao-csv"></a>

### 12.2 Exportação CSV

[↩ Sumário](#sumario-12-2-exportacao-csv)

Em Arquivo → Exportar CSV, selecione medições HTTP, anotações ou protocolos, o separador e o intervalo de datas ou todo o histórico do perfil ativo. O CSV usa UTF-8 com BOM e datas UTC ISO 8601. Cada resposta HTTP ocupa uma linha. Campos ausentes ficam vazios; textos que possam ser fórmulas recebem apóstrofo de proteção. Confira o download do navegador. CSV não substitui backup JSON e pode conter dados pessoais.

[Voltar ao sumário](#sumario)

---

<a id="13-privacidade-funcionamento-offline-e-atualizacoes"></a>

## 13. Privacidade, funcionamento offline e atualizações

[↩ Sumário](#sumario-13-privacidade-funcionamento-offline-e-atualizacoes)

Os registros permanecem no navegador, principalmente em IndexedDB. Não há telemetria própria ou envio automático do histórico. As consultas externas expõem aos destinos informações técnicas normais de uma conexão HTTP, inclusive o endereço IP público. O aplicativo não coleta automaticamente IP, MAC ou SSID para seu histórico. A localização opcional serve ao reconhecimento de perfis, não ao registro de trajetos. Os dados manuais do perfil devem ser tratados com cuidado.

Depois da preparação inicial do cache, a interface, documentação, configurações, personagem e registros podem ser acessados offline. As consultas externas continuam dependendo da conectividade. Limpar dados do navegador, mudar de perfil do Chrome ou perder o dispositivo pode tornar os registros inacessíveis. A instalação como aplicativo não substitui o backup.

Em Configurações, Atualizações, solicite a verificação do Service Worker. Quando houver atualização disponível, utilize o comando de aplicação correspondente. Preserve os dados locais durante o procedimento. Não é necessário apagar o histórico para atualizar. Se houver dúvida sobre a versão em execução, consulte Ajuda, Sobre.

[Voltar ao sumário](#sumario)

<a id="13-1-cobertura-e-servidores"></a>

### 13.1 Cobertura e servidores

[↩ Sumário](#sumario-13-1-cobertura-e-servidores)

Em Observatório, Cobertura e servidores, escolha Hoje, últimos sete ou trinta dias e consulte os intervalos efetivamente observados, classificados, inconclusivos e sem monitoramento. A cobertura divide o tempo observado pelo período decorrido até a consulta. A tabela dos cinco destinos atuais mostra respostas válidas, tempo médio das respostas válidas, restrições, tempos esgotados e outras respostas não verificadas. Não mede disponibilidade isolada do servidor nem identifica a causa das falhas. Atualizar consulta somente o histórico local.

[Voltar ao sumário](#sumario)

---

<a id="14-solucao-de-problemas"></a>

## 14. Solução de problemas

[↩ Sumário](#sumario-14-solucao-de-problemas)

[Voltar ao sumário](#sumario)

<a id="14-1-monitoramento-e-indicadores"></a>

### 14.1 Monitoramento e indicadores

[↩ Sumário](#sumario-14-1-monitoramento-e-indicadores)

Se o horário da última atualização não avançar, confira se a coleta está habilitada, se a janela está ativa e se outra aba está monitorando. Uma referência em espera pode manter um resultado anterior. Aguarde novas consultas elegíveis e observe os demais destinos. Se todos os cartões permanecerem sem resposta, verifique a conexão por outros meios antes de atribuir o problema à operadora.

Se a nota apresentar travessão, aguarde respostas recentes suficientes. Se a estabilidade parecer incompatível com o percentual de respostas válidas, lembre-se de que os denominadores são diferentes. Uma faixa branca representa falta de observação, não estabilidade. Consulte a cobertura e o histórico para interpretar o resultado.

[Voltar ao sumário](#sumario)

<a id="14-2-audio-vibracao-e-arquivos"></a>

### 14.2 Áudio, vibração e arquivos

[↩ Sumário](#sumario-14-2-audio-vibracao-e-arquivos)

Em telas pequenas ou dispositivos de toque, durante coreografias com acessórios, o rosto ocupa a parte superior e os acessórios e a mão ocupam posições independentes na faixa inferior. Os três tamanhos do Ping continuam disponíveis. O personagem retorna à composição habitual quando os acessórios desaparecem.

Se a abertura não emitir som, interaja com a aplicação e confira as preferências de voz e volume. O bloqueio de reprodução automática pode impedir a vinheta. Para testar a vibração, desative o modo silencioso, ative Efeitos de vibração, ajuste a duração acima de zero e toque em Testar vibração com a tela ativa. A aceitação do comando não comprova a vibração física. Confira as configurações de vibração e Não perturbe do Android. O controle ajusta a duração dos pulsos, não a força do motor. A vibração automática requer interação prévia com a página. Computadores sem motor de vibração não produzirão efeito físico.

Se Salvar estiver indisponível, utilize um navegador desktop compatível com a API de escrita e confira a autorização do arquivo. Se a restauração for recusada, confirme que selecionou um backup do Pingnet. Se a impressão apresentar cortes, gere novamente a prévia e revise as opções de papel e escala do navegador. Preserve uma cópia dos dados antes de qualquer procedimento de manutenção.

[Voltar ao sumário](#sumario)

<a id="14-3-localizacao-e-monitoramento-prolongado"></a>

### 14.3 Localização e monitoramento prolongado

[↩ Sumário](#sumario-14-3-localizacao-e-monitoramento-prolongado)

Se o perfil não mudar, confira se existe uma associação salva, se o modo assistido ou automático está habilitado e se o navegador recebeu permissão. Compare a precisão exibida no cadastro com o raio escolhido. Aguarde o tempo de confirmação e mantenha a página visível. Em caso de ambiguidade, selecione o perfil manualmente; não interprete a ausência de troca como falha da internet.

Se a tela apagar durante o Sentinela, confira o estado do bloqueio e solicite novamente a manutenção da tela ligada. O sistema pode recusar ou liberar o bloqueio. Se o horário da última coleta não avançar, retorne ao primeiro plano e confira a opção de coleta. A lacuna deve permanecer identificada como ausência de observação, não como interrupção confirmada.

[Voltar ao sumário](#sumario)

---

<a id="15-publicacao-e-manutencao"></a>

## 15. Publicação e manutenção

[↩ Sumário](#sumario-15-publicacao-e-manutencao)

Para publicar o software, extraia o pacote e copie os arquivos da raiz e a pasta assets para a raiz do clone local do [repositório Pingnet](https://github.com/magpe-stack/Pingnet). No GitHub Desktop, confira Changes, faça Commit e Push origin. Não envie somente o ZIP nem inclua diretórios de versões anteriores ou backups pessoais. Após a publicação, verifique a atualização do PWA em Sobre. O manifest utiliza o caminho /Pingnet/. Preserve nomes, capitalização e estrutura dos recursos. A aplicação utiliza HTML, CSS, JavaScript, IndexedDB, Cache API e Web Audio API, sem bibliotecas externas obrigatórias.

Antes de uma distribuição pública definitiva, confirme as licenças dos recursos gráficos e sonoros fornecidos e as permissões de uso recorrente dos destinos externos. Teste instalação, atualização, restauração, impressão, acessibilidade e monitoramento prolongado em dispositivos reais. A documentação descreve os recursos existentes e suas limitações; não substitui a homologação prática. O objetivo da manutenção é preservar os dados, a coerência visual e a interpretação responsável das observações.

[Voltar ao sumário](#sumario)

<a id="15-1-central-de-manutencao-e-integridade"></a>

### 15.1 Central de manutenção e integridade

[↩ Sumário](#sumario-15-1-central-de-manutencao-e-integridade)

Em Configurações → Central de manutenção, use Verificar agora para consultar a estimativa de armazenamento da origem, a persistência, as contagens do banco, referências a perfis e sessões, presença dos recursos offline e último salvamento registrado. A cota é compartilhada por aplicativos da mesma origem e não corresponde ao espaço livre do dispositivo. A verificação é somente leitura e não garante integridade binária ou existência do arquivo de backup. Use Salvar backup para abrir o fluxo habitual de salvamento.

[Voltar ao sumário](#sumario)

---

### LEDs de atividade dos servidores

O LED circular identifica o servidor do ciclo ativo, desde o início da consulta até a transição efetiva para o próximo ciclo. Permanece aceso durante o intervalo de coleta, mesmo após a resposta. Usa a cor de atividade do tema e cinza-claro quando inativo. O motor procura outra referência elegível quando a próxima está indisponível. Se todas estiverem temporariamente bloqueadas, aguarda a primeira liberação, mantendo o LED do último ciclo até a transição efetiva. Todos ficam apagados quando o monitoramento para ou ainda não houve um ciclo.

## Painel experimental v84
Seis abas na tela inicial, gráfico das últimas 60 medições e 12 referências (oito experimentais). Intervalo nominal de 5 segundos, mínimo de 60 segundos por destino. Respostas sem CORS verificável não são consideradas sucesso.

### Painel inicial
Qualidade reúne notas (incluindo Tudo, histórico do perfil) e servidores; demais abas: Coletas, Latência, Estatísticas e Timeline. Respostas HTTP opacas são marcadas com asterisco e não entram na nota.

### Painel inicial
Qualidade, Latência e Estatísticas. Estatísticas reúne Coletas de hoje, Estatísticas de hoje e Timeline hoje. Sete referências foram substituídas por candidatos CORS verificáveis; homologação no navegador pendente.

### Legenda do gráfico de latência

A linha de nota usa a cor de texto do tema. As colunas usam verde (até 50 ms), verde-oliva (acima de 50 até 100 ms), amarelo-ocre (acima de 100 até 200 ms), laranja (acima de 200 até 400 ms) e vermelho (acima de 400 ms), com tonalidades ajustadas ao modo claro ou escuro. O símbolo × indica falha ou resposta não verificada. As faixas são referências visuais e não alteram a pontuação.
