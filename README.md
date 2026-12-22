# Hangman Legends — League of Legends

Jogo da forca com a temática de League of Legends: adivinhe o nome de um campeão sorteado aleatoriamente antes de o boneco ser completado. A arte do campeão começa borrada e vai ficando mais nítida conforme você acerta as letras. As pontuações são enviadas para uma API de ranking (Node + MongoDB, em um repositório separado).

## Screenshot

![Nova partida no Hangman Legends](./public/preview.png)

## Como jogar

- Clique nas teclas da tela ou use o teclado físico (A–Z) para chutar letras.
- Cada erro desenha uma parte do boneco; com **6 erros** a rodada é perdida.
- Acentos são ignorados (basta chutar `A` para `Á`), e espaços, apóstrofos, pontos e `&` já aparecem revelados.
- Ao fim da rodada, pressione **Enter** (ou o botão do modal) para começar uma nova partida.
- Na primeira visita você escolhe um nick, salvo no navegador (`localStorage`) e usado no ranking.

### Pontuação

- **Vitória:** `(tamanho do nome − letras repetidas − erros + 6) × 10`
- **Derrota:** `−100`

## ⚙️ Como rodar localmente

### 📋 Pré-requisitos

- Node.js 20.19+ ou 22.12+ (exigido pelo Vite 8)
- npm
- Opcional: a API de ranking rodando (Node + MongoDB) para salvar e exibir pontuações

### 🚀 Instalação

```bash
# Clone o repositório
git clone https://github.com/f3gomes/hangman-game.git
cd hangman-game

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
```

### 🔑 Variáveis de ambiente

| Variável             | Descrição                                                                                                                                                                               |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_API_CHAMPIONS` | URL do `champion.json` do Data Dragon da Riot, ex.: `https://ddragon.leagueoflegends.com/cdn/16.24.1/data/pt_BR/champion.json` (versões em `https://ddragon.leagueoflegends.com/api/versions.json`). |
| `VITE_API_KEY`       | Apesar do nome, é a **URL base da API de ranking** (usa `GET /ranking` e `POST /ranking/new` com `{ nick, points }`).                                                                     |

Sem `VITE_API_CHAMPIONS` o jogo não consegue sortear campeões. Sem `VITE_API_KEY` o jogo funciona, mas o ranking não carrega nem salva pontuações.

### 📜 Scripts

```bash
npm run dev      # servidor de desenvolvimento (exposto na rede local)
npm run build    # checagem de tipos (tsc) + build de produção em dist/
npm run preview  # serve o build de produção
```

## Stack utilizada

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Motion](https://motion.dev/) (animações)
- [Data Dragon](https://developer.riotgames.com/docs/lol#data-dragon) (dados e artes dos campeões)
- [MongoDB](https://www.mongodb.com/) (na API de ranking)

## Licença

[CC0 1.0 Universal](./LICENSE)

League of Legends e todos os seus atributos são marcas da Riot Games, Inc. Este é um projeto de fã, sem afiliação com a Riot Games.
