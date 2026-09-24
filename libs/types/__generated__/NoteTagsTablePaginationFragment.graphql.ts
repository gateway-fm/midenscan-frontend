/**
 * @generated SignedSource<<dc1ac42aedfafdc36a742be5fc08b922>>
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
export type NoteTagsTablePaginationFragment$variables = {
  after?: string | null;
  first: number;
  input: NoteTagsInput;
};
export type NoteTagsTablePaginationFragment$data = {
  readonly " $fragmentSpreads": FragmentRefs<"NoteTagsTablePaginationFragment_noteTags">;
};
export type NoteTagsTablePaginationFragment = {
  response: NoteTagsTablePaginationFragment$data;
  variables: NoteTagsTablePaginationFragment$variables;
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
    "name": "NoteTagsTablePaginationFragment",
    "selections": [
      {
        "args": (v1/*: any*/),
        "kind": "FragmentSpread",
        "name": "NoteTagsTablePaginationFragment_noteTags"
      }
    ],
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "NoteTagsTablePaginationFragment",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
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
        "args": (v1/*: any*/),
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
    "cacheID": "2fa6ba80240313debd32986725bc5fb2",
    "id": null,
    "metadata": {},
    "name": "NoteTagsTablePaginationFragment",
    "operationKind": "query",
    "text": "query NoteTagsTablePaginationFragment(\n  $after: String\n  $first: Int!\n  $input: NoteTagsInput!\n) {\n  ...NoteTagsTablePaginationFragment_noteTags_2DAjA4\n}\n\nfragment NoteTagsTablePaginationFragment_noteTags_2DAjA4 on Query {\n  noteTags(first: $first, after: $after, input: $input) {\n    edges {\n      node {\n        id\n        ...NoteTagsTableRowFragment_noteTag\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n\nfragment NoteTagsTableRowFragment_noteTag on NoteTag {\n  id\n  note_tag\n  number_of_notes\n}\n"
  }
};
})();

(node as any).hash = "cfe305e9350734c5e89f4899ce8ca80f";

export default node;
