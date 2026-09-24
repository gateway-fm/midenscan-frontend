/**
 * @generated SignedSource<<c9f3f095e9100a5d55014b6984f7734f>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { Fragment, ReaderFragment } from 'relay-runtime';
export type MidenAccountStorageSlotType = "Map" | "Value" | "%future added value";
import { FragmentRefs } from "relay-runtime";
export type AccountStorageSlotsTableRowFragment_accountStorageSlot$data = {
  readonly account_storage_slot_type: MidenAccountStorageSlotType;
  readonly decoded_value: any | null;
  readonly id: string;
  readonly last_updated_at_block_number: number;
  readonly map_items_count: any;
  readonly slot_index: string;
  readonly value: string;
  readonly " $fragmentType": "AccountStorageSlotsTableRowFragment_accountStorageSlot";
};
export type AccountStorageSlotsTableRowFragment_accountStorageSlot$key = {
  readonly " $data"?: AccountStorageSlotsTableRowFragment_accountStorageSlot$data;
  readonly " $fragmentSpreads": FragmentRefs<"AccountStorageSlotsTableRowFragment_accountStorageSlot">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "AccountStorageSlotsTableRowFragment_accountStorageSlot",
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
      "name": "slot_index",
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
      "name": "account_storage_slot_type",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "map_items_count",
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
  "type": "AccountStorageSlot",
  "abstractKey": null
};

(node as any).hash = "6dd835a7d7543d575401db76d3d17e8e";

export default node;
