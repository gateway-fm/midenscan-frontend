/**
 * @generated SignedSource<<ce6ee4cd33881472bee2214cae2e3443>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type useSearchResultsForNoteTagFragment_searchResult$data = {
  readonly note_tag: {
    readonly note_tag: number;
    readonly number_of_notes: number;
  } | null;
  readonly " $fragmentType": "useSearchResultsForNoteTagFragment_searchResult";
};
export type useSearchResultsForNoteTagFragment_searchResult$key = {
  readonly " $data"?: useSearchResultsForNoteTagFragment_searchResult$data;
  readonly " $fragmentSpreads": FragmentRefs<"useSearchResultsForNoteTagFragment_searchResult">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "useSearchResultsForNoteTagFragment_searchResult",
  "selections": [
    {
      "alias": null,
      "args": null,
      "concreteType": "NoteTag",
      "kind": "LinkedField",
      "name": "note_tag",
      "plural": false,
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
      "storageKey": null
    }
  ],
  "type": "SearchResult",
  "abstractKey": null
};

(node as any).hash = "656a495112ad346b6ffecdf8466898da";

export default node;
