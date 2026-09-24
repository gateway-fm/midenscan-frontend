/**
 * @generated SignedSource<<81495705bcd3544a8b1ce441879936d9>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type NoteAssetsTableRowFragment_noteAsset$data = {
  readonly amount: number;
  readonly faucet_id_prefix: any;
  readonly id: string;
  readonly note_id: string;
  readonly " $fragmentType": "NoteAssetsTableRowFragment_noteAsset";
};
export type NoteAssetsTableRowFragment_noteAsset$key = {
  readonly " $data"?: NoteAssetsTableRowFragment_noteAsset$data;
  readonly " $fragmentSpreads": FragmentRefs<"NoteAssetsTableRowFragment_noteAsset">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "NoteAssetsTableRowFragment_noteAsset",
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
      "name": "faucet_id_prefix",
      "storageKey": null
    },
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
      "name": "amount",
      "storageKey": null
    }
  ],
  "type": "NoteAsset",
  "abstractKey": null
};

(node as any).hash = "4d44506983c230be216c3aadca9877af";

export default node;
