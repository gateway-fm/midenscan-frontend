/**
 * @generated SignedSource<<f7b31c5d53545311c59ef467bdcb59e3>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type MidenNoteType = "Private" | "Public" | "%future added value";
export type NoteInput = {
  note_id: string;
};
export type NotePageQuery$variables = {
  input: NoteInput;
};
export type NotePageQuery$data = {
  readonly note: {
    readonly note_id: string;
    readonly note_type: MidenNoteType;
    readonly " $fragmentSpreads": FragmentRefs<"NotePageOverviewTabFragment_note">;
  };
};
export type NotePageQuery = {
  response: NotePageQuery$data;
  variables: NotePageQuery$variables;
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
  "name": "note_id",
  "storageKey": null
},
v3 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "note_type",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "NotePageQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "Note",
        "kind": "LinkedField",
        "name": "note",
        "plural": false,
        "selections": [
          (v2/*: any*/),
          (v3/*: any*/),
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "NotePageOverviewTabFragment_note"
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
    "name": "NotePageQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "Note",
        "kind": "LinkedField",
        "name": "note",
        "plural": false,
        "selections": [
          (v2/*: any*/),
          (v3/*: any*/),
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "recipient",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "sender",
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
            "name": "batch_index",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "note_index_in_batch",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "note_status",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "id",
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "4ae7c7c3b2c15ab1452994a5ea630dd7",
    "id": null,
    "metadata": {},
    "name": "NotePageQuery",
    "operationKind": "query",
    "text": "query NotePageQuery(\n  $input: NoteInput!\n) {\n  note(input: $input) {\n    note_id\n    note_type\n    ...NotePageOverviewTabFragment_note\n    id\n  }\n}\n\nfragment NotePageOverviewTabFragment_note on Note {\n  note_id\n  recipient\n  sender\n  note_type\n  note_tag\n  nullifier\n  block_number\n  batch_index\n  note_index_in_batch\n  note_status\n}\n"
  }
};
})();

(node as any).hash = "70f9cf095b9192313793b3377a09d443";

export default node;
