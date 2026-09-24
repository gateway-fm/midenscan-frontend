/**
 * @generated SignedSource<<27e421294edab937fdbbcd7e1d826255>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type HomePageNetworkStatusQuery$variables = {};
export type HomePageNetworkStatusQuery$data = {
  readonly networkStatus: {
    readonly " $fragmentSpreads": FragmentRefs<"HomePageNetworkStatusFragment_networkStatus">;
  };
};
export type HomePageNetworkStatusQuery = {
  response: HomePageNetworkStatusQuery$data;
  variables: HomePageNetworkStatusQuery$variables;
};

const node: ConcreteRequest = {
  "fragment": {
    "argumentDefinitions": [],
    "kind": "Fragment",
    "metadata": null,
    "name": "HomePageNetworkStatusQuery",
    "selections": [
      {
        "alias": null,
        "args": null,
        "concreteType": "NetworkStatus",
        "kind": "LinkedField",
        "name": "networkStatus",
        "plural": false,
        "selections": [
          {
            "args": null,
            "kind": "FragmentSpread",
            "name": "HomePageNetworkStatusFragment_networkStatus"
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
    "argumentDefinitions": [],
    "kind": "Operation",
    "name": "HomePageNetworkStatusQuery",
    "selections": [
      {
        "alias": null,
        "args": null,
        "concreteType": "NetworkStatus",
        "kind": "LinkedField",
        "name": "networkStatus",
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
            "name": "dashboard_url",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "concreteType": "RpcStatus",
            "kind": "LinkedField",
            "name": "rpc",
            "plural": false,
            "selections": [
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "version",
                "storageKey": null
              }
            ],
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "e892209893566f5d6bb6c33d50980a2b",
    "id": null,
    "metadata": {},
    "name": "HomePageNetworkStatusQuery",
    "operationKind": "query",
    "text": "query HomePageNetworkStatusQuery {\n  networkStatus {\n    ...HomePageNetworkStatusFragment_networkStatus\n  }\n}\n\nfragment HomePageNetworkStatusFragment_networkStatus on NetworkStatus {\n  status\n  dashboard_url\n  rpc {\n    version\n  }\n}\n"
  }
};

(node as any).hash = "1f208869eb0b9a558add1bb53edff699";

export default node;
