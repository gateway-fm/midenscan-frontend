/**
 * @generated SignedSource<<60ab221222f55267118b91371c5d4443>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
export type MidenNoteType = "Private" | "Public" | "%future added value";
export type VerificationStatus = "PARTIAL" | "UNKNOWN" | "UNVERIFIED" | "VERIFIED" | "%future added value";
export type NoteInput = {
  note_id: string;
};
export type NotePageScriptTabQuery$variables = {
  input: NoteInput;
};
export type NotePageScriptTabQuery$data = {
  readonly note: {
    readonly inputs: any | null;
    readonly note_id: string;
    readonly note_type: MidenNoteType;
    readonly verification: {
      readonly status: VerificationStatus;
    } | null;
    readonly verified_note: {
      readonly is_custom: boolean;
      readonly name: string;
      readonly package_digest: string | null;
      readonly package_type: string | null;
      readonly script_root: string;
      readonly source: string | null;
      readonly timestamp: number;
      readonly type: string;
    } | null;
  };
};
export type NotePageScriptTabQuery = {
  response: NotePageScriptTabQuery$data;
  variables: NotePageScriptTabQuery$variables;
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
},
v4 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "inputs",
  "storageKey": null
},
v5 = {
  "alias": null,
  "args": null,
  "concreteType": "NoteVerification",
  "kind": "LinkedField",
  "name": "verification",
  "plural": false,
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "status",
      "storageKey": null
    }
  ],
  "storageKey": null
},
v6 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "name",
  "storageKey": null
},
v7 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "type",
  "storageKey": null
},
v8 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "script_root",
  "storageKey": null
},
v9 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "timestamp",
  "storageKey": null
},
v10 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "is_custom",
  "storageKey": null
},
v11 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "package_type",
  "storageKey": null
},
v12 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "package_digest",
  "storageKey": null
},
v13 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "source",
  "storageKey": null
},
v14 = {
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
    "name": "NotePageScriptTabQuery",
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
          (v4/*: any*/),
          (v5/*: any*/),
          {
            "alias": null,
            "args": null,
            "concreteType": "NoteVerifiedScript",
            "kind": "LinkedField",
            "name": "verified_note",
            "plural": false,
            "selections": [
              (v6/*: any*/),
              (v7/*: any*/),
              (v8/*: any*/),
              (v9/*: any*/),
              (v10/*: any*/),
              (v11/*: any*/),
              (v12/*: any*/),
              (v13/*: any*/)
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
    "name": "NotePageScriptTabQuery",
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
          (v4/*: any*/),
          (v5/*: any*/),
          {
            "alias": null,
            "args": null,
            "concreteType": "NoteVerifiedScript",
            "kind": "LinkedField",
            "name": "verified_note",
            "plural": false,
            "selections": [
              (v6/*: any*/),
              (v7/*: any*/),
              (v8/*: any*/),
              (v9/*: any*/),
              (v10/*: any*/),
              (v11/*: any*/),
              (v12/*: any*/),
              (v13/*: any*/),
              (v14/*: any*/)
            ],
            "storageKey": null
          },
          (v14/*: any*/)
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "9a120bd7be3a0be3a1f27746f1fa2910",
    "id": null,
    "metadata": {},
    "name": "NotePageScriptTabQuery",
    "operationKind": "query",
    "text": "query NotePageScriptTabQuery(\n  $input: NoteInput!\n) {\n  note(input: $input) {\n    note_id\n    note_type\n    inputs\n    verification {\n      status\n    }\n    verified_note {\n      name\n      type\n      script_root\n      timestamp\n      is_custom\n      package_type\n      package_digest\n      source\n      id\n    }\n    id\n  }\n}\n"
  }
};
})();

(node as any).hash = "443771fe186ab6fd68b494b31600c8b0";

export default node;
