/**
 * @generated SignedSource<<b84289ca72534e58ca8f67015460a234>>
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
export type AccountStorageSlotMapsTablePaginationFragment$variables = {
  after?: string | null;
  first: number;
  input: AccountStorageSlotMapsInput;
};
export type AccountStorageSlotMapsTablePaginationFragment$data = {
  readonly " $fragmentSpreads": FragmentRefs<"AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps">;
};
export type AccountStorageSlotMapsTablePaginationFragment = {
  response: AccountStorageSlotMapsTablePaginationFragment$data;
  variables: AccountStorageSlotMapsTablePaginationFragment$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "after"
  },
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "first"
  },
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "input"
  }
],
v1 = [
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
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "AccountStorageSlotMapsTablePaginationFragment",
    "selections": [
      {
        "args": (v1/*: any*/),
        "kind": "FragmentSpread",
        "name": "AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps"
      }
    ],
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "AccountStorageSlotMapsTablePaginationFragment",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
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
        "args": (v1/*: any*/),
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
    "cacheID": "e5c7dc9a131d4b9be1620cc0f9a5ea0e",
    "id": null,
    "metadata": {},
    "name": "AccountStorageSlotMapsTablePaginationFragment",
    "operationKind": "query",
    "text": "query AccountStorageSlotMapsTablePaginationFragment(\n  $after: String\n  $first: Int!\n  $input: AccountStorageSlotMapsInput!\n) {\n  ...AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps_2DAjA4\n}\n\nfragment AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps_2DAjA4 on Query {\n  accountStorageSlotMaps(first: $first, after: $after, input: $input) {\n    edges {\n      node {\n        id\n        ...AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n\nfragment AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap on AccountStorageSlotMap {\n  id\n  key\n  value\n  last_updated_at_block_number\n  decoded_value\n}\n"
  }
};
})();

(node as any).hash = "ca1bd9a8fe8c3594243509dea873fae2";

export default node;
