# Infraestrutura de desenvolvimento e teste

> Documento para agentes de IA e pessoas que trabalham neste projeto. Descreve **onde o projeto roda, como validar localmente e os cuidados com o deploy na Cloudflare**. Conferido em 29/11/2026.
>
> Visão geral da infraestrutura de desenvolvimento: repositório de infraestrutura `devbox-oci` (na VPS: `~/devbox-oci`).

## Onde este projeto está

| Item | Valor |
|---|---|
| Pasta na VPS de dev | `~/projects/uptime-flare` |
| Repositório | `DioneNeris/UptimeFlare` (público — fork de `lyc8503/UptimeFlare`, remote `upstream` configurado) |
| Branch de trabalho | `main` |
| Stack | Next.js + TypeScript + Cloudflare Workers / D1 (`wrangler.toml`) + Terraform (`deploy.tf`) |
| Documentação própria do projeto | `README.md`, `docs/`, `uptime.config.ts` |

## Ambiente de desenvolvimento

O desenvolvimento foi migrado do ambiente Windows/OneDrive para a **VPS de dev da Oracle** (host `oracle-dev`, Ubuntu 24.04 **ARM64**, usuário `dione`, pasta `~/projects/uptime-flare`). **Não desenvolva mais na cópia antiga do OneDrive.**

Disponível na VPS: Node 22+ (nvm), Docker, Git + GitHub CLI (`gh`), e agentes de código.

- Preview/dev local: rode `npm run dev` ou `npm run preview` na VPS e acesse via encaminhamento de portas do VS Code (aba **PORTS**) ou `ssh -L 3000:localhost:3000 oracle-dev`.
- Como este repositório é **público**, nunca commite tokens, chaves de API, IPs internos ou credenciais.

## Ambiente de teste

- O projeto tem `Dockerfile` (porta interna `8788`), podendo ser testado localmente via Docker ou, quando necessário para visualização remota protegida, no Easypanel `dev` (projeto `testes`, porta `8788`, HTTPS desligado no Easypanel, sempre `--server dev`).
- Use `npm run lint` e `npm run build` antes de qualquer push.

## Produção

O deploy de produção roda via **GitHub Actions** (`.github/workflows/deploy.yml`) para a **Cloudflare** (Terraform + Cloudflare Workers/D1).

**Regras para agentes:**
- **Atenção:** todo `push` na branch `main` (sem `[skip ci]`) aciona `.github/workflows/deploy.yml` e faz deploy automático na Cloudflare.
- Não dispare deploy de produção nem altere monitores/segredos de produção sem pedido explícito.
- Para mudanças apenas de documentação que não devem disparar deploy, use `[skip ci]` na mensagem de commit ou trabalhe em branch separada.

## Quando algo der errado

- Infraestrutura da VPS (SSH, agentes, tunnel): rode `devbox-check` e consulte `~/devbox-oci/06-recuperar-conexoes.md`.
