export function block(blockIdentifier: Nullable<string | number>) {
  return `/block/${blockIdentifier}`;
}

export function account(accountBech: string) {
  return `/account/${accountBech}`;
}

export function transaction(transactionId: string) {
  return `/tx/${transactionId}`;
}

export function note(noteId: string) {
  return `/note/${noteId}`;
}

export function nullifier(nullifier: string) {
  return `/nullifier/${nullifier}`;
}

export function note_tag(note_tag: string, tab?: string) {
  return `/note-tag/${note_tag}${tab ? `?tab=${tab}` : ""}`;
}

export function search(filter: string) {
  return `/search/${filter}`;
}

export const home = "/";
export const blocks = "/blocks";
export const transactions = "/txs";
export const accounts = "/accounts";
export const account_updates = "/account-updates";
export const notes = "/notes";
export const nullifiers = "/nullifiers";
export const note_tags = "/note-tags";
