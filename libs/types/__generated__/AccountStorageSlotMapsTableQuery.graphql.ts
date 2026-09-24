/**
 * @generated SignedSource<<9b1938352295a501ae41f5ff98785eeb>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type AccountStorageSlotMapsInput = {
  account_bech: string;
  slot_index: string;
};
export type AccountStorageSlotMapsTableQuery$variables = {
  after?: string | null;
  first: number;
  input: AccountStorageSlotMapsInput;
};
export type AccountStorageSlotMapsTableQuery$data = {
  readonly " $fragmentSpreads": FragmentRefs<"AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps">;
};
export type AccountStorageSlotMapsTableQuery = {
  response: AccountStorageSlotMapsTableQuery$data;
  variables: AccountStorageSlotMapsTableQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "after"
},
v1 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "first"
},
v2 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "input"
},
v3 = [
  {
    "kind": "Variable",
    "name": "after",
    "variableName": "after"
  },
  {
    "kind": "Variable",
    "name": "first",
    "variableName": "first"
  },
  {
    "kind": "Variable",
    "name": "input",
    "variableName": "input"
  }
];
return {
  "fragment": {
    "argumentDefinitions": [
      (v0/*: any*/),
      (v1/*: any*/),
      (v2/*: any*/)
    ],
    "kind": "Fragment",
    "metadata": null,
    "name": "AccountStorageSlotMapsTableQuery",
    "selections": [
      {
        "args": (v3/*: any*/),
        "kind": "FragmentSpread",
        "name": "AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps"
      }
    ],
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [
      (v1/*: any*/),
      (v0/*: any*/),
      (v2/*: any*/)
    ],
    "kind": "Operation",
    "name": "AccountStorageSlotMapsTableQuery",
    "selections": [
      {
        "alias": null,
        "args": (v3/*: any*/),
        "concreteType": "AccountStorageSlotMapConnection",
        "kind": "LinkedField",
        "name": "accountStorageSlotMaps",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": null,
            "concreteType": "AccountStorageSlotMapEdge",
            "kind": "LinkedField",
            "name": "edges",
            "plural": true,
            "selections": [
              {
                "alias": null,
                "args": null,
                "concreteType": "AccountStorageSlotMap",
                "kind": "LinkedField",
                "name": "node",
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
                    "name": "key",
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "kind": "ScalarField",
                    "name": "value",
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "kind": "ScalarField",
                    "name": "last_updated_at_block_number",
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "kind": "ScalarField",
                    "name": "decoded_value",
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "kind": "ScalarField",
                    "name": "__typename",
                    "storageKey": null
                  }
                ],
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "cursor",
                "storageKey": null
              }
            ],
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "concreteType": "PageInfo",
            "kind": "LinkedField",
            "name": "pageInfo",
            "plural": false,
            "selections": [
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "endCursor",
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "hasNextPage",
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
        "filters": [
          "input"
        ],
        "handle": "connection",
        "key": "AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps",
        "kind": "LinkedHandle",
        "name": "accountStorageSlotMaps"
      }
    ]
  },
  "params": {
    "cacheID": "f952d5bf33df970db0291e8544cc8bbd",
    "id": null,
    "metadata": {},
    "name": "AccountStorageSlotMapsTableQuery",
    "operationKind": "query",
    "text": "query AccountStorageSlotMapsTableQuery(\n  $first: Int!\n  $after: String\n  $input: AccountStorageSlotMapsInput!\n) {\n  ...AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps_2DAjA4\n}\n\nfragment AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps_2DAjA4 on Query {\n  accountStorageSlotMaps(first: $first, after: $after, input: $input) {\n    edges {\n      node {\n        id\n        ...AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n\nfragment AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap on AccountStorageSlotMap {\n  id\n  key\n  value\n  last_updated_at_block_number\n  decoded_value\n}\n"
  }
};
})();

(node as any).hash = "9be995f8ef8e1cf87dbe1b4dad678c82";

export default node;
