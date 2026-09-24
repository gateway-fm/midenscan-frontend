import React from "react";
import { graphql } from "react-relay";

import { BaseItem } from "components/modules/Overview";
import { VerificationStatusBadge } from "components/modules/Verification";
import { useRelayQuery } from "libs/hooks";
import * as tooltipMessages from "libs/tooltipMessages";
import { AccountVerificationItemQuery } from "libs/types/__generated__/AccountVerificationItemQuery.graphql";

// Loaded separately from the account page query: resolving verification may ask the
// verification registry, and the rest of the overview should not wait for that.
const AccountVerificationItemQueryGRAPHQL = graphql`
  query AccountVerificationItemQuery($input: AccountInput!) {
    account(input: $input) {
      account_bech
      verification {
        status
        covered_procedures
        total_procedures
        components
      }
    }
  }
`;

export function AccountVerificationItem({ accountBech }: { accountBech: string }) {
  const { data, loading, error } = useRelayQuery<AccountVerificationItemQuery>(
    AccountVerificationItemQueryGRAPHQL,
    {
      input: {
        account_identifier: accountBech,
      },
    },
    {
      retain: true,
    }
  );

  if (error) {
    return null;
  }

  if (loading || !data?.account) {
    return (
      <BaseItem
        title="Verification"
        titleTooltipMsg={tooltipMessages.ACCOUNT_VERIFICATION}
        displayValue={
          <div className="h-5 w-40 rounded bg-gray-100 dark:bg-white/10 animate-pulse" />
        }
      />
    );
  }

  const verification = data.account.verification;
  if (!verification || verification.status === "UNKNOWN") {
    return null;
  }

  return (
    <BaseItem
      title="Verification"
      titleTooltipMsg={tooltipMessages.ACCOUNT_VERIFICATION}
      displayValue={
        <div
          data-testid="account-verification"
          className="flex flex-wrap items-center gap-x-2 gap-y-1"
        >
          <VerificationStatusBadge
            status={verification.status}
            coveredProcedures={verification.covered_procedures}
            totalProcedures={verification.total_procedures}
          />
          {verification.components.length > 0 ? (
            <span className="text-sm text-gray-700 dark:text-gray-300">
              {verification.components.join(", ")}
            </span>
          ) : null}
        </div>
      }
    />
  );
}
