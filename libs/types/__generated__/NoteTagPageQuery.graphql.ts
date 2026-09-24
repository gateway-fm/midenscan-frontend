/**
 * @generated SignedSource<<752872924f835679ccf455feeb6c0718>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type NoteTagInput = {
  note_tag: number;
};
export type NoteTagPageQuery$variables = {
  input: NoteTagInput;
};
export type NoteTagPageQuery$data = {
  readonly noteTag: {
    readonly note_tag: number;
    readonly number_of_notes: number;
    readonly " $fragmentSpreads": FragmentRefs<"NoteTagPageOverviewTabFragment_noteTag">;
  };
};
export type NoteTagPageQuery = {
  response: NoteTagPageQuery$data;
  variables: NoteTagPageQuery$variables;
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
  "name": "note_tag",
  "storageKey": null
},
v3 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "number_of_notes",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "NoteTagPageQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "NoteTag",
        "kind": "LinkedField",
        "name": "noteTag",
        "plural": false,
        "selections": [
          (v2/*: any*/),
          (v3/*: any*/),
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "NoteTagPageOverviewTabFragment_noteTag"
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
    "name": "NoteTagPageQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "NoteTag",
        "kind": "LinkedField",
        "name": "noteTag",
        "plural": false,
        "selections": [
          (v2/*: any*/),
          (v3/*: any*/),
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
    "cacheID": "399c113340ac1b53ec895bbeb00df52e",
    "id": null,
    "metadata": {},
    "name": "NoteTagPageQuery",
    "operationKind": "query",
    "text": "query NoteTagPageQuery(\n  $input: NoteTagInput!\n) {\n  noteTag(input: $input) {\n    note_tag\n    number_of_notes\n    ...NoteTagPageOverviewTabFragment_noteTag\n    id\n  }\n}\n\nfragment NoteTagPageOverviewTabFragment_noteTag on NoteTag {\n  note_tag\n  number_of_notes\n}\n"
  }
};
})();

(node as any).hash = "270acfb886077494b4df6cb6264e5b5c";

export default node;
