# CI/CD e Publicacao

Este projeto esta configurado para:

- validar `lint` e `build` em qualquer `push` e `pull request`
- gerar deploy de preview na Vercel para qualquer branch diferente de `main`
- gerar deploy de producao na Vercel quando houver `push` na `main`

## Workflows

- `.github/workflows/ci.yml`
- `.github/workflows/vercel-preview.yml`
- `.github/workflows/vercel-production.yml`

## Secrets necessarios no GitHub

Adicione estes secrets no repositorio em `Settings > Secrets and variables > Actions`:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

## Como obter os valores da Vercel

1. Faça login na Vercel com a CLI:

```bash
vercel login
```

2. Na raiz do projeto, vincule a pasta ao projeto da Vercel:

```bash
vercel link
```

3. Abra o arquivo gerado em `.vercel/project.json` e copie:

- `orgId` para `VERCEL_ORG_ID`
- `projectId` para `VERCEL_PROJECT_ID`

4. Gere um token em:

- `Vercel Dashboard > Settings > Tokens`

Use esse valor em `VERCEL_TOKEN`.

## Fluxo esperado

### Preview

- criou ou atualizou uma branch
- fez `push`
- GitHub Actions roda `vercel-preview.yml`
- Vercel gera uma URL de preview

### Producao

- merge na `main`
- GitHub Actions roda `vercel-production.yml`
- Vercel gera deploy de producao

## Referencias oficiais

- Vercel KB: https://vercel.com/kb/guide/how-can-i-use-github-actions-with-vercel
- Vercel Docs: https://vercel.com/docs/git/vercel-for-github
