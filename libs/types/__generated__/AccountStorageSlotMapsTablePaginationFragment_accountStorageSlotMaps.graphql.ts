/**
 * @generated SignedSource<<b2bf3be973637f254b1dd7370970769b>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment, RefetchableFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps$data = {
  readonly accountStorageSlotMaps: {
    readonly edges: ReadonlyArray<{
      readonly node: {
        readonly id: string;
        readonly " $fragmentSpreads": FragmentRefs<"AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap">;
      };
    }>;
  };
  readonly " $fragmentType": "AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps";
};
export type AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps$key = {
  readonly " $data"?: AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps$data;
  readonly " $fragmentSpreads": FragmentRefs<"AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps">;
};

const node: ReaderFragment = (function(){
var v0 = [
  "accountStorageSlotMaps"
];
return {
  "argumentDefinitions": [
    {
      "defaultValue": null,
      "kind": "LocalArgument",
      "name": "after"
    },
    {
      "defaultValue": null,
      "kind": "LocalArgument",
      "name": "first"
    },
    {
      "defaultValue": null,
      "kind": "LocalArgument",
      "name": "input"
    }
  ],
  "kind": "Fragment",
  "metadata": {
    "connection": [
      {
        "count": "first",
        "cursor": "after",
        "direction": "forward",
        "path": (v0/*: any*/)
      }
    ],
    "refetch": {
      "connection": {
        "forward": {
          "count": "first",
          "cursor": "after"
        },
        "backward": null,
        "path": (v0/*: any*/)
      },
      "fragmentPathInResult": [],
      "operation": require('./AccountStorageSlotMapsTablePaginationFragment.graphql')
    }
  },
  "name": "AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps",
  "selections": [
    {
      "alias": "accountStorageSlotMaps",
      "args": [
        {
          "kind": "Variable",
          "name": "input",
          "variableName": "input"
        }
      ],
      "concreteType": "AccountStorageSlotMapConnection",
      "kind": "LinkedField",
      "name": "__AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps_connection",
      "plural": false,
      "selections": [
        {
          "alias": null,
          "args": null,
          "concreteType": "AccountStorageSlotMapEdge",
          "kind": "LinkedField",
          "name": "edges",
          "plural": true,
          "selections": [
            {
              "alias": null,
              "args": null,
              "concreteType": "AccountStorageSlotMap",
              "kind": "LinkedField",
              "name": "node",
              "plural": false,
              "selections": [
                {
                  "alias": null,
                  "args": null,
                  "kind": "ScalarField",
                  "name": "id",
                  "storageKey": null
                },
                {
                  "args": null,
                  "kind": "FragmentSpread",
                  "name": "AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap"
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
    }
  ],
  "type": "Query",
  "abstractKey": null
};
})();

(node as any).hash = "ca1bd9a8fe8c3594243509dea873fae2";

export default node;
