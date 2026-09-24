/**
 * @generated SignedSource<<40e0be5eb2c212ff41a574a069f7802b>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
export type MidenAccountType = "Private" | "Public" | "%future added value";
import { FragmentRefs } from "relay-runtime";
export type AccountsTableRowFragment_account$data = {
  readonly account_bech: string;
  readonly account_type: MidenAccountType | null;
  readonly deployed_at_block_number: number;
  readonly id: string;
  readonly " $fragmentType": "AccountsTableRowFragment_account";
};
export type AccountsTableRowFragment_account$key = {
  readonly " $data"?: AccountsTableRowFragment_account$data;
  readonly " $fragmentSpreads": FragmentRefs<"AccountsTableRowFragment_account">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "AccountsTableRowFragment_account",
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
      "name": "account_bech",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "account_type",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "deployed_at_block_number",
      "storageKey": null
    }
  ],
  "type": "Account",
  "abstractKey": null
};

(node as any).hash = "f18cfa91db0811a670a6f040e44885eb";

export default node;
