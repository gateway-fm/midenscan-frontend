/**
 * @generated SignedSource<<041cf79961df68c01177dadbe96933c1>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type AccountVaultAssetsInput = {
  account_bech: string;
};
export type AccountVaultAssetsTableQuery$variables = {
  after?: string | null;
  first: number;
  input: AccountVaultAssetsInput;
};
export type AccountVaultAssetsTableQuery$data = {
  readonly " $fragmentSpreads": FragmentRefs<"AccountVaultAssetsTablePaginationFragment_accountVaultAssets">;
};
export type AccountVaultAssetsTableQuery = {
  response: AccountVaultAssetsTableQuery$data;
  variables: AccountVaultAssetsTableQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "after"
},
v1 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "first"
},
v2 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "input"
},
v3 = [
  {
    "kind": "Variable",
    "name": "after",
    "variableName": "after"
  },
  {
    "kind": "Variable",
    "name": "first",
    "variableName": "first"
  },
  {
    "kind": "Variable",
    "name": "input",
    "variableName": "input"
  }
],
v4 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
},
v5 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "account_bech",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": [
      (v0/*: any*/),
      (v1/*: any*/),
      (v2/*: any*/)
    ],
    "kind": "Fragment",
    "metadata": null,
    "name": "AccountVaultAssetsTableQuery",
    "selections": [
      {
        "args": (v3/*: any*/),
        "kind": "FragmentSpread",
        "name": "AccountVaultAssetsTablePaginationFragment_accountVaultAssets"
      }
    ],
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [
      (v1/*: any*/),
      (v0/*: any*/),
      (v2/*: any*/)
    ],
    "kind": "Operation",
    "name": "AccountVaultAssetsTableQuery",
    "selections": [
      {
        "alias": null,
        "args": (v3/*: any*/),
        "concreteType": "AccountVaultAssetConnection",
        "kind": "LinkedField",
        "name": "accountVaultAssets",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": null,
            "concreteType": "AccountVaultAssetEdge",
            "kind": "LinkedField",
            "name": "edges",
            "plural": true,
            "selections": [
              {
                "alias": null,
                "args": null,
                "concreteType": "AccountVaultAsset",
                "kind": "LinkedField",
                "name": "node",
                "plural": false,
                "selections": [
                  (v4/*: any*/),
                  (v5/*: any*/),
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
                      (v5/*: any*/),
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
                      },
                      (v4/*: any*/)
                    ],
                    "storageKey": null
                  },
                  {
                    "alias": null,
                    "args": null,
                    "kind": "ScalarField",
                    "name": "__typename",
                    "storageKey": null
                  }
                ],
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "cursor",
                "storageKey": null
              }
            ],
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "concreteType": "PageInfo",
            "kind": "LinkedField",
            "name": "pageInfo",
            "plural": false,
            "selections": [
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "endCursor",
                "storageKey": null
              },
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "hasNextPage",
                "storageKey": null
              }
            ],
            "storageKey": null
          }
        ],
        "storageKey": null
      },
      {
        "alias": null,
        "args": (v3/*: any*/),
        "filters": [
          "input"
        ],
        "handle": "connection",
        "key": "AccountVaultAssetsTablePaginationFragment_accountVaultAssets",
        "kind": "LinkedHandle",
        "name": "accountVaultAssets"
      }
    ]
  },
  "params": {
    "cacheID": "ecf143d5847e3cdf8883eea6fbb35129",
    "id": null,
    "metadata": {},
    "name": "AccountVaultAssetsTableQuery",
    "operationKind": "query",
    "text": "query AccountVaultAssetsTableQuery(\n  $first: Int!\n  $after: String\n  $input: AccountVaultAssetsInput!\n) {\n  ...AccountVaultAssetsTablePaginationFragment_accountVaultAssets_2DAjA4\n}\n\nfragment AccountVaultAssetsTablePaginationFragment_accountVaultAssets_2DAjA4 on Query {\n  accountVaultAssets(first: $first, after: $after, input: $input) {\n    edges {\n      node {\n        id\n        ...AccountVaultAssetsTableRowFragment_accountVaultAsset\n        __typename\n      }\n      cursor\n    }\n    pageInfo {\n      endCursor\n      hasNextPage\n    }\n  }\n}\n\nfragment AccountVaultAssetsTableRowFragment_accountVaultAsset on AccountVaultAsset {\n  id\n  account_bech\n  faucet_id_prefix\n  faucet_account_bech\n  amount\n  fungible_faucet_account {\n    account_bech\n    symbol\n    decimals\n    id\n  }\n}\n"
  }
};
})();

(node as any).hash = "516d5ca75bd0540ce4e4e827d28b076d";

export default node;
