/**
 * @generated SignedSource<<9e613d9a420ed214962c426cd2c80279>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type useSearchResultsForTransactionFragment_searchResult$data = {
  readonly transaction: {
    readonly account_bech: string;
    readonly transaction_id: string;
  } | null;
  readonly " $fragmentType": "useSearchResultsForTransactionFragment_searchResult";
};
export type useSearchResultsForTransactionFragment_searchResult$key = {
  readonly " $data"?: useSearchResultsForTransactionFragment_searchResult$data;
  readonly " $fragmentSpreads": FragmentRefs<"useSearchResultsForTransactionFragment_searchResult">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "useSearchResultsForTransactionFragment_searchResult",
  "selections": [
    {
      "alias": null,
      "args": null,
      "concreteType": "Transaction",
      "kind": "LinkedField",
      "name": "transaction",
      "plural": false,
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
        }
      ],
      "storageKey": null
    }
  ],
  "type": "SearchResult",
  "abstractKey": null
};

(node as any).hash = "ecc2dc8a24a1f7da6206f9837efea082";

export default node;
