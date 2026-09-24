/**
 * @generated SignedSource<<4925bd00703820b6a65c9ec786f75483>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type NoteTagPageOverviewTabFragment_noteTag$data = {
  readonly note_tag: number;
  readonly number_of_notes: number;
  readonly " $fragmentType": "NoteTagPageOverviewTabFragment_noteTag";
};
export type NoteTagPageOverviewTabFragment_noteTag$key = {
  readonly " $data"?: NoteTagPageOverviewTabFragment_noteTag$data;
  readonly " $fragmentSpreads": FragmentRefs<"NoteTagPageOverviewTabFragment_noteTag">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "NoteTagPageOverviewTabFragment_noteTag",
  "selections": [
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

(node as any).hash = "ec7287087ffa532d7beadb866d28cb1d";

export default node;
