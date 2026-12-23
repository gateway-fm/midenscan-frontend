/**
 * @generated SignedSource<<634807d8b14f3eb54a6b46d4beb0ad4c>>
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
  readonly block_number: number;
  readonly final_state_commitment: string;
  readonly initial_state_commitment: string;
  readonly timestamp: number;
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
      "name": "timestamp",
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
      "kind": "ScalarField",
      "name": "initial_state_commitment",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "final_state_commitment",
      "storageKey": null
    }
  ],
  "type": "Transaction",
  "abstractKey": null
};

(node as any).hash = "1cc7b823271417ca8c47ba29eff62de3";

export default node;
