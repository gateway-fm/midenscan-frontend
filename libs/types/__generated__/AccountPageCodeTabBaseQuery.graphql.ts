/**
 * @generated SignedSource<<bd23651288967734fa6c0d71446384ef>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
export type AccountInput = {
  account_identifier: string;
};
export type AccountPageCodeTabBaseQuery$variables = {
  input: AccountInput;
};
export type AccountPageCodeTabBaseQuery$data = {
  readonly account: {
    readonly account_bech: string;
    readonly account_id: any;
    readonly code_procedure_roots: ReadonlyArray<string> | null;
  };
};
export type AccountPageCodeTabBaseQuery = {
  response: AccountPageCodeTabBaseQuery$data;
  variables: AccountPageCodeTabBaseQuery$variables;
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
  "name": "account_id",
  "storageKey": null
},
v4 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "code_procedure_roots",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "AccountPageCodeTabBaseQuery",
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
          (v4/*: any*/)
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
    "name": "AccountPageCodeTabBaseQuery",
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
          (v4/*: any*/),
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
    "cacheID": "e76eb4d79993cc4cb64686ad18eb8f7a",
    "id": null,
    "metadata": {},
    "name": "AccountPageCodeTabBaseQuery",
    "operationKind": "query",
    "text": "query AccountPageCodeTabBaseQuery(\n  $input: AccountInput!\n) {\n  account(input: $input) {\n    account_bech\n    account_id\n    code_procedure_roots\n    id\n  }\n}\n"
  }
};
})();

(node as any).hash = "e40994321dc4a8233e583455e18be4bc";

export default node;
