/**
 * @generated SignedSource<<44c1e14f808e0df30d297559a85ab248>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type NoteTagsTableRowFragment_noteTag$data = {
  readonly id: string;
  readonly note_tag: number;
  readonly number_of_notes: number;
  readonly " $fragmentType": "NoteTagsTableRowFragment_noteTag";
};
export type NoteTagsTableRowFragment_noteTag$key = {
  readonly " $data"?: NoteTagsTableRowFragment_noteTag$data;
  readonly " $fragmentSpreads": FragmentRefs<"NoteTagsTableRowFragment_noteTag">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "NoteTagsTableRowFragment_noteTag",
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
    }
  ],
  "type": "NoteTag",
  "abstractKey": null
};

(node as any).hash = "ecac21e5ab8bdbbc4fd9c01117f3050d";

export default node;
