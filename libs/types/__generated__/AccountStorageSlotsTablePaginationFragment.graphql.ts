/**
 * @generated SignedSource<<db877c9f7c1727790c1352c007626aa9>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type AccountStorageSlotsInput = {
  account_bech: string;
};
export type AccountStorageSlotsTablePaginationFragment$variables = {
  after?: string | null;
  first: number;
  input: AccountStorageSlotsInput;
};
export type AccountStorageSlotsTablePaginationFragment$data = {
  readonly " $fragmentSpreads": FragmentRefs<"AccountStorageSlotsTablePaginationFragment_accountStorageSlots">;
};
export type AccountStorageSlotsTablePaginationFragment = {
  response: AccountStorageSlotsTablePaginationFragment$data;
  variables: AccountStorageSlotsTablePaginationFragment$variables;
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
    "name": "AccountStorageSlotsTablePaginationFragment",
    "selections": [
      {
        "args": (v1/*: any*/),
        "kind": "FragmentSpread",
        "name": "AccountStorageSlotsTablePaginationFragment_accountStorageSlots"
      }
    ],
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "AccountStorageSlotsTablePaginationFragment",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "AccountStorageSlotConnection",
        "kind": "LinkedField",
        "name": "accountStorageSlots",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": null,
            "concreteType": "AccountStorageSlotEdge",
            "kind": "LinkedField",
            "name": "edges",
            "plural": true,
            "selections": [
              {
                "alias": null,
                "args": null,
                "concreteType": "AccountStorageSlot",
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
                    "name": "slot_index",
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
                    "name": "account_storage_slot_type",
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "kind": "ScalarField",
                    "name": "map_items_count",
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
        "key": "AccountStorageSlotsTablePaginationFragment_accountStorageSlots",
        "kind": "LinkedHandle",
        "name": "accountStorageSlots"
      }
    ]
  },
  "params": {
    "cacheID": "3e0371e09a980c1952b281d2e87bebe8",
    "id": null,
    "metadata": {},
    "name": "AccountStorageSlotsTablePaginationFragment",
    "operationKind": "query",
    "text": "query AccountStorageSlotsTablePaginationFragment(\n  $after: String\n  $first: Int!\n  $input: AccountStorageSlotsInput!\n) {\n  ...AccountStorageSlotsTablePaginationFragment_accountStorageSlots_2DAjA4\n}\n\nfragment AccountStorageSlotsTablePaginationFragment_accountStorageSlots_2DAjA4 on Query {\n  accountStorageSlots(first: $first, after: $after, input: $input) {\n    edges {\n      node {\n        id\n        ...AccountStorageSlotsTableRowFragment_accountStorageSlot\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n\nfragment AccountStorageSlotsTableRowFragment_accountStorageSlot on AccountStorageSlot {\n  id\n  slot_index\n  value\n  account_storage_slot_type\n  map_items_count\n  last_updated_at_block_number\n  decoded_value\n}\n"
  }
};
})();

(node as any).hash = "ef49e85a11f0fc13e671bffdee39e284";

export default node;
