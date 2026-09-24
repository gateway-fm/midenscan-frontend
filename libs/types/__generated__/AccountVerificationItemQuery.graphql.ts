/**
 * @generated SignedSource<<aa86cc2a3f2fac383f9cb9624c346438>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
export type VerificationStatus = "PARTIAL" | "UNKNOWN" | "UNVERIFIED" | "VERIFIED" | "%future added value";
export type AccountInput = {
  account_identifier: string;
};
export type AccountVerificationItemQuery$variables = {
  input: AccountInput;
};
export type AccountVerificationItemQuery$data = {
  readonly account: {
    readonly account_bech: string;
    readonly verification: {
      readonly components: ReadonlyArray<string>;
      readonly covered_procedures: number;
      readonly status: VerificationStatus;
      readonly total_procedures: number;
    } | null;
  };
};
export type AccountVerificationItemQuery = {
  response: AccountVerificationItemQuery$data;
  variables: AccountVerificationItemQuery$variables;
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
  "concreteType": "AccountVerification",
  "kind": "LinkedField",
  "name": "verification",
  "plural": false,
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "status",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "covered_procedures",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "total_procedures",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "components",
      "storageKey": null
    }
  ],
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "AccountVerificationItemQuery",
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
          (v3/*: any*/)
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
    "name": "AccountVerificationItemQuery",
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
            "name": "id",
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "359d5e890afc53cc73110cc4d837fee8",
    "id": null,
    "metadata": {},
    "name": "AccountVerificationItemQuery",
    "operationKind": "query",
    "text": "query AccountVerificationItemQuery(\n  $input: AccountInput!\n) {\n  account(input: $input) {\n    account_bech\n    verification {\n      status\n      covered_procedures\n      total_procedures\n      components\n    }\n    id\n  }\n}\n"
  }
};
})();

(node as any).hash = "19f45f2486e9516821526e99acfdb680";

export default node;
