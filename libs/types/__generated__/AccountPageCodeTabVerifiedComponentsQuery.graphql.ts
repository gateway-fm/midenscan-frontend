/**
 * @generated SignedSource<<bb2f8f09fc967ba9126d599765830768>>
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
export type AccountPageCodeTabVerifiedComponentsQuery$variables = {
  input: AccountInput;
};
export type AccountPageCodeTabVerifiedComponentsQuery$data = {
  readonly account: {
    readonly account_bech: string;
    readonly verification: {
      readonly covered_procedures: number;
      readonly status: VerificationStatus;
      readonly total_procedures: number;
    } | null;
    readonly verified_components: ReadonlyArray<{
      readonly id: string;
      readonly is_custom: boolean;
      readonly name: string;
      readonly package_digest: string | null;
      readonly package_type: string | null;
      readonly procedure_digests: ReadonlyArray<string>;
      readonly source: string | null;
      readonly timestamp: number;
    }> | null;
  };
};
export type AccountPageCodeTabVerifiedComponentsQuery = {
  response: AccountPageCodeTabVerifiedComponentsQuery$data;
  variables: AccountPageCodeTabVerifiedComponentsQuery$variables;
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
    }
  ],
  "storageKey": null
},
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
  "concreteType": "AccountVerifiedComponent",
  "kind": "LinkedField",
  "name": "verified_components",
  "plural": true,
  "selections": [
    (v4/*: any*/),
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "name",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "procedure_digests",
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
      "name": "is_custom",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "package_type",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "package_digest",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "source",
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
    "name": "AccountPageCodeTabVerifiedComponentsQuery",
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
          (v5/*: any*/)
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
    "name": "AccountPageCodeTabVerifiedComponentsQuery",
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
          (v5/*: any*/),
          (v4/*: any*/)
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "7af7df87bda7df47d90d1ae70caa42ca",
    "id": null,
    "metadata": {},
    "name": "AccountPageCodeTabVerifiedComponentsQuery",
    "operationKind": "query",
    "text": "query AccountPageCodeTabVerifiedComponentsQuery(\n  $input: AccountInput!\n) {\n  account(input: $input) {\n    account_bech\n    verification {\n      status\n      covered_procedures\n      total_procedures\n    }\n    verified_components {\n      id\n      name\n      procedure_digests\n      timestamp\n      is_custom\n      package_type\n      package_digest\n      source\n    }\n    id\n  }\n}\n"
  }
};
})();

(node as any).hash = "9be882dfc6bab3316faa3cd67fbc1606";

export default node;
