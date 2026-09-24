/**
 * @generated SignedSource<<1b7bdd526a0b23420f497e6bf849a5f6>>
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
  readonly transaction_id: string;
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
    }
  ],
  "type": "Transaction",
  "abstractKey": null
};

(node as any).hash = "f60323711cc5480a612ed41647fdafba";

export default node;
