/**
 * @generated SignedSource<<4b9c09002e48326fd4e9ac3d298cf1f7>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type TransactionsTableMiniRowFragment_transaction$data = {
  readonly account_bech: string;
  readonly block_number: number;
  readonly id: string;
  readonly transaction_id: string;
  readonly " $fragmentType": "TransactionsTableMiniRowFragment_transaction";
};
export type TransactionsTableMiniRowFragment_transaction$key = {
  readonly " $data"?: TransactionsTableMiniRowFragment_transaction$data;
  readonly " $fragmentSpreads": FragmentRefs<"TransactionsTableMiniRowFragment_transaction">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "TransactionsTableMiniRowFragment_transaction",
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

(node as any).hash = "fa7b190fc358070b28f78d5691558c76";

export default node;
