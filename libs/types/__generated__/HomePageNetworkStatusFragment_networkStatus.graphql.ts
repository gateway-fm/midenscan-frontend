/**
 * @generated SignedSource<<9ea0ccaea4b4ca6951ee377e5588adca>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type HomePageNetworkStatusFragment_networkStatus$data = {
  readonly dashboard_url: string;
  readonly rpc: {
    readonly version: string;
  };
  readonly status: string;
  readonly " $fragmentType": "HomePageNetworkStatusFragment_networkStatus";
};
export type HomePageNetworkStatusFragment_networkStatus$key = {
  readonly " $data"?: HomePageNetworkStatusFragment_networkStatus$data;
  readonly " $fragmentSpreads": FragmentRefs<"HomePageNetworkStatusFragment_networkStatus">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "HomePageNetworkStatusFragment_networkStatus",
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
  "type": "NetworkStatus",
  "abstractKey": null
};

(node as any).hash = "76a7b94b12c9b50a8eec635e797d9f41";

export default node;
