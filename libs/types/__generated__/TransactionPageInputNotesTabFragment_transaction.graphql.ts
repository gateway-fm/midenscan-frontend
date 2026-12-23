/**
 * @generated SignedSource<<9caedd430ad2a43a2d461459703bb964>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
export type MidenNoteType = "Private" | "Public" | "%future added value";
import { FragmentRefs } from "relay-runtime";
export type TransactionPageInputNotesTabFragment_transaction$data = {
  readonly input_notes: ReadonlyArray<{
    readonly erased: boolean;
    readonly note: {
      readonly note_id: string;
      readonly note_tag: number;
      readonly note_type: MidenNoteType;
    } | null;
    readonly nullifier: string;
  }>;
  readonly " $fragmentType": "TransactionPageInputNotesTabFragment_transaction";
};
export type TransactionPageInputNotesTabFragment_transaction$key = {
  readonly " $data"?: TransactionPageInputNotesTabFragment_transaction$data;
  readonly " $fragmentSpreads": FragmentRefs<"TransactionPageInputNotesTabFragment_transaction">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "TransactionPageInputNotesTabFragment_transaction",
  "selections": [
    {
      "alias": null,
      "args": null,
      "concreteType": "TransactionInputNote",
      "kind": "LinkedField",
      "name": "input_notes",
      "plural": true,
      "selections": [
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
          "name": "erased",
          "storageKey": null
        },
        {
          "alias": null,
          "args": null,
          "concreteType": "Note",
          "kind": "LinkedField",
          "name": "note",
          "plural": false,
          "selections": [
            {
              "alias": null,
              "args": null,
              "kind": "ScalarField",
              "name": "note_id",
              "storageKey": null
            },
            {
              "alias": null,
              "args": null,
              "kind": "ScalarField",
              "name": "note_type",
              "storageKey": null
            },
            {
              "alias": null,
              "args": null,
              "kind": "ScalarField",
              "name": "note_tag",
              "storageKey": null
            }
          ],
          "storageKey": null
        }
      ],
      "storageKey": null
    }
  ],
  "type": "Transaction",
  "abstractKey": null
};

(node as any).hash = "5e90c72265813e8a773e01ce93e97aff";

export default node;
