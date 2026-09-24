/**
 * @generated SignedSource<<3635d9d7fa551ff7fa8a6b600e29f210>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment, RefetchableFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type AccountStorageSlotsTablePaginationFragment_accountStorageSlots$data = {
  readonly accountStorageSlots: {
    readonly edges: ReadonlyArray<{
      readonly node: {
        readonly id: string;
        readonly " $fragmentSpreads": FragmentRefs<"AccountStorageSlotsTableRowFragment_accountStorageSlot">;
      };
    }>;
  };
  readonly " $fragmentType": "AccountStorageSlotsTablePaginationFragment_accountStorageSlots";
};
export type AccountStorageSlotsTablePaginationFragment_accountStorageSlots$key = {
  readonly " $data"?: AccountStorageSlotsTablePaginationFragment_accountStorageSlots$data;
  readonly " $fragmentSpreads": FragmentRefs<"AccountStorageSlotsTablePaginationFragment_accountStorageSlots">;
};

const node: ReaderFragment = (function(){
var v0 = [
  "accountStorageSlots"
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
      "operation": require('./AccountStorageSlotsTablePaginationFragment.graphql')
    }
  },
  "name": "AccountStorageSlotsTablePaginationFragment_accountStorageSlots",
  "selections": [
    {
      "alias": "accountStorageSlots",
      "args": [
        {
          "kind": "Variable",
          "name": "input",
          "variableName": "input"
        }
      ],
      "concreteType": "AccountStorageSlotConnection",
      "kind": "LinkedField",
      "name": "__AccountStorageSlotsTablePaginationFragment_accountStorageSlots_connection",
      "plural": false,
      "selections": [
        {
          "alias": null,
          "args": null,
          "concreteType": "AccountStorageSlotEdge",
          "kind": "LinkedField",
          "name": "edges",
          "plural": true,
          "selections": [
            {
              "alias": null,
              "args": null,
              "concreteType": "AccountStorageSlot",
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
                  "name": "AccountStorageSlotsTableRowFragment_accountStorageSlot"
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

(node as any).hash = "ef49e85a11f0fc13e671bffdee39e284";

export default node;
