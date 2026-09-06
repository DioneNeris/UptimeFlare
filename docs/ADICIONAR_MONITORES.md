# Guia: Como adicionar novos serviços ao Monitoramento (UptimeFlare)

Sempre que você quiser monitorar uma nova API, site ou sistema, você pode adicioná-lo de forma muito simples no arquivo de configuração do seu projeto. 

## Passo 1: Onde alterar?
Abra o arquivo principal de configuração, localizado na raiz do projeto:
`uptime.config.ts`

## Passo 2: Onde inserir?
Dentro do arquivo, procure pela constante `workerConfig`. Nela, você verá um array chamado `monitors`. 
Cada monitor representa um serviço que está sendo vigiado. Você precisará adicionar um novo bloco de código `{ ... }` **dentro da lista** `monitors: [ ...aqui... ]`.

## Passo 3: Código de Exemplo
Copie o bloco abaixo, preencha com as informações do seu novo serviço e cole no final da sua lista de monitores (lembre-se de colocar uma vírgula `,` após o monitor anterior):

```typescript
    {
      // [OBRIGATÓRIO] 'id' deve ser único. Não use espaços ou acentos (use snake_case).
      id: 'novo_servico_xyz',
      
      // [OBRIGATÓRIO] 'name' é o nome que vai aparecer na sua página de status pública e nos alertas do WhatsApp.
      name: 'Nome do Meu Novo Serviço',
      
      // [OBRIGATÓRIO] Método da requisição. Geralmente 'GET' para sites e APIs.
      method: 'GET',
      
      // [OBRIGATÓRIO] A URL exata que o sistema vai "pingar" a cada verificação.
      target: 'https://exemplo.com.br/api/ping',
      
      // [OPCIONAL] Texto pequeno de ajuda ao passar o mouse na página de status.
      tooltip: 'Página de vendas do novo produto',
      
      // [OPCIONAL] O link que se abre quando o usuário clica no nome do serviço na página de status.
      statusPageLink: 'https://exemplo.com.br',
      
      // [OPCIONAL] Tempo limite em milissegundos para considerar o serviço fora do ar por lentidão. (10000 = 10 segundos).
      timeout: 10000,
      
      // [OPCIONAL] Os códigos HTTP que significam "Sucesso". Se a API retornar diferente disso (ex: 500, 404), ele acusa queda.
      expectedCodes: [200, 201, 301, 302],
    }
```

## Passo 4: Como colocar no ar?
Depois de alterar e salvar o arquivo `uptime.config.ts`, basta enviar (fazer _push_) a modificação para o seu repositório no GitHub:

```bash
git add uptime.config.ts
git commit -m "feat: adiciona monitoramento do novo_servico_xyz"
git push
```

Feito isso, o GitHub Actions assumirá o comando, fará o deploy automático na Cloudflare e o novo serviço já começará a ser monitorado nos próximos minutos.
