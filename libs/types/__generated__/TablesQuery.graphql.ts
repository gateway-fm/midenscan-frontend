/**
 * @generated SignedSource<<2b2bc8915d6e6c41d77eeaeebd5d9d99>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type BlocksSortBy = "timestamp" | "%future added value";
export type OrderBy = "asc" | "desc" | "%future added value";
export type TransactionsSortBy = "timestamp" | "%future added value";
export type BlocksInput = {
  order_by: OrderBy;
  sort_by: BlocksSortBy;
};
export type TransactionsInput = {
  account_bech?: string | null;
  block_number?: number | null;
  order_by: OrderBy;
  sort_by: TransactionsSortBy;
};
export type TablesQuery$variables = {
  blocksFirst: number;
  blocksInput: BlocksInput;
  transactionsFirst: number;
  transactionsInput: TransactionsInput;
};
export type TablesQuery$data = {
  readonly blocks: {
    readonly edges: ReadonlyArray<{
      readonly node: {
        readonly id: string;
        readonly " $fragmentSpreads": FragmentRefs<"BlocksTableMiniRowFragment_block">;
      };
    }>;
  };
  readonly transactions: {
    readonly edges: ReadonlyArray<{
      readonly node: {
        readonly id: string;
        readonly " $fragmentSpreads": FragmentRefs<"TransactionsTableMiniRowFragment_transaction">;
      };
    }>;
  };
};
export type TablesQuery = {
  response: TablesQuery$data;
  variables: TablesQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "blocksFirst"
  },
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "blocksInput"
  },
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "transactionsFirst"
  },
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "transactionsInput"
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "first",
    "variableName": "blocksFirst"
  },
  {
    "kind": "Variable",
    "name": "input",
    "variableName": "blocksInput"
  }
],
v2 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
},
v3 = [
  {
    "kind": "Variable",
    "name": "first",
    "variableName": "transactionsFirst"
  },
  {
    "kind": "Variable",
    "name": "input",
    "variableName": "transactionsInput"
  }
],
v4 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "block_number",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "TablesQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "BlockConnection",
        "kind": "LinkedField",
        "name": "blocks",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": null,
            "concreteType": "BlockEdge",
            "kind": "LinkedField",
            "name": "edges",
            "plural": true,
            "selections": [
              {
                "alias": null,
                "args": null,
                "concreteType": "Block",
                "kind": "LinkedField",
                "name": "node",
                "plural": false,
                "selections": [
                  (v2/*: any*/),
                  {
                    "args": null,
                    "kind": "FragmentSpread",
                    "name": "BlocksTableMiniRowFragment_block"
                  }
                ],
                "storageKey": null
              }
            ],
            "storageKey": null
          }
        ],
        "storageKey": null
      },
      {
        "alias": null,
        "args": (v3/*: any*/),
        "concreteType": "TransactionConnection",
        "kind": "LinkedField",
        "name": "transactions",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": null,
            "concreteType": "TransactionEdge",
            "kind": "LinkedField",
            "name": "edges",
            "plural": true,
            "selections": [
              {
                "alias": null,
                "args": null,
                "concreteType": "Transaction",
                "kind": "LinkedField",
                "name": "node",
                "plural": false,
                "selections": [
                  (v2/*: any*/),
                  {
                    "args": null,
                    "kind": "FragmentSpread",
                    "name": "TransactionsTableMiniRowFragment_transaction"
                  }
                ],
                "storageKey": null
              }
            ],
            "storageKey": null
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
    "name": "TablesQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "BlockConnection",
        "kind": "LinkedField",
        "name": "blocks",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": null,
            "concreteType": "BlockEdge",
            "kind": "LinkedField",
            "name": "edges",
            "plural": true,
            "selections": [
              {
                "alias": null,
                "args": null,
                "concreteType": "Block",
                "kind": "LinkedField",
                "name": "node",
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
                  (v4/*: any*/),
                  {
                    "alias": null,
                    "args": null,
                    "kind": "ScalarField",
                    "name": "timestamp",
                    "storageKey": null
                  }
                ],
                "storageKey": null
              }
            ],
            "storageKey": null
          }
        ],
        "storageKey": null
      },
      {
        "alias": null,
        "args": (v3/*: any*/),
        "concreteType": "TransactionConnection",
        "kind": "LinkedField",
        "name": "transactions",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": null,
            "concreteType": "TransactionEdge",
            "kind": "LinkedField",
            "name": "edges",
            "plural": true,
            "selections": [
              {
                "alias": null,
                "args": null,
                "concreteType": "Transaction",
                "kind": "LinkedField",
                "name": "node",
                "plural": false,
                "selections": [
                  (v2/*: any*/),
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
                  (v4/*: any*/)
                ],
                "storageKey": null
              }
            ],
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "b003569d14f85616869be9b1fd183de6",
    "id": null,
    "metadata": {},
    "name": "TablesQuery",
    "operationKind": "query",
    "text": "query TablesQuery(\n  $blocksFirst: Int!\n  $blocksInput: BlocksInput!\n  $transactionsFirst: Int!\n  $transactionsInput: TransactionsInput!\n) {\n  blocks(first: $blocksFirst, input: $blocksInput) {\n    edges {\n      node {\n        id\n        ...BlocksTableMiniRowFragment_block\n      }\n    }\n  }\n  transactions(first: $transactionsFirst, input: $transactionsInput) {\n    edges {\n      node {\n        id\n        ...TransactionsTableMiniRowFragment_transaction\n      }\n    }\n  }\n}\n\nfragment BlocksTableMiniRowFragment_block on Block {\n  block_commitment\n  block_number\n  timestamp\n}\n\nfragment TransactionsTableMiniRowFragment_transaction on Transaction {\n  id\n  transaction_id\n  account_bech\n  block_number\n}\n"
  }
};
})();

(node as any).hash = "b504b89c472c99f669e6f88ec74b2215";

export default node;
