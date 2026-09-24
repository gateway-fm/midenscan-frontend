export type MidenAccountType =
  | 'Private'
  | 'Public'
  | '%future added value' 

export type VerificationStatus =
  | 'PARTIAL'
  | 'UNKNOWN'
  | 'UNVERIFIED'
  | 'VERIFIED'
  | '%future added value' 

export type MidenAccountStorageSlotType =
  | 'Map'
  | 'Value'
  | '%future added value' 

export type OrderBy =
  | 'asc'
  | 'desc'
  | '%future added value' 

export type AccountUpdatesSortBy =
  | 'timestamp'
  | '%future added value' 

export type AccountsSortBy =
  | 'deployed_at_timestamp'
  | '%future added value' 

export type BlocksSortBy =
  | 'timestamp'
  | '%future added value' 

export type MidenNoteStatus =
  | 'COMMITTED'
  | 'CONSUMED'
  | 'UNKNOWN'
  | '%future added value' 

export type MidenNoteType =
  | 'Private'
  | 'Public'
  | '%future added value' 

export type NoteTagsSortBy =
  | 'number_of_notes'
  | '%future added value' 

export type NotesSortBy =
  | 'timestamp'
  | '%future added value' 

export type NullifiersSortBy =
  | 'timestamp'
  | '%future added value' 

export type TransactionsSortBy =
  | 'timestamp'
  | '%future added value' 

export type AccountStorageSlotMapsSortBy =
  | 'key'
  | '%future added value' 

export type AccountStorageSlotsSortBy =
  | 'slot_index'
  | '%future added value' 

export type AccountVaultAssetsSortBy =
  | 'faucet_id_prefix'
  | '%future added value' 

export type NoteAssetsSortBy =
  | 'faucet_id_prefix'
  | '%future added value' 
