<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1qvEfQVaRMxAVYGG_c4WU-FiQypeMGvB0

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Navegação baseada em páginas

O aplicativo agora utiliza o `react-router-dom` para expor páginas reais na navegação. As principais rotas são:

| Rota | Descrição |
| --- | --- |
| `/login` | Tela de autenticação para usuários existentes. |
| `/register` | Tela de cadastro de novos usuários. |
| `/` | Dashboard principal exibido após o login. |
| `/aulas` | Listagem de aulas e materiais disponíveis. |
| `/aulas/:courseId` | Página de uma aula específica, com suporte a navegação entre aulas. |
| `/minha-equipe` | Gestão da equipe (gerentes e frentistas) do revendedor autenticado. |

As rotas protegidas redirecionam automaticamente usuários não autenticados para `/login`, garantindo URLs distintas para cada seção do portal.
