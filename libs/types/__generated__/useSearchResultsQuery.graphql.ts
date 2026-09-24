/**
 * @generated SignedSource<<a97df1bf1f34f8fdced66e35b695364b>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type SearchInput = {
  filter: string;
};
export type useSearchResultsQuery$variables = {
  input: SearchInput;
};
export type useSearchResultsQuery$data = {
  readonly search: {
    readonly " $fragmentSpreads": FragmentRefs<"useSearchResultsForAccountFragment_searchResult" | "useSearchResultsForBlockFragment_searchResult" | "useSearchResultsForNoteFragment_searchResult" | "useSearchResultsForNoteTagFragment_searchResult" | "useSearchResultsForNullifierFragment_searchResult" | "useSearchResultsForTransactionFragment_searchResult">;
  };
};
export type useSearchResultsQuery = {
  response: useSearchResultsQuery$data;
  variables: useSearchResultsQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "input"
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "input",
    "variableName": "input"
  }
],
v2 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
},
v3 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "account_bech",
  "storageKey": null
},
v4 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "nullifier",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "useSearchResultsQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "SearchResult",
        "kind": "LinkedField",
        "name": "search",
        "plural": false,
        "selections": [
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "useSearchResultsForBlockFragment_searchResult"
          },
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "useSearchResultsForTransactionFragment_searchResult"
          },
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "useSearchResultsForAccountFragment_searchResult"
          },
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "useSearchResultsForNoteFragment_searchResult"
          },
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "useSearchResultsForNullifierFragment_searchResult"
          },
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "useSearchResultsForNoteTagFragment_searchResult"
          }
        ],
        "storageKey": null
      }
    ],
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "useSearchResultsQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "SearchResult",
        "kind": "LinkedField",
        "name": "search",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": null,
            "concreteType": "Block",
            "kind": "LinkedField",
            "name": "block",
            "plural": false,
            "selections": [
              (v2/*: any*/),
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
          },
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
              (v3/*: any*/),
              (v2/*: any*/)
            ],
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "concreteType": "Account",
            "kind": "LinkedField",
            "name": "account",
            "plural": false,
            "selections": [
              (v3/*: any*/),
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "account_type",
                "storageKey": null
              },
              (v2/*: any*/)
            ],
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "concreteType": "Note",
            "kind": "LinkedField",
            "name": "note",
            "plural": false,
            "selections": [
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "note_id",
                "storageKey": null
              },
              (v4/*: any*/),
              (v2/*: any*/)
            ],
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "concreteType": "Nullifier",
            "kind": "LinkedField",
            "name": "nullifier",
            "plural": false,
            "selections": [
              (v4/*: any*/),
              (v2/*: any*/)
            ],
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "concreteType": "NoteTag",
            "kind": "LinkedField",
            "name": "note_tag",
            "plural": false,
            "selections": [
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "note_tag",
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "number_of_notes",
                "storageKey": null
              },
              (v2/*: any*/)
            ],
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "5c33b8f5ccd25bd9cd3f4a03b721ddce",
    "id": null,
    "metadata": {},
    "name": "useSearchResultsQuery",
    "operationKind": "query",
    "text": "query useSearchResultsQuery(\n  $input: SearchInput!\n) {\n  search(input: $input) {\n    ...useSearchResultsForBlockFragment_searchResult\n    ...useSearchResultsForTransactionFragment_searchResult\n    ...useSearchResultsForAccountFragment_searchResult\n    ...useSearchResultsForNoteFragment_searchResult\n    ...useSearchResultsForNullifierFragment_searchResult\n    ...useSearchResultsForNoteTagFragment_searchResult\n  }\n}\n\nfragment useSearchResultsForAccountFragment_searchResult on SearchResult {\n  account {\n    account_bech\n    account_type\n    id\n  }\n}\n\nfragment useSearchResultsForBlockFragment_searchResult on SearchResult {\n  block {\n    id\n    block_commitment\n    block_number\n  }\n}\n\nfragment useSearchResultsForNoteFragment_searchResult on SearchResult {\n  note {\n    note_id\n    nullifier\n    id\n  }\n}\n\nfragment useSearchResultsForNoteTagFragment_searchResult on SearchResult {\n  note_tag {\n    note_tag\n    number_of_notes\n    id\n  }\n}\n\nfragment useSearchResultsForNullifierFragment_searchResult on SearchResult {\n  nullifier {\n    nullifier\n    id\n  }\n}\n\nfragment useSearchResultsForTransactionFragment_searchResult on SearchResult {\n  transaction {\n    transaction_id\n    account_bech\n    id\n  }\n}\n"
  }
};
})();

(node as any).hash = "e2da7d055a404dfcfa5c0e0b5595e3b7";

export default node;
