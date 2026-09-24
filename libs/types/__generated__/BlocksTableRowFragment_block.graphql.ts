/**
 * @generated SignedSource<<0e274ccf0660ff51031143517cc3e384>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type BlocksTableRowFragment_block$data = {
  readonly block_commitment: string;
  readonly block_number: number;
  readonly id: string;
  readonly number_of_transactions: number;
  readonly timestamp: number;
  readonly " $fragmentType": "BlocksTableRowFragment_block";
};
export type BlocksTableRowFragment_block$key = {
  readonly " $data"?: BlocksTableRowFragment_block$data;
  readonly " $fragmentSpreads": FragmentRefs<"BlocksTableRowFragment_block">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "BlocksTableRowFragment_block",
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
      "name": "block_commitment",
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
      "name": "timestamp",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "number_of_transactions",
      "storageKey": null
    }
  ],
  "type": "Block",
  "abstractKey": null
};

(node as any).hash = "5bc421bd23bf241d00afe3a531d34d81";

export default node;
