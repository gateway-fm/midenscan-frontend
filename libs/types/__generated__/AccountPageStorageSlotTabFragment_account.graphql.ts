/**
 * @generated SignedSource<<0605d12fff23cc443ac2a3a93713fd0c>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type AccountPageStorageSlotTabFragment_account$data = {
  readonly account_bech: string;
  readonly " $fragmentType": "AccountPageStorageSlotTabFragment_account";
};
export type AccountPageStorageSlotTabFragment_account$key = {
  readonly " $data"?: AccountPageStorageSlotTabFragment_account$data;
  readonly " $fragmentSpreads": FragmentRefs<"AccountPageStorageSlotTabFragment_account">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "AccountPageStorageSlotTabFragment_account",
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "account_bech",
      "storageKey": null
    }
  ],
  "type": "Account",
  "abstractKey": null
};

(node as any).hash = "3eea68bf75b1fdbad2d65d1f77771c1f";

export default node;
