//! Liquidity Vault — учебный DeFi-vault на Solana.
//!
//! Недели 8–13: каркас, депозит, вывод через CPI, swap и позиция в Raydium CLMM. Программа сама владеет деньгами через PDA:
//! настройки vault, share-токен, хранилище токенов и карточка пользователя.

use anchor_lang::prelude::*;

pub mod error;
pub mod instructions;
pub mod raydium;
pub mod state;

pub use instructions::*;
pub use state::*;

declare_id!("BcLsoNotWG4fGDxi9p2tPFYT7evB1FZVKjCWpTfyaBbQ");

#[program]
pub mod liquidity_vault {
    use super::*;

    /// Один раз создаёт настройки vault, share-токен и хранилище токенов.
    pub fn initialize_vault(ctx: Context<InitializeVault>) -> Result<()> {
        instructions::initialize_vault::handler(ctx)
    }

    /// Пользователь создаёт свою карточку («открывает позицию»).
    pub fn create_user_card(ctx: Context<CreateUserCard>) -> Result<()> {
        instructions::create_user_card::handler(ctx)
    }

    /// Пользователь вносит токены и получает share-токены — свою долю в vault.
    pub fn deposit(ctx: Context<Deposit>, amount: u64) -> Result<()> {
        instructions::deposit::handler(ctx, amount)
    }

    /// Пользователь возвращает share-токены и забирает свою долю токенов.
    pub fn withdraw(ctx: Context<Withdraw>, shares: u64) -> Result<()> {
        instructions::withdraw::handler(ctx, shares)
    }

    /// Админ один раз задаёт второй токен пары и создаёт для него хранилище vault.
    pub fn add_pair_token(ctx: Context<AddPairToken>) -> Result<()> {
        instructions::market::handle_add_pair_token(ctx)
    }

    /// Неделя 12: vault меняет токены через пул Raydium CLMM (amount_in = u64::MAX — весь баланс).
    pub fn swap<'info>(ctx: Context<'info, Swap<'info>>, amount_in: u64, min_amount_out: u64, a_to_b: bool) -> Result<()> {
        instructions::market::handle_swap(ctx, amount_in, min_amount_out, a_to_b)
    }

    /// Вернуть vault в обычный режим, когда всё снова в TOKEN_A.
    pub fn sync_vault(ctx: Context<SyncVault>) -> Result<()> {
        instructions::market::handle_sync_vault(ctx)
    }

    /// Неделя 13: открыть позицию Raydium CLMM в диапазоне [tick_lower, tick_upper].
    #[allow(clippy::too_many_arguments)]
    pub fn open_position<'info>(
        ctx: Context<'info, OpenPosition<'info>>,
        tick_lower: i32, tick_upper: i32, tick_array_lower_start: i32, tick_array_upper_start: i32,
        amount_a_max: u64, amount_b_max: u64, base_a: bool,
    ) -> Result<()> {
        instructions::market::handle_open_position(ctx, tick_lower, tick_upper, tick_array_lower_start, tick_array_upper_start, amount_a_max, amount_b_max, base_a)
    }

    /// Забрать накопленные комиссии позиции в vault.
    pub fn collect_fees<'info>(ctx: Context<'info, ManagePosition<'info>>) -> Result<()> {
        instructions::market::handle_collect_fees(ctx)
    }

    /// Вывести всю ликвидность и закрыть позицию.
    pub fn close_position<'info>(ctx: Context<'info, ManagePosition<'info>>, amount_a_min: u64, amount_b_min: u64) -> Result<()> {
        instructions::market::handle_close_position(ctx, amount_a_min, amount_b_min)
    }
}
