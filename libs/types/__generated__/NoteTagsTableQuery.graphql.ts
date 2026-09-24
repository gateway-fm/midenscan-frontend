/**
 * @generated SignedSource<<7187a0c3bc10f4065f20130c9d9f55c5>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type NoteTagsSortBy = "number_of_notes" | "%future added value";
export type OrderBy = "asc" | "desc" | "%future added value";
export type NoteTagsInput = {
  order_by: OrderBy;
  sort_by: NoteTagsSortBy;
};
export type NoteTagsTableQuery$variables = {
  after?: string | null;
  first: number;
  input: NoteTagsInput;
};
export type NoteTagsTableQuery$data = {
  readonly " $fragmentSpreads": FragmentRefs<"NoteTagsTablePaginationFragment_noteTags">;
};
export type NoteTagsTableQuery = {
  response: NoteTagsTableQuery$data;
  variables: NoteTagsTableQuery$variables;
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
    "name": "NoteTagsTableQuery",
    "selections": [
      {
        "args": (v3/*: any*/),
        "kind": "FragmentSpread",
        "name": "NoteTagsTablePaginationFragment_noteTags"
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
    "name": "NoteTagsTableQuery",
    "selections": [
      {
        "alias": null,
        "args": (v3/*: any*/),
        "concreteType": "NoteTagConnection",
        "kind": "LinkedField",
        "name": "noteTags",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": null,
            "concreteType": "NoteTagEdge",
            "kind": "LinkedField",
            "name": "edges",
            "plural": true,
            "selections": [
              {
                "alias": null,
                "args": null,
                "concreteType": "NoteTag",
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
        "key": "NoteTagsTablePaginationFragment_noteTags",
        "kind": "LinkedHandle",
        "name": "noteTags"
      }
    ]
  },
  "params": {
    "cacheID": "1532f3904986e5d9163fe6422789e790",
    "id": null,
    "metadata": {},
    "name": "NoteTagsTableQuery",
    "operationKind": "query",
    "text": "query NoteTagsTableQuery(\n  $first: Int!\n  $after: String\n  $input: NoteTagsInput!\n) {\n  ...NoteTagsTablePaginationFragment_noteTags_2DAjA4\n}\n\nfragment NoteTagsTablePaginationFragment_noteTags_2DAjA4 on Query {\n  noteTags(first: $first, after: $after, input: $input) {\n    edges {\n      node {\n        id\n        ...NoteTagsTableRowFragment_noteTag\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n\nfragment NoteTagsTableRowFragment_noteTag on NoteTag {\n  id\n  note_tag\n  number_of_notes\n}\n"
  }
};
})();

(node as any).hash = "9e1958e9a1b7824890fd92d7581ed3d2";

export default node;
