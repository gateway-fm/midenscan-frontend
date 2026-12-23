/**
 * @generated SignedSource<<37a7186d899205912e4e19f99e24d247>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
export type MidenNoteType = "Private" | "Public" | "%future added value";
import { FragmentRefs } from "relay-runtime";
export type TransactionPageOutputNotesTabFragment_transaction$data = {
  readonly output_notes: ReadonlyArray<{
    readonly note: {
      readonly note_tag: number;
      readonly note_type: MidenNoteType;
    } | null;
    readonly note_id: string;
  }>;
  readonly " $fragmentType": "TransactionPageOutputNotesTabFragment_transaction";
};
export type TransactionPageOutputNotesTabFragment_transaction$key = {
  readonly " $data"?: TransactionPageOutputNotesTabFragment_transaction$data;
  readonly " $fragmentSpreads": FragmentRefs<"TransactionPageOutputNotesTabFragment_transaction">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "TransactionPageOutputNotesTabFragment_transaction",
  "selections": [
    {
      "alias": null,
      "args": null,
      "concreteType": "TransactionOutputNote",
      "kind": "LinkedField",
      "name": "output_notes",
      "plural": true,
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
          "concreteType": "Note",
          "kind": "LinkedField",
          "name": "note",
          "plural": false,
          "selections": [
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

(node as any).hash = "0a498c793f1c5e9d59f247111a3bd72f";

export default node;
