/**
 * @generated SignedSource<<a38af5e60a42e8359fbf713ba2818c1f>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type useSearchResultsForBlockFragment_searchResult$data = {
  readonly block: {
    readonly block_commitment: string;
    readonly block_number: number;
    readonly id: string;
  } | null;
  readonly " $fragmentType": "useSearchResultsForBlockFragment_searchResult";
};
export type useSearchResultsForBlockFragment_searchResult$key = {
  readonly " $data"?: useSearchResultsForBlockFragment_searchResult$data;
  readonly " $fragmentSpreads": FragmentRefs<"useSearchResultsForBlockFragment_searchResult">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "useSearchResultsForBlockFragment_searchResult",
  "selections": [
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
          "name": "id",
          "storageKey": null
        },
        {
          "alias": null,
          "args": null,
          "kind": "ScalarField",
          "name": "block_commitment",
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
      "storageKey": null
    }
  ],
  "type": "SearchResult",
  "abstractKey": null
};

(node as any).hash = "f2639f4971fe1ee3be4b5e420a2ca7e5";

export default node;
