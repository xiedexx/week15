/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/liquidity_vault.json`.
 */
export type LiquidityVault = {
  "address": "BcLsoNotWG4fGDxi9p2tPFYT7evB1FZVKjCWpTfyaBbQ",
  "metadata": {
    "name": "liquidityVault",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Liquidity Vault: учебный DeFi-vault на Solana (Anchor)"
  },
  "instructions": [
    {
      "name": "addPairToken",
      "docs": [
        "Админ один раз задаёт второй токен пары и создаёт для него хранилище vault."
      ],
      "discriminator": [
        224,
        145,
        52,
        153,
        167,
        94,
        18,
        90
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultState",
          "writable": true
        },
        {
          "name": "tokenMintB"
        },
        {
          "name": "vaultTokenAccountB",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  116,
                  111,
                  107,
                  101,
                  110,
                  115,
                  95,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "vaultState.tokenMint",
                "account": "vaultState"
              }
            ]
          }
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "closePosition",
      "docs": [
        "Вывести всю ликвидность и закрыть позицию."
      ],
      "discriminator": [
        123,
        134,
        81,
        0,
        49,
        68,
        98,
        98
      ],
      "accounts": [
        {
          "name": "admin",
          "docs": [
            "mut: при close_position админу возвращается рента"
          ],
          "writable": true,
          "signer": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultState",
          "writable": true
        },
        {
          "name": "tokenMint",
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "tokenMintB",
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultTokenAccount",
          "writable": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultTokenAccountB",
          "writable": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "positionNftMint",
          "writable": true
        },
        {
          "name": "positionNftAccount",
          "writable": true
        },
        {
          "name": "personalPosition",
          "writable": true
        },
        {
          "name": "poolState",
          "writable": true
        },
        {
          "name": "tickArrayLower",
          "writable": true
        },
        {
          "name": "tickArrayUpper",
          "writable": true
        },
        {
          "name": "poolVaultA",
          "writable": true
        },
        {
          "name": "poolVaultB",
          "writable": true
        },
        {
          "name": "clmmProgram",
          "address": "DRayAUgENGQBKVaX8owNhgzkEDyoHTGVEGHVJT1E9pfH"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "tokenProgram2022",
          "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"
        },
        {
          "name": "memoProgram",
          "address": "MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr"
        }
      ],
      "args": [
        {
          "name": "amountAMin",
          "type": "u64"
        },
        {
          "name": "amountBMin",
          "type": "u64"
        }
      ]
    },
    {
      "name": "collectFees",
      "docs": [
        "Забрать накопленные комиссии позиции в vault."
      ],
      "discriminator": [
        164,
        152,
        207,
        99,
        30,
        186,
        19,
        182
      ],
      "accounts": [
        {
          "name": "admin",
          "docs": [
            "mut: при close_position админу возвращается рента"
          ],
          "writable": true,
          "signer": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultState",
          "writable": true
        },
        {
          "name": "tokenMint",
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "tokenMintB",
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultTokenAccount",
          "writable": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultTokenAccountB",
          "writable": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "positionNftMint",
          "writable": true
        },
        {
          "name": "positionNftAccount",
          "writable": true
        },
        {
          "name": "personalPosition",
          "writable": true
        },
        {
          "name": "poolState",
          "writable": true
        },
        {
          "name": "tickArrayLower",
          "writable": true
        },
        {
          "name": "tickArrayUpper",
          "writable": true
        },
        {
          "name": "poolVaultA",
          "writable": true
        },
        {
          "name": "poolVaultB",
          "writable": true
        },
        {
          "name": "clmmProgram",
          "address": "DRayAUgENGQBKVaX8owNhgzkEDyoHTGVEGHVJT1E9pfH"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "tokenProgram2022",
          "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"
        },
        {
          "name": "memoProgram",
          "address": "MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr"
        }
      ],
      "args": []
    },
    {
      "name": "createUserCard",
      "docs": [
        "Пользователь создаёт свою карточку («открывает позицию»)."
      ],
      "discriminator": [
        25,
        67,
        231,
        22,
        28,
        170,
        76,
        39
      ],
      "accounts": [
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "vaultState"
        },
        {
          "name": "userCard",
          "docs": [
            "Адрес карточки вычисляется из vault и пользователя, поэтому у одного",
            "пользователя в одном vault она может быть только одна."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  101,
                  114,
                  95,
                  99,
                  97,
                  114,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "vaultState"
              },
              {
                "kind": "account",
                "path": "user"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "deposit",
      "docs": [
        "Пользователь вносит токены и получает share-токены — свою долю в vault."
      ],
      "discriminator": [
        242,
        35,
        198,
        137,
        82,
        225,
        242,
        182
      ],
      "accounts": [
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "vaultState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "tokenMint"
              }
            ]
          }
        },
        {
          "name": "userCard",
          "docs": [
            "Без карточки депозит невозможен: аккаунт по этим seeds должен существовать."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  101,
                  114,
                  95,
                  99,
                  97,
                  114,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "vaultState"
              },
              {
                "kind": "account",
                "path": "user"
              }
            ]
          }
        },
        {
          "name": "tokenMint",
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "shareMint",
          "writable": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultTokenAccount",
          "writable": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "userTokenAccount",
          "writable": true
        },
        {
          "name": "userShareAccount",
          "writable": true
        },
        {
          "name": "tokenProgram"
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "initializeVault",
      "docs": [
        "Один раз создаёт настройки vault, share-токен и хранилище токенов."
      ],
      "discriminator": [
        48,
        191,
        163,
        44,
        71,
        129,
        63,
        164
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "tokenMint"
        },
        {
          "name": "vaultState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "tokenMint"
              }
            ]
          }
        },
        {
          "name": "vaultTokenAccount",
          "docs": [
            "Хранилище: токен-аккаунт, которым владеет PDA vault."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  116,
                  111,
                  107,
                  101,
                  110,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "tokenMint"
              }
            ]
          }
        },
        {
          "name": "shareMint",
          "docs": [
            "Share-токен: выпускать его может только PDA vault."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  104,
                  97,
                  114,
                  101,
                  95,
                  109,
                  105,
                  110,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "tokenMint"
              }
            ]
          }
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "openPosition",
      "docs": [
        "Неделя 13: открыть позицию Raydium CLMM в диапазоне [tick_lower, tick_upper]."
      ],
      "discriminator": [
        135,
        128,
        47,
        77,
        15,
        152,
        240,
        49
      ],
      "accounts": [
        {
          "name": "admin",
          "docs": [
            "Админ платит ренту за NFT и служебные аккаунты Raydium."
          ],
          "writable": true,
          "signer": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultState",
          "writable": true
        },
        {
          "name": "tokenMint",
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "tokenMintB",
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultTokenAccount",
          "writable": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultTokenAccountB",
          "writable": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "positionNftMint",
          "docs": [
            "Новый NFT позиции (новый keypair, подписывает)."
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "positionNftAccount",
          "writable": true
        },
        {
          "name": "personalPosition",
          "writable": true
        },
        {
          "name": "poolState",
          "writable": true
        },
        {
          "name": "tickArrayLower",
          "writable": true
        },
        {
          "name": "tickArrayUpper",
          "writable": true
        },
        {
          "name": "poolVaultA",
          "writable": true
        },
        {
          "name": "poolVaultB",
          "writable": true
        },
        {
          "name": "clmmProgram",
          "address": "DRayAUgENGQBKVaX8owNhgzkEDyoHTGVEGHVJT1E9pfH"
        },
        {
          "name": "rent",
          "address": "SysvarRent111111111111111111111111111111111"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "tokenProgram2022",
          "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"
        }
      ],
      "args": [
        {
          "name": "tickLower",
          "type": "i32"
        },
        {
          "name": "tickUpper",
          "type": "i32"
        },
        {
          "name": "tickArrayLowerStart",
          "type": "i32"
        },
        {
          "name": "tickArrayUpperStart",
          "type": "i32"
        },
        {
          "name": "amountAMax",
          "type": "u64"
        },
        {
          "name": "amountBMax",
          "type": "u64"
        },
        {
          "name": "baseA",
          "type": "bool"
        }
      ]
    },
    {
      "name": "swap",
      "docs": [
        "Неделя 12: vault меняет токены через пул Raydium CLMM (amount_in = u64::MAX — весь баланс)."
      ],
      "discriminator": [
        248,
        198,
        158,
        145,
        225,
        117,
        135,
        200
      ],
      "accounts": [
        {
          "name": "admin",
          "signer": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultState",
          "writable": true
        },
        {
          "name": "tokenMint",
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "tokenMintB",
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultTokenAccount",
          "writable": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultTokenAccountB",
          "writable": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "poolState",
          "writable": true
        },
        {
          "name": "ammConfig"
        },
        {
          "name": "observationState",
          "writable": true
        },
        {
          "name": "poolVaultA",
          "writable": true
        },
        {
          "name": "poolVaultB",
          "writable": true
        },
        {
          "name": "clmmProgram",
          "address": "DRayAUgENGQBKVaX8owNhgzkEDyoHTGVEGHVJT1E9pfH"
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "tokenProgram2022",
          "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"
        },
        {
          "name": "memoProgram",
          "address": "MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr"
        }
      ],
      "args": [
        {
          "name": "amountIn",
          "type": "u64"
        },
        {
          "name": "minAmountOut",
          "type": "u64"
        },
        {
          "name": "aToB",
          "type": "bool"
        }
      ]
    },
    {
      "name": "syncVault",
      "docs": [
        "Вернуть vault в обычный режим, когда всё снова в TOKEN_A."
      ],
      "discriminator": [
        19,
        211,
        150,
        118,
        94,
        208,
        138,
        204
      ],
      "accounts": [
        {
          "name": "admin",
          "signer": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultState",
          "writable": true
        },
        {
          "name": "vaultTokenAccount",
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultTokenAccountB",
          "relations": [
            "vaultState"
          ]
        }
      ],
      "args": []
    },
    {
      "name": "withdraw",
      "docs": [
        "Пользователь возвращает share-токены и забирает свою долю токенов."
      ],
      "discriminator": [
        183,
        18,
        70,
        156,
        148,
        109,
        161,
        34
      ],
      "accounts": [
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "vaultState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "tokenMint"
              }
            ]
          }
        },
        {
          "name": "userCard",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  101,
                  114,
                  95,
                  99,
                  97,
                  114,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "vaultState"
              },
              {
                "kind": "account",
                "path": "user"
              }
            ]
          }
        },
        {
          "name": "tokenMint",
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "shareMint",
          "writable": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "vaultTokenAccount",
          "writable": true,
          "relations": [
            "vaultState"
          ]
        },
        {
          "name": "userTokenAccount",
          "writable": true
        },
        {
          "name": "userShareAccount",
          "writable": true
        },
        {
          "name": "tokenProgram"
        }
      ],
      "args": [
        {
          "name": "shares",
          "type": "u64"
        }
      ]
    }
  ],
  "accounts": [
    {
      "name": "userCard",
      "discriminator": [
        99,
        156,
        133,
        85,
        192,
        58,
        202,
        10
      ]
    },
    {
      "name": "vaultState",
      "discriminator": [
        228,
        196,
        82,
        165,
        98,
        210,
        235,
        152
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "zeroAmount",
      "msg": "Сумма должна быть больше нуля"
    },
    {
      "code": 6001,
      "name": "sharesTooSmall",
      "msg": "Депозит слишком мал: share-токенов вышло бы 0"
    },
    {
      "code": 6002,
      "name": "vaultEmpty",
      "msg": "В vault нет shares"
    },
    {
      "code": 6003,
      "name": "withdrawTooSmall",
      "msg": "Вывод слишком мал: токенов вышло бы 0"
    },
    {
      "code": 6004,
      "name": "mathOverflow",
      "msg": "Переполнение при расчёте"
    },
    {
      "code": 6005,
      "name": "unauthorized",
      "msg": "Только администратор vault"
    },
    {
      "code": 6006,
      "name": "pairAlreadySet",
      "msg": "Пара токенов уже задана"
    },
    {
      "code": 6007,
      "name": "pairNotSet",
      "msg": "Пара токенов ещё не задана"
    },
    {
      "code": 6008,
      "name": "wrongPool",
      "msg": "Пул не той пары или не той программы"
    },
    {
      "code": 6009,
      "name": "inMarket",
      "msg": "Средства vault в рынке: депозит и вывод на паузе"
    },
    {
      "code": 6010,
      "name": "tokenBNotZero",
      "msg": "На vault ещё есть TOKEN_B"
    },
    {
      "code": 6011,
      "name": "positionAlreadyOpen",
      "msg": "Позиция уже открыта"
    },
    {
      "code": 6012,
      "name": "positionOpen",
      "msg": "Позиция открыта — сначала закройте её"
    },
    {
      "code": 6013,
      "name": "noOpenPosition",
      "msg": "Нет открытой позиции (или это чужая позиция)"
    }
  ],
  "types": [
    {
      "name": "userCard",
      "docs": [
        "Карточка пользователя. PDA: [\"user_card\", vault, owner]."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "deposited",
            "docs": [
              "Сколько токенов пользователь внёс и ещё не забрал."
            ],
            "type": "u64"
          },
          {
            "name": "shares",
            "docs": [
              "Сколько share-токенов он получил и ещё не вернул."
            ],
            "type": "u64"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "vaultState",
      "docs": [
        "Настройки vault. PDA: [\"vault\", token_mint]."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "admin",
            "docs": [
              "Администратор (платит за создание, позже управляет средствами)."
            ],
            "type": "pubkey"
          },
          {
            "name": "tokenMint",
            "docs": [
              "Токен, который принимает vault."
            ],
            "type": "pubkey"
          },
          {
            "name": "vaultTokenAccount",
            "docs": [
              "Хранилище токенов (его владелец — PDA vault)."
            ],
            "type": "pubkey"
          },
          {
            "name": "shareMint",
            "docs": [
              "Share-токен (mint authority — PDA vault)."
            ],
            "type": "pubkey"
          },
          {
            "name": "totalTokens",
            "docs": [
              "Сколько токенов vault считает своими."
            ],
            "type": "u64"
          },
          {
            "name": "totalShares",
            "docs": [
              "Сколько share-токенов выпущено."
            ],
            "type": "u64"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "tokenMintB",
            "docs": [
              "Неделя 12: второй токен пары (TOKEN_B пула) и его хранилище."
            ],
            "type": "pubkey"
          },
          {
            "name": "vaultTokenAccountB",
            "type": "pubkey"
          },
          {
            "name": "inMarket",
            "docs": [
              "Деньги «в рынке» (был swap или открыта позиция): депозит и вывод на паузе."
            ],
            "type": "bool"
          },
          {
            "name": "positionNft",
            "docs": [
              "Неделя 13: NFT открытой позиции Raydium (Pubkey::default() — позиции нет)."
            ],
            "type": "pubkey"
          },
          {
            "name": "positionPool",
            "type": "pubkey"
          }
        ]
      }
    }
  ]
};
