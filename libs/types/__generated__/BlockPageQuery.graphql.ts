/**
 * @generated SignedSource<<d145c64e5f1af3668396adef5792219a>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type BlockInput = {
  block_identifier: string;
};
export type BlockPageQuery$variables = {
  input: BlockInput;
};
export type BlockPageQuery$data = {
  readonly block: {
    readonly block_number: number;
    readonly number_of_account_updates: number;
    readonly number_of_notes: number;
    readonly number_of_nullifiers: number;
    readonly number_of_transactions: number;
    readonly " $fragmentSpreads": FragmentRefs<"BlockPageOverviewTabFragment_block">;
  };
};
export type BlockPageQuery = {
  response: BlockPageQuery$data;
  variables: BlockPageQuery$variables;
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
  "name": "block_number",
  "storageKey": null
},
v3 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "number_of_account_updates",
  "storageKey": null
},
v4 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "number_of_transactions",
  "storageKey": null
},
v5 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "number_of_notes",
  "storageKey": null
},
v6 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "number_of_nullifiers",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "BlockPageQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "Block",
        "kind": "LinkedField",
        "name": "block",
        "plural": false,
        "selections": [
          (v2/*: any*/),
          (v3/*: any*/),
          (v4/*: any*/),
          (v5/*: any*/),
          (v6/*: any*/),
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "BlockPageOverviewTabFragment_block"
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
    "name": "BlockPageQuery",
    "selections": [
      {
        "alias": null,
        "args": (v1/*: any*/),
        "concreteType": "Block",
        "kind": "LinkedField",
        "name": "block",
        "plural": false,
        "selections": [
          (v2/*: any*/),
          (v3/*: any*/),
          (v4/*: any*/),
          (v5/*: any*/),
          (v6/*: any*/),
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
          },
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "id",
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "2485910c9b9092a41df03a808d7bd9f1",
    "id": null,
    "metadata": {},
    "name": "BlockPageQuery",
    "operationKind": "query",
    "text": "query BlockPageQuery(\n  $input: BlockInput!\n) {\n  block(input: $input) {\n    block_number\n    number_of_account_updates\n    number_of_transactions\n    number_of_notes\n    number_of_nullifiers\n    ...BlockPageOverviewTabFragment_block\n    id\n  }\n}\n\nfragment BlockPageOverviewTabFragment_block on Block {\n  block_commitment\n  block_number\n  timestamp\n  chain_commitment\n  account_root\n  nullifier_root\n  note_root\n  tx_commitment\n  proof_commitment\n}\n"
  }
};
})();

(node as any).hash = "3b8f8e8bf1c2463c886e979e9776b044";

export default node;
