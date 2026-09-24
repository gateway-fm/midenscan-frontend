import React from "react";
import { useRouter } from "next/router";

// TODO import all as import * as format from "libs/format"
import {
  getStringOrNull,
  normalizeAccountIdentifier,
  truncateSmart,
} from "libs/format";
import { PageMetaTagWrapper } from "components/modules/PageMetaTagWrapper";
import { AccountPage } from "components/common/AccountPage";

function Account() {
  const router = useRouter();
  const accountBechParam = getStringOrNull(router.query.account_bech);
  const accountBech = accountBechParam
    ? normalizeAccountIdentifier(accountBechParam)
    : null;
  const truncatedAccountBech = accountBech ? truncateSmart(accountBech) : "";

  return (
    <PageMetaTagWrapper title={`Account ${truncatedAccountBech}`}>
      <AccountPage accountBech={accountBech} loading={!router.isReady} />
    </PageMetaTagWrapper>
  );
}

export default Account;
