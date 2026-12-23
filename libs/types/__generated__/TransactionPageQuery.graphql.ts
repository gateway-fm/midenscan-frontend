/**
 * @generated SignedSource<<9358fcedf85c4942ed441714798fd47b>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type TransactionInput = {
  transaction_id: string;
};
export type TransactionPageQuery$variables = {
  input: TransactionInput;
};
export type TransactionPageQuery$data = {
  readonly transaction: {
    readonly input_notes: ReadonlyArray<{
      readonly __typename: "TransactionInputNote";
    }>;
    readonly output_notes: ReadonlyArray<{
      readonly __typename: "TransactionOutputNote";
    }>;
    readonly transaction_id: string;
    readonly " $fragmentSpreads": FragmentRefs<"TransactionPageInputNotesTabFragment_transaction" | "TransactionPageOutputNotesTabFragment_transaction" | "TransactionPageOverviewTabFragment_transaction">;
  };
};
export type TransactionPageQuery = {
  response: TransactionPageQuery$data;
  variables: TransactionPageQuery$variables;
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
  "name": "transaction_id",
  "storageKey": null
},
v3 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "__typename",
  "storageKey": null
},
v4 = [
  (v3/*: any*/)
],
v5 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "note_id",
  "storageKey": null
},
v6 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "note_type",
  "storageKey": null
},
v7 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "note_tag",
  "storageKey": null
},
v8 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "TransactionPageQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "Transaction",
        "kind": "LinkedField",
        "name": "transaction",
        "plural": false,
        "selections": [
          (v2/*: any*/),
          {
            "alias": null,
            "args": null,
            "concreteType": "TransactionInputNote",
            "kind": "LinkedField",
            "name": "input_notes",
            "plural": true,
            "selections": (v4/*: any*/),
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "concreteType": "TransactionOutputNote",
            "kind": "LinkedField",
            "name": "output_notes",
            "plural": true,
            "selections": (v4/*: any*/),
            "storageKey": null
          },
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "TransactionPageOverviewTabFragment_transaction"
          },
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "TransactionPageInputNotesTabFragment_transaction"
          },
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "TransactionPageOutputNotesTabFragment_transaction"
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
    "name": "TransactionPageQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "Transaction",
        "kind": "LinkedField",
        "name": "transaction",
        "plural": false,
        "selections": [
          (v2/*: any*/),
          {
            "alias": null,
            "args": null,
            "concreteType": "TransactionInputNote",
            "kind": "LinkedField",
            "name": "input_notes",
            "plural": true,
            "selections": [
              (v3/*: any*/),
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "nullifier",
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "erased",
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
                  (v5/*: any*/),
                  (v6/*: any*/),
                  (v7/*: any*/),
                  (v8/*: any*/)
                ],
                "storageKey": null
              }
            ],
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "concreteType": "TransactionOutputNote",
            "kind": "LinkedField",
            "name": "output_notes",
            "plural": true,
            "selections": [
              (v3/*: any*/),
              (v5/*: any*/),
              {
                "alias": null,
                "args": null,
                "concreteType": "Note",
                "kind": "LinkedField",
                "name": "note",
                "plural": false,
                "selections": [
                  (v6/*: any*/),
                  (v7/*: any*/),
                  (v8/*: any*/)
                ],
                "storageKey": null
              }
            ],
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
              },
              (v8/*: any*/)
            ],
            "storageKey": null
          },
          (v8/*: any*/)
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "8fa29d8a6d2d4cbf95619e20bb65ffb9",
    "id": null,
    "metadata": {},
    "name": "TransactionPageQuery",
    "operationKind": "query",
    "text": "query TransactionPageQuery(\n  $input: TransactionInput!\n) {\n  transaction(input: $input) {\n    transaction_id\n    input_notes {\n      __typename\n    }\n    output_notes {\n      __typename\n    }\n    ...TransactionPageOverviewTabFragment_transaction\n    ...TransactionPageInputNotesTabFragment_transaction\n    ...TransactionPageOutputNotesTabFragment_transaction\n    id\n  }\n}\n\nfragment TransactionPageInputNotesTabFragment_transaction on Transaction {\n  input_notes {\n    nullifier\n    erased\n    note {\n      note_id\n      note_type\n      note_tag\n      id\n    }\n  }\n}\n\nfragment TransactionPageOutputNotesTabFragment_transaction on Transaction {\n  output_notes {\n    note_id\n    note {\n      note_type\n      note_tag\n      id\n    }\n  }\n}\n\nfragment TransactionPageOverviewTabFragment_transaction on Transaction {\n  transaction_id\n  account_bech\n  block_number\n  transaction_index\n  block {\n    timestamp\n    number_of_transactions\n    id\n  }\n}\n"
  }
};
})();

(node as any).hash = "20b6bd74748611b1556b9967b60ec746";

export default node;
