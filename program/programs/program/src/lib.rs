use anchor_lang::prelude::*;
use anchor_lang::system_program;

declare_id!("5fTS7KUSAudsmTd7fZDYuPai5af4kWgvP2dmbP3aqhaF");

#[account]
pub struct HashRecord {
    pub hash: [u8; 32],
    pub timestamp: i64,
    pub authority: Pubkey,
}

#[derive(Accounts)]
#[instruction(hash: [u8; 32])]
pub struct StoreHash<'info> {
    #[account(
        init,
        payer = authority,
        space = 8 + 32 + 8 + 32,
        seeds = [b"hash_record", hash.as_ref()],
        bump
    )]
    pub hash_record: Account<'info, HashRecord>,
    #[account(mut)]
    pub authority: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[program]
pub mod solana_hash_registry {
    use super::*;

    pub fn store_hash(ctx: Context<StoreHash>, hash: [u8; 32]) -> Result<()> {
        let hash_record = &mut ctx.accounts.hash_record;
        hash_record.hash = hash;
        hash_record.timestamp = Clock::get()?.unix_timestamp;
        hash_record.authority = ctx.accounts.authority.key();

        msg!("Hash stored");
        Ok(())
    }
}
