/**
 * @generated SignedSource<<cf42f78ae7eea66f937dd587958f323a>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type MidenAccountType = "Private" | "Public" | "%future added value";
export type AccountInput = {
  account_identifier: string;
};
export type AccountPageQuery$variables = {
  input: AccountInput;
};
export type AccountPageQuery$data = {
  readonly account: {
    readonly account_bech: string;
    readonly account_type: MidenAccountType | null;
    readonly " $fragmentSpreads": FragmentRefs<"AccountPageOverviewTabFragment_account" | "AccountPageStorageSlotTabFragment_account">;
  };
};
export type AccountPageQuery = {
  response: AccountPageQuery$data;
  variables: AccountPageQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "input"
  }
],
v1 = [
  {
    "kind": "Variable",
    "name": "input",
    "variableName": "input"
  }
],
v2 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "account_bech",
  "storageKey": null
},
v3 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "account_type",
  "storageKey": null
},
v4 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "AccountPageQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "Account",
        "kind": "LinkedField",
        "name": "account",
        "plural": false,
        "selections": [
          (v2/*: any*/),
          (v3/*: any*/),
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "AccountPageOverviewTabFragment_account"
          },
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "AccountPageStorageSlotTabFragment_account"
          }
        ],
        "storageKey": null
      }
    ],
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "AccountPageQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "Account",
        "kind": "LinkedField",
        "name": "account",
        "plural": false,
        "selections": [
          (v2/*: any*/),
          (v3/*: any*/),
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
              },
              (v4/*: any*/)
            ],
            "storageKey": null
          },
          (v4/*: any*/)
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "4768cd3a3ca4cbe044bc192c24f39252",
    "id": null,
    "metadata": {},
    "name": "AccountPageQuery",
    "operationKind": "query",
    "text": "query AccountPageQuery(\n  $input: AccountInput!\n) {\n  account(input: $input) {\n    account_bech\n    account_type\n    ...AccountPageOverviewTabFragment_account\n    ...AccountPageStorageSlotTabFragment_account\n    id\n  }\n}\n\nfragment AccountPageOverviewTabFragment_account on Account {\n  account_bech\n  account_id\n  account_type\n  code_size\n  deployed_at_block_number\n  latest_account_update {\n    final_state_commitment\n    block_number\n    id\n  }\n}\n\nfragment AccountPageStorageSlotTabFragment_account on Account {\n  account_bech\n}\n"
  }
};
})();

(node as any).hash = "5f4a8f60c23b54097f47a287ad6c55ef";

export default node;
