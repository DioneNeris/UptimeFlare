# Configurando Segredos (Environment Variables) na Cloudflare

Para evitar que senhas e chaves da API do Evolution fiquem expostas no código público do GitHub, nós configuramos o `uptime.config.ts` para puxar os valores dinamicamente do ambiente da Cloudflare (usando _Secrets_).

Siga este passo a passo para cadastrar os seus dados de forma 100% segura.

## Passo 1: Acessar seu Worker/Pages na Cloudflare
1. Faça login no seu painel da [Cloudflare](https://dash.cloudflare.com).
2. No menu lateral esquerdo, clique em **Workers & Pages**.
3. Encontre e clique no projeto correspondente à sua página de status (provavelmente chamado de `uptimeflare` ou o nome que você usou na configuração).

## Passo 2: Adicionar as Variáveis de Ambiente (Secrets)
1. Dentro do projeto, vá até a aba **Settings** (Configurações).
2. No menu lateral das configurações, clique em **Variables** (Variáveis).
3. Na seção **Environment Variables**, clique em **Add variable** (Adicionar variável).
4. Você deverá adicionar as 3 variáveis abaixo. Marque o ícone de cadeado (🔒 Encrypt / Encrypt secret) para a API KEY, assim o valor ficará oculto.

### Variáveis necessárias:

- **Nome**: `EVOLUTION_API_URL`
  - **Valor**: Cole a URL completa de disparo de texto, incluindo a sua instância.
  - _Exemplo_: `https://api.sua-evolution.com/message/sendText/NOME_DA_SUA_INSTANCIA`

- **Nome**: `EVOLUTION_API_KEY`
  - **Valor**: Cole o token global ou o token da instância (apikey). Marque como 🔒 secret.
  - _Exemplo_: `B6D711FCBF4Q4FD32349032...`

- **Nome**: `WHATSAPP_NUMBER`
  - **Valor**: O número que vai receber o alerta, contendo DDI (55) e DDD. Não use espaços ou traços.
  - _Exemplo_: `5585999999999`

5. Após adicionar as 3 variáveis, clique em **Save** ou **Deploy** na Cloudflare.

## Passo 3: Reiniciar o Worker (Opcional, mas recomendado)
Para garantir que o Worker atualize a memória com as novas variáveis imediatamente, se o botão de Deploy não aparecer na etapa de salvar as variáveis:
- Vá ao repositório no GitHub.
- Acione um novo _re-run_ do último GitHub Action, ou simplesmente deixe que ele atualize no próximo check.

Pronto! Quando ocorrer qualquer queda, o sistema consultará essas chaves invisíveis e fará o disparo para o seu WhatsApp com total segurança.
