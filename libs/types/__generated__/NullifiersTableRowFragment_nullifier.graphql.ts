/**
 * @generated SignedSource<<a7c58a5f32674b06e081efa6b2cfdbf8>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type NullifiersTableRowFragment_nullifier$data = {
  readonly block_number: number;
  readonly id: string;
  readonly nullifier: string;
  readonly " $fragmentType": "NullifiersTableRowFragment_nullifier";
};
export type NullifiersTableRowFragment_nullifier$key = {
  readonly " $data"?: NullifiersTableRowFragment_nullifier$data;
  readonly " $fragmentSpreads": FragmentRefs<"NullifiersTableRowFragment_nullifier">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "NullifiersTableRowFragment_nullifier",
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
      "name": "nullifier",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "block_number",
      "storageKey": null
    }
  ],
  "type": "Nullifier",
  "abstractKey": null
};

(node as any).hash = "4530b28115c20940d8e2f34f352c5a36";

export default node;
