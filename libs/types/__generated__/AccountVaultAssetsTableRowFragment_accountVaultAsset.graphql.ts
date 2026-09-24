/**
 * @generated SignedSource<<313b9f55e50d872f30fec757f7265fb1>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type AccountVaultAssetsTableRowFragment_accountVaultAsset$data = {
  readonly account_bech: string;
  readonly amount: number;
  readonly faucet_account_bech: string | null;
  readonly faucet_id_prefix: any;
  readonly fungible_faucet_account: {
    readonly account_bech: string;
    readonly decimals: number | null;
    readonly symbol: string | null;
  } | null;
  readonly id: string;
  readonly " $fragmentType": "AccountVaultAssetsTableRowFragment_accountVaultAsset";
};
export type AccountVaultAssetsTableRowFragment_accountVaultAsset$key = {
  readonly " $data"?: AccountVaultAssetsTableRowFragment_accountVaultAsset$data;
  readonly " $fragmentSpreads": FragmentRefs<"AccountVaultAssetsTableRowFragment_accountVaultAsset">;
};

const node: ReaderFragment = (function(){
var v0 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "account_bech",
  "storageKey": null
};
return {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "AccountVaultAssetsTableRowFragment_accountVaultAsset",
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "id",
      "storageKey": null
    },
    (v0/*: any*/),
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
      "name": "faucet_account_bech",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "amount",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "concreteType": "FungibleFaucetAccount",
      "kind": "LinkedField",
      "name": "fungible_faucet_account",
      "plural": false,
      "selections": [
        (v0/*: any*/),
        {
          "alias": null,
          "args": null,
          "kind": "ScalarField",
          "name": "symbol",
          "storageKey": null
        },
        {
          "alias": null,
          "args": null,
          "kind": "ScalarField",
          "name": "decimals",
          "storageKey": null
        }
      ],
      "storageKey": null
    }
  ],
  "type": "AccountVaultAsset",
  "abstractKey": null
};
})();

(node as any).hash = "cc5cdfe6ae48a5b0795b473576126357";

export default node;
