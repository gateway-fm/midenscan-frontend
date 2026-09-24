/**
 * @generated SignedSource<<6962882d3197e681ec3706b1616659a6>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type NullifiersSortBy = "timestamp" | "%future added value";
export type OrderBy = "asc" | "desc" | "%future added value";
export type NullifiersInput = {
  block_number?: number | null;
  order_by: OrderBy;
  sort_by: NullifiersSortBy;
};
export type NullifiersTablePaginationFragment$variables = {
  after?: string | null;
  first: number;
  input: NullifiersInput;
};
export type NullifiersTablePaginationFragment$data = {
  readonly " $fragmentSpreads": FragmentRefs<"NullifiersTablePaginationFragment_nullifiers">;
};
export type NullifiersTablePaginationFragment = {
  response: NullifiersTablePaginationFragment$data;
  variables: NullifiersTablePaginationFragment$variables;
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
    "name": "NullifiersTablePaginationFragment",
    "selections": [
      {
        "args": (v1/*: any*/),
        "kind": "FragmentSpread",
        "name": "NullifiersTablePaginationFragment_nullifiers"
      }
    ],
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "NullifiersTablePaginationFragment",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "NullifierConnection",
        "kind": "LinkedField",
        "name": "nullifiers",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": null,
            "concreteType": "NullifierEdge",
            "kind": "LinkedField",
            "name": "edges",
            "plural": true,
            "selections": [
              {
                "alias": null,
                "args": null,
                "concreteType": "Nullifier",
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
                    "name": "nullifier",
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
        "key": "NullifiersTablePaginationFragment_nullifiers",
        "kind": "LinkedHandle",
        "name": "nullifiers"
      }
    ]
  },
  "params": {
    "cacheID": "c76bdc8cf790404db71007c268a7e371",
    "id": null,
    "metadata": {},
    "name": "NullifiersTablePaginationFragment",
    "operationKind": "query",
    "text": "query NullifiersTablePaginationFragment(\n  $after: String\n  $first: Int!\n  $input: NullifiersInput!\n) {\n  ...NullifiersTablePaginationFragment_nullifiers_2DAjA4\n}\n\nfragment NullifiersTablePaginationFragment_nullifiers_2DAjA4 on Query {\n  nullifiers(first: $first, after: $after, input: $input) {\n    edges {\n      node {\n        id\n        ...NullifiersTableRowFragment_nullifier\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n\nfragment NullifiersTableRowFragment_nullifier on Nullifier {\n  id\n  nullifier\n  block_number\n}\n"
  }
};
})();

(node as any).hash = "36912ff554354aefbc2ca210c1ff6a15";

export default node;
