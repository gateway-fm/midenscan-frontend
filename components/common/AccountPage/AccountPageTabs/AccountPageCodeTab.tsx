import React from "react";
import { graphql } from "react-relay";
import { CheckCircleIcon } from "@heroicons/react/24/solid";

import { useRelayQuery } from "libs/hooks";
import { AccountPageCodeTabBaseQuery } from "libs/types/__generated__/AccountPageCodeTabBaseQuery.graphql";
import { AccountPageCodeTabVerifiedComponentsQuery } from "libs/types/__generated__/AccountPageCodeTabVerifiedComponentsQuery.graphql";
import {
  VerificationStatusBadge,
  VerifyResourceLink,
} from "components/modules/Verification";
import {
  formatPackageType,
  formatVerificationSource,
  formatVerificationTimestamp,
} from "libs/verification";

const AccountPageCodeTabBaseQueryGRAPHQL = graphql`
  query AccountPageCodeTabBaseQuery($input: AccountInput!) {
    account(input: $input) {
      account_bech
      account_id
      code_procedure_roots
    }
  }
`;

// Loaded separately: resolving verification may ask the verification registry, and the
// on-chain code should render even when that is slow or unavailable.
const AccountPageCodeTabVerifiedComponentsQueryGRAPHQL = graphql`
  query AccountPageCodeTabVerifiedComponentsQuery($input: AccountInput!) {
    account(input: $input) {
      account_bech
      verification {
        status
        covered_procedures
        total_procedures
      }
      verified_components {
        id
        name
        procedure_digests
        timestamp
        is_custom
        package_type
        package_digest
        source
      }
    }
  }
`;

type AccountCodeTabAccount = NonNullable<AccountPageCodeTabBaseQuery["response"]["account"]>;
type VerifiedAccount = NonNullable<AccountPageCodeTabVerifiedComponentsQuery["response"]["account"]>;
type AccountVerification = NonNullable<VerifiedAccount["verification"]>;
type VerifiedComponent = NonNullable<VerifiedAccount["verified_components"]>[number];

function ProcedureCard({
  digest,
  verified,
}: {
  digest: string;
  verified: boolean;
}) {
  return (
    <div
      data-testid="procedure-digest"
      className="group relative flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:border-brand-500/30 transition-all duration-200 shadow-sm hover:shadow-md"
    >
      {verified && (
        <div className="shrink-0">
          <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-500/10 text-green-500 ring-1 ring-green-500/20">
            <CheckCircleIcon className="h-6 w-6" title="Verified" />
          </div>
        </div>
      )}
      <div className="flex-1 min-w-0 space-y-1">
        <div className="font-mono text-xs break-all text-gray-900 dark:text-white font-medium select-all">
          {digest}
        </div>
      </div>
    </div>
  );
}

function MetaField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 dark:text-gray-600 block">
        {label}
      </span>
      <div className="text-xs text-gray-600 dark:text-gray-300 break-all">{children}</div>
    </div>
  );
}

/**
 * Summary of how much of the account code is explained by known components, with the
 * link to verify the source of what is not.
 */
function VerificationSummary({
  accountId,
  verification,
}: {
  accountId: string;
  verification: AccountVerification | null;
}) {
  const status = verification?.status;
  const fullyVerified = status === "VERIFIED";
  // Coverage numbers only mean something for a resolved status; UNKNOWN (no code) or a
  // failed lookup must not read like a coverage result.
  const hasCoverage = status === "VERIFIED" || status === "PARTIAL" || status === "UNVERIFIED";

  return (
    <div
      data-testid="verification-summary"
      className="bg-white dark:bg-transparent px-4 py-8 sm:grid sm:grid-cols-[200px_1fr] md:grid-cols-[240px_1fr] sm:gap-12 sm:px-8 border-b border-gray-100 dark:border-white/5"
    >
      <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-tight">
          Source Verification
        </h3>
        <p className="mt-2 text-xs text-gray-400 leading-relaxed">
          Standard components are recognised by the explorer. Custom components are
          verified against their source code through the Miden source code verification
          service.
        </p>
      </dt>
      <dd className="mt-6 sm:mt-0 min-w-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {status ? (
            <VerificationStatusBadge
              status={status}
              coveredProcedures={verification?.covered_procedures}
              totalProcedures={verification?.total_procedures}
            />
          ) : null}
          {verification && hasCoverage && !fullyVerified ? (
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {verification.total_procedures - verification.covered_procedures} of{" "}
              {verification.total_procedures} procedures are not covered by a known component
            </span>
          ) : null}
          {fullyVerified ? (
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Every procedure of this account belongs to a known component
            </span>
          ) : null}
          {!hasCoverage ? (
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {verification
                ? "Verification status is not available for this account."
                : "Verification status could not be loaded."}
            </span>
          ) : null}
        </div>
        <VerifyResourceLink
          resourceId={accountId}
          label={fullyVerified ? "Verify another component" : "Verify this account's source"}
          variant={fullyVerified ? "subtle" : "primary"}
        />
      </dd>
    </div>
  );
}

