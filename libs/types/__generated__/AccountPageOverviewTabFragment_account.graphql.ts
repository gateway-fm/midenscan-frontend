/**
 * @generated SignedSource<<cb0389de85689c94b70a40bfbdf80e82>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
export type MidenAccountType = "Private" | "Public" | "%future added value";
import { FragmentRefs } from "relay-runtime";
export type AccountPageOverviewTabFragment_account$data = {
  readonly account_bech: string;
  readonly account_id: any;
  readonly account_type: MidenAccountType | null;
  readonly code_size: number;
  readonly deployed_at_block_number: number;
  readonly latest_account_update: {
    readonly block_number: number;
    readonly final_state_commitment: string;
  };
  readonly " $fragmentType": "AccountPageOverviewTabFragment_account";
};
export type AccountPageOverviewTabFragment_account$key = {
  readonly " $data"?: AccountPageOverviewTabFragment_account$data;
  readonly " $fragmentSpreads": FragmentRefs<"AccountPageOverviewTabFragment_account">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "AccountPageOverviewTabFragment_account",
  "selections": [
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
      "name": "account_id",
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
      "name": "code_size",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "deployed_at_block_number",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "concreteType": "AccountUpdate",
      "kind": "LinkedField",
      "name": "latest_account_update",
      "plural": false,
      "selections": [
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
          "name": "block_number",
          "storageKey": null
        }
      ],
      "storageKey": null
    }
  ],
  "type": "Account",
  "abstractKey": null
};

(node as any).hash = "6d2bddde12127859642be3962ff7859a";

export default node;
