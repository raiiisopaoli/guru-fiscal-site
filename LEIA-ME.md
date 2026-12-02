# Guru Fiscal · Mercanet (site)

Site estático, sem IA e sem custo: as respostas vêm da memória do Guru (tarefas do Azure e análises do desenvolvimento) e de 23 fichas consolidadas. A memória fica criptografada (AES-256) em `dados.enc.json` e só abre com a senha.

## Publicar no GitHub Pages
1. Crie um repositório e envie **somente** o conteúdo da pasta `guru-fiscal-site` (`index.html` e `dados.enc.json`).
2. No repositório: Settings · Pages · Source: branch `main`, pasta `/ (root)`.
3. Abra o endereço gerado e entre com a senha.

**Não envie a pasta `ferramentas-privadas` para o repositório**: `fichas.json` está em texto aberto.

## Atualizar a memória ou trocar a senha
1. No Guru do Claude, Memória do Guru · Exportar memória (JSON).
2. No terminal, dentro desta pasta: `node ferramentas-privadas/gerar-dados.mjs "NOVA_SENHA" caminho/guru-memoria.json`
3. Envie o novo `guru-fiscal-site/dados.enc.json` ao repositório.

Para mudar respostas, edite `ferramentas-privadas/fichas.json` e rode o passo 2.

## Observações
- Clientes, checklists, modelos do simulador e resumos de reunião ficam salvos só no navegador. Use Exportar/Importar em Cenários de Clientes para levar a outro computador.
- "Lembrar neste navegador" guarda a senha localmente; não use em computador compartilhado.
