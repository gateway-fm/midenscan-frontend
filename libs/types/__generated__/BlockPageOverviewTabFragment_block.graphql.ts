/**
 * @generated SignedSource<<f84a9fec0c481a213d979ba1491de460>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type BlockPageOverviewTabFragment_block$data = {
  readonly account_root: string;
  readonly block_commitment: string;
  readonly block_number: number;
  readonly chain_commitment: string;
  readonly note_root: string;
  readonly nullifier_root: string;
  readonly proof_commitment: string;
  readonly timestamp: number;
  readonly tx_commitment: string;
  readonly " $fragmentType": "BlockPageOverviewTabFragment_block";
};
export type BlockPageOverviewTabFragment_block$key = {
  readonly " $data"?: BlockPageOverviewTabFragment_block$data;
  readonly " $fragmentSpreads": FragmentRefs<"BlockPageOverviewTabFragment_block">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "BlockPageOverviewTabFragment_block",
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
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "chain_commitment",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "account_root",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "nullifier_root",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "note_root",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "tx_commitment",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "proof_commitment",
      "storageKey": null
    }
  ],
  "type": "Block",
  "abstractKey": null
};

(node as any).hash = "573f1cd17469549ba123d5fddfd8be62";

export default node;
