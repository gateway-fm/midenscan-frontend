export const BLOCK_NUMBER = "The order of the block on the chain.";
export const BLOCK_COMMITMENT = "The commitment that identifies the block.";
export const BLOCK_TIMESTAMP =
  "The date and time when the block is constructed.";
export const BLOCK_AGE = "How long ago the block was constructed.";

export const ACCOUNT_UPDATE_PAGE_DESCRIPTION =
  "Account state updates on the Miden blockchain.";

export const NOTES_PAGE_DESCRIPTION = "Notes on the Miden blockchain.";

export const BLOCKS_PAGE_DESCRIPTION =
  "Blocks of data on the Miden blockchain.";

export const ACCOUNT_PAGE_DESCRIPTION =
  "Accounts represent a user or an autonomous smart contract.";

export const NOTE_PAGE_DESCRIPTION =
  "Notes interact with, and transfer assets between, accounts.";

export const TRANSACTION_ACCOUNT_BECH =
  "ID of the account updated by the transaction.";
export const TRANSACTION_BLOCK_NUMBER =
  "Number of the block in which the transaction was committed.";

export const ACCOUNT_TYPE = "The type of account: regular or facuets. ";

export const ACCOUNT_BECH = "A bech32 unique identifier for an account.";
export const ACCOUNT_ID = "A unique identifier for an account.";

export const CHAIN_COMMITMENT = "The commitment hash of the blockchain.";

export const ACCOUNT_ROOT = "The root hash of the account tree.";

export const NULLIFIER_ROOT = "The root hash of the nullifier tree.";

export const NOTE_ROOT = "The root hash of the note tree.";

export const TX_COMMITMENT = "The tx commitment of the batch tree.";

export const PROOF_COMMITMENT = "The commitment of the zk proof.";

export const NOTE_TYPE =
  "Describes the note’s storage mode, either public or private.";

export const NOTE_ID = "A unique identifier for a note.";

export const BATCH_INDEX = "The index of the batch in the block.";

export const NOTE_INDEX_IN_BATCH = "The index of the note in the batch.";

export const RECEIPIENT = "The account that receives the note.";

export const SENDER = "The account that sent the note.";

export const NOTE_TAG =
  "Tags are part of the note metadata and are represented by a Felt.";

export const NOTE_NULLIFIER = "The nullifier of the note.";

export const NOTE_PUBLIC =
  "Note stored on-chain in the note database with all data publicly visible for everyone.";

export const NOTE_PRIVATE =
  "Note stored off-chain by committing only the note hash to the note database.";

export const NOTE_COMMITTED_BLOCK_NUMBER =
  "Number of the block in which the note was created";

export const ACCOUNT_STATE_COMMITMENT = "The commitment of the account state.";

export const ACCOUNT_NONCE_DELTA =
  "The amount by which the nonce was incremented.";

export const ACCOUNT_COMMITTED_BLOCK_NUMBER =
  "The block number when the account was committed.";

export const ACCOUNT_PUBLIC =
  "Accounts with public state: The actual state is stored on-chain.";

export const ACCOUNT_PRIVATE =
  "Accounts with private state: Only the hash of the account is stored on-chain.";

export const NULLIFIER =
  "Nullifiers provide information on whether a specific note has been consumed.";

export const NUM_TXS = "The number of transactions in the block.";

// TODO is this true?
export const FAUCET_PREFIX_ID = "A unique identifier for a faucet account.";
export const FAUCET_ACCOUNT_BECH = "A bech32 unique identifier for a faucet account.";

export const OWNER_ACCOUNT_BECH = "Owner Account Bech of the tokens.";

export const AMOUNT = "Amount of tokens owned by the account.";

export const TRANSACTION =
  "Transactions in Miden facilitate single account state changes.";

export const TRANSACTION_ID = "A unique identifier for a transaction.";

export const TRANSACTION_INDEX =
  "Position of the transaction in its block, starting from 0.";

export const TRANSACTION_INITIAL_STATE =
  "Commitment to the account state before the transaction. All zeros if the transaction created the account.";

export const TRANSACTION_FINAL_STATE =
  "Commitment to the account state after the transaction.";

export const INPUT_NOTE_NULLIFIER =
  "Marks the note as consumed. It can't be linked to a note if the note is private.";

export const INPUT_NOTE_UNLINKED =
  "The note is private, or was created and consumed in the same batch.";

export const OUTPUT_NOTE_ERASED =
  "The note was created and consumed in the same batch, so it isn't in any block. This is usually the transaction's fee note.";

export const OWNER_NOTE_ID = "Owner ID of the note.";

export const NOTE_STATUS =
  "The status of the note, either committed, consumed, or unknown.";

export const TPS = "The average transactions per second on the latest block.";

export const ACCOUNTS =
  "Accounts are basic building blocks representing a user or an autonomous smart contract.";

export const CREATED_BLOCK_NUMBER =
  "The block number when the account was created.";

export const NOTE_INPUTS = "Used to execute the note script.";

export const ACCOUNT_VERIFICATION =
  "How much of the account code is explained by known components: standard components recognised by the explorer and custom components whose source code was verified through the Miden source code verification service.";

export const NOTE_VERIFICATION =
  "Whether the note script is a standard note or a custom note whose source code was verified through the Miden source code verification service.";

export const ACCOUNT_CODE_SIZE =
  "The size of the current code stored on-chain for this account.";

export const NOTE_TAG_FELT = "The note tag felt.";

export const ACCOUNT_STORAGE_SLOT_INDEX = "The index of the storage slot.";

export const ACCOUNT_STORAGE_SLOT_VALUE_MAP =
  "The value or map of the storage slot.";

export const ACCOUNT_STORAGE_SLOT_LAST_UPDATED_BLOCK_NUMBER =
  "The block number when the storage slot was last updated.";

export const NOTE_TAG_NUM = "The number of notes with the same tag.";

export const NULLIFIER_HASH = "The hash of the nullifier.";

export const COMMITED_BLOCK_NUMBER =
  "The block number when the nullifier was committed.";

export const ACCOUNT_STORAGE_SLOT_VALUE =
  "Contains a single Word of data (i.e., 32 bytes).";

export const ACCOUNT_STORAGE_SLOT_MAP =
  "Contains a StorageMap which is a key-value map where both keys and values are Words. The value of a storage slot containing a map is the commitment to the underlying map.";

export const ACCOUNT_STORAGE_SLOT_TYPE =
  "Each slot has a type which defines its size and structure.";

export const ACCOUNT_STORAGE_SLOT_KEY =
  "The key of the storage slot. A key is a Word.";
