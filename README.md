# Неделя 15 — Liquidity Vault: Demo Day

Итоговый продукт курса: vault на Solana, который принимает токены, выдаёт доли и размещает средства в пуле Raydium CLMM, плюс сайт с подключением кошелька. Всё работает в **devnet**.

## Для Demo Day

| | |
|---|---|
| Презентация (с заметками докладчика) | https://claude.ai/artifact/16ScReJAxvAhZfT2GBzptR |
| Сценарий демо на 5–7 минут | [docs/demo-script.md](docs/demo-script.md) |
| Вопросы и ответы для защиты | [docs/qa.md](docs/qa.md) |
| Полный сценарий Raydium в devnet (все ссылки) | `devnet-week13.json` |

![Сайт](docs/site-desktop.png)

## Что умеет сайт (`app/`)

- **Подключение кошелька** через Solana Wallet Adapter: Phantom, Solflare, Backpack (сеть Devnet).
- **Состояние vault прямо из блокчейна**: цена одной доли (`total_tokens / total_shares`), сколько внесено, режим «обычный / в рынке».
- **Где лежат деньги** — полоса: TOKEN_A в vault, TOKEN_B в vault и оценка того, что сейчас в позиции Raydium.
- **Цена пула Raydium** — читается из аккаунта пула (`sqrt_price_x64`) без SDK, и NFT позиции vault со ссылкой в Explorer.
- **Мой счёт**: создать карточку → внести TOKEN_A (сайт показывает, сколько выйдет shares) → вернуть shares и забрать TOKEN_A (или «Всё»). Пока средства в рынке, кнопки выключены, и программа тоже ответит `InMarket`.
- **Админ** видит кнопку `sync_vault`. Swap и позиции администратор запускает скриптом `scripts/raydium-devnet.ts` (неделя 13).
- Ошибки программы показываются по-человечески: код и сообщение (`ZeroAmount`, `InMarket`, …) + ссылка на транзакцию.
- Адаптив до мобильного, видимый фокус с клавиатуры, учёт `prefers-reduced-motion`.

По умолчанию открывается демо-vault недели 13 (TOKEN_A [`235PZ1pm…`](https://explorer.solana.com/address/8R2pKDrD4c83B3qum9UMPwvAagjW2zTaELVxYcFM76XT?cluster=devnet), пул [`55Di1qfn…`](https://explorer.solana.com/address/F8CzJvaUcqSygsJ2Y6oLBT1RPgefNjrqC4tFMV7m59jy?cluster=devnet)). Любой другой vault: `?mint=<TOKEN_A>`.

## Запуск

```bash
npm install
npm run web        # http://localhost:5173
```

Свой RPC (если публичный отвечает 429): `VITE_RPC=https://... npm run web`.

## Тесты

| Что | Как | Результат |
|---|---|---|
| Программа: vault, карточки, депозит, вывод, ошибки | `npm test` (локальный валидатор) | 13 passing |
| Unit-тесты формул shares | `cargo test` | 3 passing |
| Raydium: swap, slippage, позиция, комиссии, ребалансировка | `scripts/raydium-devnet.ts` на devnet | все шаги прошли, ссылки в `devnet-week13.json` |

## Структура

```
programs/liquidity_vault/src/
  lib.rs                 точки входа программы
  state.rs               VaultState, UserCard, seeds
  error.rs               ошибки
  raydium.rs             CPI в Raydium CLMM (swap_v2, open/decrease/close position)
  instructions/          initialize_vault, create_user_card, deposit, withdraw, market (недели 12–13)
tests/vault.ts           тесты недель 8–10
scripts/devnet.ts        сценарий недель 8–10 на devnet
scripts/create-pool.ts   неделя 11: токены, пул и позиция Raydium
scripts/raydium-devnet.ts недели 12–13: swap, позиция, комиссии, ребалансировка
app/                     сайт (Vite + React + Wallet Adapter)
```

Программа в devnet: [`12FLqpW7…`](https://explorer.solana.com/address/BcLsoNotWG4fGDxi9p2tPFYT7evB1FZVKjCWpTfyaBbQ?cluster=devnet). Ключи (`*-keypair.json`, `id.json`) в репозиторий не попадают.