function VerifiedComponentSection({
  component,
  matchedProcedures,
}: {
  component: VerifiedComponent;
  matchedProcedures: string[];
}) {
  const verifiedAt = formatVerificationTimestamp(component.timestamp);
  const source = formatVerificationSource(component.source);
  const packageType = formatPackageType(component.package_type);

  return (
    <div
      data-testid="verified-component"
      data-custom={component.is_custom ? "true" : "false"}
      className="bg-white dark:bg-transparent px-4 py-12 sm:grid sm:grid-cols-[200px_1fr] md:grid-cols-[240px_1fr] sm:gap-12 sm:px-8 border-b border-gray-100 dark:border-white/5 last:border-0"
    >
      <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
        <div className="flex flex-col gap-y-4 sticky top-8">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-tight break-words">
              {component.name || "Unnamed Component"}
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ring-1 ring-inset uppercase tracking-wider ${
                component.is_custom
                  ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-amber-500/20"
                  : "bg-brand-500/10 text-brand-500 ring-brand-500/20"
              }`}>
                {component.is_custom ? "Custom Component" : "Standard Component"}
              </span>
              {component.is_custom && packageType ? (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ring-1 ring-inset uppercase tracking-wider bg-gray-500/10 text-gray-600 dark:text-gray-300 ring-gray-500/20">
                  {packageType}
                </span>
              ) : null}
            </div>
          </div>

          {component.is_custom ? (
            <div className="space-y-3">
              {verifiedAt ? (
                <MetaField label="Verified">
                  {verifiedAt}
                  {source ? ` via ${source}` : null}
                </MetaField>
              ) : null}
              {component.package_digest ? (
                <MetaField label="Package Digest">
                  <span className="font-mono text-[10px] text-gray-400 opacity-70 bg-gray-50 dark:bg-white/5 p-2 rounded-md block">
                    {component.package_digest}
                  </span>
                </MetaField>
              ) : null}
            </div>
          ) : null}
        </div>
      </dt>
      <dd className="mt-8 sm:mt-0 min-w-0 space-y-4">
        <h4 className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-white/5 pb-2">
          Verified Procedures
        </h4>
        {matchedProcedures.length === 0 ? (
          <div className="text-sm text-gray-500 dark:text-gray-400 italic">
            No procedure of this account matches the component.
          </div>
        ) : (
          <div className="grid gap-3">
            {matchedProcedures.map((digest, index) => (
              <ProcedureCard key={`${digest}-${index}`} digest={digest} verified={true} />
            ))}
          </div>
        )}
      </dd>
    </div>
  );
}

function AccountPageCodeTabContent({
  account,
  verification,
  verifiedComponents,
}: {
  account: AccountCodeTabAccount;
  verification: AccountVerification | null;
  verifiedComponents: ReadonlyArray<VerifiedComponent>;
}) {
  const digests = account.code_procedure_roots ?? [];

  // Pre-calculate which digests belong to which component
  const matchedDigests = new Set<string>();
  const componentMatches = verifiedComponents.map((component) => {
    const componentDigestSet = new Set(component.procedure_digests ?? []);
    const matched = digests.filter((root) => {
      if (componentDigestSet.has(root)) {
        matchedDigests.add(root);
        return true;
      }
      return false;
    });

    return { component, matchedProcedures: matched };
  });

  const unmatchedProcedures = digests.filter((root) => !matchedDigests.has(root));

  return (
    <div className="divide-y divide-gray-100 dark:divide-white/5 bg-white dark:bg-transparent rounded-2xl overflow-hidden shadow-sm ring-1 ring-black/5 dark:ring-white/5">
      {digests.length > 0 ? (
        <VerificationSummary accountId={account.account_id} verification={verification} />
      ) : null}

      {/* Known components (standard + verified custom) */}
      {componentMatches.map((item, idx) => (
        <VerifiedComponentSection
          key={item.component.id || idx}
          component={item.component}
          matchedProcedures={item.matchedProcedures}
        />
      ))}

      {/* Procedure digests not explained by any known component */}
      {(unmatchedProcedures.length > 0 || verifiedComponents.length === 0) && (
        <div
          data-testid="unverified-procedures"
          className="bg-gray-50/30 dark:bg-black/10 px-4 py-12 sm:grid sm:grid-cols-[200px_1fr] md:grid-cols-[240px_1fr] sm:gap-12 sm:px-8 border-t border-gray-100 dark:border-white/5 last:border-0"
        >
          <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
            <div className="flex flex-col gap-y-2">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
                {verifiedComponents.length > 0 ? "Unverified Procedure Digests" : "Procedure Digests"}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Cryptographic roots of the procedures in this account&apos;s code that do not
                belong to a known component. Verifying the component&apos;s source code covers
                them.
              </p>
            </div>
          </dt>
          <dd className="mt-8 sm:mt-0 min-w-0">
            {unmatchedProcedures.length === 0 ? (
              <div className="p-8 rounded-2xl border border-dashed border-gray-200 dark:border-white/10 text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                  No procedure digests available.
                </p>
              </div>
            ) : (
              <div className="grid gap-3">
                {unmatchedProcedures.map((digest, index) => (
                  <ProcedureCard key={`${digest}-${index}`} digest={digest} verified={false} />
                ))}
              </div>
            )}
          </dd>
        </div>
      )}
    </div>
  );
}

function AccountPageCodeTabLoading() {
  return (
    <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-transparent shadow-sm ring-1 ring-black/5 dark:ring-white/5 p-6 sm:p-8 space-y-4 animate-pulse">
      <div className="h-6 w-40 rounded bg-gray-200 dark:bg-white/10" />
      <div className="h-4 w-64 rounded bg-gray-100 dark:bg-white/5" />
      <div className="h-64 rounded-xl bg-gray-100 dark:bg-white/5" />
    </div>
  );
}

function AccountPageCodeTabError({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-red-200 dark:border-red-500/20 bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-200 px-4 py-3 shadow-sm">
      {message}
    </div>
  );
}

export function AccountPageCodeTab({ accountBech }: { accountBech: string }) {
  const baseQuery = useRelayQuery<AccountPageCodeTabBaseQuery>(
    AccountPageCodeTabBaseQueryGRAPHQL,
    {
      input: {
        account_identifier: accountBech,
      },
    },
    {
      retain: true,
    }
  );

  const verifiedComponentsQuery = useRelayQuery<AccountPageCodeTabVerifiedComponentsQuery>(
    AccountPageCodeTabVerifiedComponentsQueryGRAPHQL,
    {
      input: {
        account_identifier: accountBech,
      },
    },
    {
      retain: true,
    }
  );

  if (baseQuery.error) {
    return <AccountPageCodeTabError message="Failed to load account code." />;
  }

  if (baseQuery.loading || !baseQuery.data?.account) {
    return <AccountPageCodeTabLoading />;
  }

  if (verifiedComponentsQuery.loading && !verifiedComponentsQuery.data?.account) {
    return <AccountPageCodeTabLoading />;
  }

  const verifiedComponents = verifiedComponentsQuery.data?.account?.verified_components ?? [];
  const verification = verifiedComponentsQuery.data?.account?.verification ?? null;

  return (
    <div className="space-y-4">
      {verifiedComponentsQuery.error && (
        <AccountPageCodeTabError message="Failed to load verification details. Showing the procedure digests of this account only." />
      )}
      <AccountPageCodeTabContent
        account={baseQuery.data.account}
        verification={verification}
        verifiedComponents={verifiedComponents}
      />
    </div>
  );
}
