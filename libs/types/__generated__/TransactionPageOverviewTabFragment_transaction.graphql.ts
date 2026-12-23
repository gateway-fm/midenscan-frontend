/**
 * @generated SignedSource<<17f40505998b845b478ffa906ffb48be>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type TransactionPageOverviewTabFragment_transaction$data = {
  readonly account_bech: string;
  readonly block: {
    readonly number_of_transactions: number;
    readonly timestamp: number;
  };
  readonly block_number: number;
  readonly transaction_id: string;
  readonly transaction_index: number;
  readonly " $fragmentType": "TransactionPageOverviewTabFragment_transaction";
};
export type TransactionPageOverviewTabFragment_transaction$key = {
  readonly " $data"?: TransactionPageOverviewTabFragment_transaction$data;
  readonly " $fragmentSpreads": FragmentRefs<"TransactionPageOverviewTabFragment_transaction">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "TransactionPageOverviewTabFragment_transaction",
  "selections": [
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
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "transaction_index",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "concreteType": "Block",
      "kind": "LinkedField",
      "name": "block",
      "plural": false,
      "selections": [
        {
          "alias": null,
          "args": null,
          "kind": "ScalarField",
          "name": "timestamp",
          "storageKey": null
        },
        {
          "alias": null,
          "args": null,
          "kind": "ScalarField",
          "name": "number_of_transactions",
          "storageKey": null
        }
      ],
      "storageKey": null
    }
  ],
  "type": "Transaction",
  "abstractKey": null
};

(node as any).hash = "2b5a86a878fa02f3ebc63349ca409a31";

export default node;
