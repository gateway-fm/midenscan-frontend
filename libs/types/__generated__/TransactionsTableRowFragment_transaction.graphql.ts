/**
 * @generated SignedSource<<ce0e93185682a08dd5246646461e41f4>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type TransactionsTableRowFragment_transaction$data = {
  readonly account_bech: string;
  readonly block_number: number;
  readonly id: string;
  readonly transaction_id: string;
  readonly " $fragmentType": "TransactionsTableRowFragment_transaction";
};
export type TransactionsTableRowFragment_transaction$key = {
  readonly " $data"?: TransactionsTableRowFragment_transaction$data;
  readonly " $fragmentSpreads": FragmentRefs<"TransactionsTableRowFragment_transaction">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "TransactionsTableRowFragment_transaction",
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "id",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "transaction_id",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "account_bech",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "block_number",
      "storageKey": null
    }
  ],
  "type": "Transaction",
  "abstractKey": null
};

(node as any).hash = "f0383cdfa5a7d0569b1fdc4456f04fa9";

export default node;
