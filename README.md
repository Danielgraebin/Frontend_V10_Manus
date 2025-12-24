# ORKIO Frontend

Frontend limpo e robusto para a plataforma ORKIO, desenvolvido com React 19 + Vite + Wouter, otimizado para deploy estático no Railway.

## 🚀 Características

- **Autenticação Determinística**: Fluxo claro de login com redirecionamento automático por role
- **Roteamento por Role**: User (`/app`) e Admin (`/admin`) com proteção de rota
- **Configuração de Runtime**: Suporta `VITE_ORKIO_API_BASE` para diferentes ambientes
- **Deploy Estático**: Funciona como SPA estática no Railway ou qualquer servidor HTTP
- **UI Moderna**: Tailwind CSS + shadcn/ui com tema dark por padrão

## 📋 Rotas

| Rota | Descrição | Autenticação |
|------|-----------|--------------|
| `/login` | Página de login | Não requer |
| `/app` | Console do Usuário | Requer role=user |
| `/admin` | Console do Admin | Requer role=admin |
| `/` | Redireciona para `/login` | — |

## 🏗️ Estrutura do Projeto

```
client/
  public/
    config.js          # Configuração de runtime
  src/
    lib/
      api.ts           # Cliente HTTP com tokens
    contexts/
      AuthContext.tsx  # Gerenciamento de autenticação
      ThemeContext.tsx # Gerenciamento de tema
    components/
      RouteGuards.tsx  # Proteção de rotas
      ui/              # shadcn/ui components
    pages/
      Login.tsx        # Página de login
      UserConsole.tsx  # Console do usuário
      AdminConsole.tsx # Console do admin
      NotFound.tsx     # 404
    App.tsx            # Roteamento principal
    main.tsx           # Entry point
    index.css          # Estilos globais
  index.html           # HTML principal
package.json
server/                # Servidor Node.js para produção
```

## 🔧 Desenvolvimento

### Instalação

```bash
npm install
```

### Dev Server

```bash
npm run dev
```

Acesse `http://localhost:3000`

### Build

```bash
npm run build
```

Gera:
- `dist/public/` - Arquivos estáticos (HTML, CSS, JS)
- `dist/index.js` - Servidor Node.js para produção

## 🚀 Deploy no Railway

### 1. Configurar Variáveis de Ambiente

No Railway, defina:

```
VITE_ORKIO_API_BASE=https://seu-backend.up.railway.app
```

### 2. Build Command

```bash
npm run build
```

### 3. Start Command

```bash
npm start
```

### 4. Port

Railway automaticamente detectará a porta via `process.env.PORT` (padrão: 3000)

## 🔐 Fluxo de Autenticação

1. Usuário acessa `/login`
2. Informa email + senha
3. Frontend tenta `POST /api/auth/login` (user)
4. Se falhar, tenta `POST /api/admin/login` (admin)
5. Salva token em `localStorage`
6. Carrega `GET /api/me` para obter role
7. Redireciona:
   - `role === "admin"` → `/admin`
   - `role === "user"` → `/app`

## 📝 Endpoints Esperados do Backend

### Autenticação

- `POST /api/auth/login` - Login de usuário
- `POST /api/admin/login` - Login de admin
- `GET /api/me` - Dados do usuário autenticado (requer Bearer token)

### Admin

- `GET /api/admin/users` - Lista de usuários
- `POST /api/admin/users/:id/approve` - Aprovar usuário
- `POST /api/admin/users/:id/reject` - Rejeitar usuário
- `POST /api/admin/openai-key` - Salvar chave OpenAI

## 🎨 Customização

### Tema

Edite `client/src/index.css` para mudar cores e fontes:

```css
:root {
  --primary: oklch(...);
  --background: oklch(...);
  /* ... */
}
```

### Componentes

Use shadcn/ui components de `client/src/components/ui/`:

```tsx
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
```

## 🧪 Testes

Credenciais de demonstração (configure no backend):

- **Usuário**: `user@orkio.com` / `password123`
- **Admin**: `admin@orkio.com` / `password123`

## 📦 Dependências Principais

- **React 19** - Framework
- **Vite 7** - Build tool
- **Wouter** - Roteamento client-side
- **Tailwind CSS 4** - Estilização
- **shadcn/ui** - Componentes UI
- **Sonner** - Notificações
- **Lucide React** - Ícones

## 🔄 CI/CD

O projeto está pronto para:
- GitHub Actions
- Railway CI/CD
- Vercel
- Netlify

Basta fazer push para o repositório e configurar as variáveis de ambiente.

## 📄 Licença

MIT

## 🤝 Suporte

Para dúvidas ou issues, consulte a documentação do backend ORKIO.
