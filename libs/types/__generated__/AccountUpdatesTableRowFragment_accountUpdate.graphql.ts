/**
 * @generated SignedSource<<a6649171dc7bdf6e8edc5b78c006d91b>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
export type MidenAccountType = "Private" | "Public" | "%future added value";
import { FragmentRefs } from "relay-runtime";
export type AccountUpdatesTableRowFragment_accountUpdate$data = {
  readonly account: {
    readonly account_type: MidenAccountType | null;
  };
  readonly account_bech: string;
  readonly block_number: number;
  readonly final_state_commitment: string;
  readonly id: string;
  readonly nonce_delta: number | null;
  readonly " $fragmentType": "AccountUpdatesTableRowFragment_accountUpdate";
};
export type AccountUpdatesTableRowFragment_accountUpdate$key = {
  readonly " $data"?: AccountUpdatesTableRowFragment_accountUpdate$data;
  readonly " $fragmentSpreads": FragmentRefs<"AccountUpdatesTableRowFragment_accountUpdate">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "AccountUpdatesTableRowFragment_accountUpdate",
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
      "name": "final_state_commitment",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "nonce_delta",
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
      "concreteType": "Account",
      "kind": "LinkedField",
      "name": "account",
      "plural": false,
      "selections": [
        {
          "alias": null,
          "args": null,
          "kind": "ScalarField",
          "name": "account_type",
          "storageKey": null
        }
      ],
      "storageKey": null
    }
  ],
  "type": "AccountUpdate",
  "abstractKey": null
};

(node as any).hash = "fbe84f179a8b7b19acf13dd9774d7cae";

export default node;
