/**
 * @generated SignedSource<<ce242b2630f81f7304a2e05a95031109>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type BlocksTableMiniRowFragment_block$data = {
  readonly block_commitment: string;
  readonly block_number: number;
  readonly timestamp: number;
  readonly " $fragmentType": "BlocksTableMiniRowFragment_block";
};
export type BlocksTableMiniRowFragment_block$key = {
  readonly " $data"?: BlocksTableMiniRowFragment_block$data;
  readonly " $fragmentSpreads": FragmentRefs<"BlocksTableMiniRowFragment_block">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "BlocksTableMiniRowFragment_block",
  "selections": [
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
    }
  ],
  "type": "Block",
  "abstractKey": null
};

(node as any).hash = "bf7e228a10f8c8cb7e494590da21f89d";

export default node;
