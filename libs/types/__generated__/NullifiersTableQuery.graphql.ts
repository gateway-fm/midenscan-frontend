/**
 * @generated SignedSource<<f6d733126d6988b1269d15c1bb760631>>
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
export type NullifiersTableQuery$variables = {
  after?: string | null;
  first: number;
  input: NullifiersInput;
};
export type NullifiersTableQuery$data = {
  readonly " $fragmentSpreads": FragmentRefs<"NullifiersTablePaginationFragment_nullifiers">;
};
export type NullifiersTableQuery = {
  response: NullifiersTableQuery$data;
  variables: NullifiersTableQuery$variables;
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
    "name": "NullifiersTableQuery",
    "selections": [
      {
        "args": (v3/*: any*/),
        "kind": "FragmentSpread",
        "name": "NullifiersTablePaginationFragment_nullifiers"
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
    "name": "NullifiersTableQuery",
    "selections": [
      {
        "alias": null,
        "args": (v3/*: any*/),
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
        "args": (v3/*: any*/),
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
    "cacheID": "f207115d8f5f0869b9641d739eaaaf45",
    "id": null,
    "metadata": {},
    "name": "NullifiersTableQuery",
    "operationKind": "query",
    "text": "query NullifiersTableQuery(\n  $first: Int!\n  $after: String\n  $input: NullifiersInput!\n) {\n  ...NullifiersTablePaginationFragment_nullifiers_2DAjA4\n}\n\nfragment NullifiersTablePaginationFragment_nullifiers_2DAjA4 on Query {\n  nullifiers(first: $first, after: $after, input: $input) {\n    edges {\n      node {\n        id\n        ...NullifiersTableRowFragment_nullifier\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n\nfragment NullifiersTableRowFragment_nullifier on Nullifier {\n  id\n  nullifier\n  block_number\n}\n"
  }
};
})();

(node as any).hash = "99622f097cf29c9f295730b947a7a1d5";

export default node;
