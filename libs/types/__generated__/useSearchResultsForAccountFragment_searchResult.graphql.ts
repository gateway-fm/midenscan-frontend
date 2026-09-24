/**
 * @generated SignedSource<<62b9fe253b0864c9cf823bdd592650aa>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
export type MidenAccountType = "Private" | "Public" | "%future added value";
import { FragmentRefs } from "relay-runtime";
export type useSearchResultsForAccountFragment_searchResult$data = {
  readonly account: {
    readonly account_bech: string;
    readonly account_type: MidenAccountType | null;
  } | null;
  readonly " $fragmentType": "useSearchResultsForAccountFragment_searchResult";
};
export type useSearchResultsForAccountFragment_searchResult$key = {
  readonly " $data"?: useSearchResultsForAccountFragment_searchResult$data;
  readonly " $fragmentSpreads": FragmentRefs<"useSearchResultsForAccountFragment_searchResult">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "useSearchResultsForAccountFragment_searchResult",
  "selections": [
    {
      "alias": null,
      "args": null,
      "concreteType": "Account",
      "kind": "LinkedField",
      "name": "account",
      "plural": false,
      "selections": [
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
          "name": "account_type",
          "storageKey": null
        }
      ],
      "storageKey": null
    }
  ],
  "type": "SearchResult",
  "abstractKey": null
};

(node as any).hash = "c2f45c9a3407bea62df462c46fab34b5";

export default node;
