/**
 * @generated SignedSource<<7a8fcf8b9ab6a630e0901d51020b3323>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap$data = {
  readonly decoded_value: any | null;
  readonly id: string;
  readonly key: string;
  readonly last_updated_at_block_number: number;
  readonly value: string;
  readonly " $fragmentType": "AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap";
};
export type AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap$key = {
  readonly " $data"?: AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap$data;
  readonly " $fragmentSpreads": FragmentRefs<"AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap",
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "id",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "key",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "value",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "last_updated_at_block_number",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "decoded_value",
      "storageKey": null
    }
  ],
  "type": "AccountStorageSlotMap",
  "abstractKey": null
};

(node as any).hash = "e5180c2e3f143216b1a32d83944a461f";

export default node;
