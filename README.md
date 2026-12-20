# RetroBeats - Front-end

Front-end da loja de beats **RetroBeats**, feito com **React + Vite** e **Tailwind CSS**, com tema dark e carrinho integrado ao WhatsApp.

## Scripts

- `npm install` – instala dependências
- `npm run dev` – roda o ambiente de desenvolvimento
- `npm run build` – build de produção
- `npm run preview` – preview do build

## Funcionalidades

- Catálogo de beats com filtros (nome, BPM, chave, categoria)
- Player fixo no rodapé com barra de progresso em vermelho
- Carrinho em sidebar com total automático
- Geração de link para WhatsApp com mensagem pré-formatada
- Tela mock de Admin para cadastro de beats

## RetroBeats - Front-End

Front-end da loja de beats **RetroBeats**, feito com **React.js**, **Vite** e **Tailwind CSS**, em dark mode com destaques em vermelho.

### Scripts

- `npm install` — instala dependências
- `npm run dev` — roda o servidor de desenvolvimento (Vite)
- `npm run build` — build para produção
- `npm run preview` — preview do build

### Funcionalidades principais

- Catálogo de beats com filtros por nome, BPM, chave e categoria.
- Cards com botão **Play/Pause** circular em vermelho e botão **Adicionar ao carrinho**.
- **Mini player fixo** no rodapé com barra de progresso em vermelho.
- **Carrinho global** (via contexto + `localStorage`), acessível em qualquer página.
- Sidebar de carrinho com cálculo automático do total e botão **"Finalizar no WhatsApp"** que gera o link com a mensagem pré-formatada.
- Tela **Admin (mock)** com formulário para cadastro de beats e upload de arquivo de áudio (somente simulação).

### Como rodar

1. Certifique-se de ter **Node.js** instalado.
2. No diretório do projeto:

```bash
npm install
npm run dev
```

3. Acesse o endereço mostrado no terminal (normalmente `http://localhost:5173`).

### Observações

- O campo de telefone usado no link do WhatsApp está como placeholder (`5500000000000`). Substitua pelo número oficial da RetroBeats em `src/utils/whatsapp.js`.
- Os arquivos de áudio em `src/data/beats.js` usam caminhos como `/audio/midnight.mp3`. Coloque seus `.mp3` reais na pasta `public/audio` com esses nomes ou ajuste os caminhos conforme necessário.

