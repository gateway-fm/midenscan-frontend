import React from "react";
import { graphql } from "react-relay";

import { useRelayQuery } from "libs/hooks";
import { NotePageScriptTabQuery } from "libs/types/__generated__/NotePageScriptTabQuery.graphql";
import { InfoTooltip } from "components/modules/Tooltip";
import * as tooltipMessages from "libs/tooltipMessages";
import {
  VerificationStatusBadge,
  VerifyResourceLink,
} from "components/modules/Verification";
import {
  formatPackageType,
  formatVerificationSource,
  formatVerificationTimestamp,
} from "libs/verification";

const NotePageScriptTabQueryGRAPHQL = graphql`
  query NotePageScriptTabQuery($input: NoteInput!) {
    note(input: $input) {
      note_id
      note_type
      inputs
      verification {
        status
      }
      verified_note {
        name
        type
        script_root
        timestamp
        is_custom
        package_type
        package_digest
        source
      }
    }
  }
`;

const NOTE_TYPE_LABELS: Record<string, string> = {
  standard: "Standard Note",
  note: "Custom Note",
  "note-script": "Custom Note",
};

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

type NoteScriptTabNote = NonNullable<NotePageScriptTabQuery["response"]["note"]>;

function NotePageScriptTabContent({ note }: { note: NoteScriptTabNote }) {
  const verifiedNote = note.verified_note;
  const status = note.verification?.status ?? (verifiedNote ? "VERIFIED" : "UNVERIFIED");
  const typeLabel = verifiedNote
    ? NOTE_TYPE_LABELS[verifiedNote.type] ?? formatPackageType(verifiedNote.type) ?? verifiedNote.type
    : null;
  const verifiedAt = verifiedNote ? formatVerificationTimestamp(verifiedNote.timestamp) : null;
  const source = verifiedNote ? formatVerificationSource(verifiedNote.source) : null;

  return (
    <div className="divide-y divide-gray-100 dark:divide-white/5 bg-white dark:bg-transparent rounded-2xl overflow-hidden shadow-sm ring-1 ring-black/5 dark:ring-white/5">
      {/* Inputs Section */}
      <div className="bg-white dark:bg-transparent px-4 py-12 sm:grid sm:grid-cols-[200px_1fr] md:grid-cols-[240px_1fr] sm:gap-12 sm:px-8 border-b border-gray-100 dark:border-white/5">
        <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-x-1 mb-2">
            <InfoTooltip message={tooltipMessages.NOTE_INPUTS} />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-tight">
              Inputs
            </h3>
          </div>
          <p className="mt-2 text-xs text-gray-400">
            The input parameters passed to this note&apos;s script.
          </p>
        </dt>
        <dd className="mt-8 sm:mt-0 min-w-0">
          <div className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest leading-none mb-2">
            Input Values
          </div>
          <div className="text-sm text-gray-900 dark:text-white font-mono break-all bg-gray-50 dark:bg-black/20 p-4 rounded-xl ring-1 ring-inset ring-black/5 dark:ring-white/5 border border-gray-200 dark:border-white/5">
            {note.inputs || "[]"}
          </div>
        </dd>
      </div>

      {/* Source Verification Section */}
      <div
        data-testid="note-verification"
        className="bg-white dark:bg-transparent px-4 py-12 sm:grid sm:grid-cols-[200px_1fr] md:grid-cols-[240px_1fr] sm:gap-12 sm:px-8 border-b border-gray-100 dark:border-white/5 last:border-0"
      >
        <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
          <div className="flex flex-col gap-y-4 sticky top-8">
            <div>
              <div className="flex items-center gap-x-1 mb-2">
                <InfoTooltip message={tooltipMessages.NOTE_VERIFICATION} />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-tight break-words">
                  {verifiedNote ? verifiedNote.name || "Verified Note Script" : "Source Verification"}
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <VerificationStatusBadge status={status} />
                {typeLabel ? (
                  <span
                    data-testid="note-type-label"
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-500/10 text-brand-500 ring-1 ring-inset ring-brand-500/20 uppercase tracking-wider"
                  >
                    {typeLabel}
                  </span>
                ) : null}
              </div>
            </div>
            {verifiedNote?.script_root ? (
              <MetaField label="Script Root">
                <span className="font-mono text-[10px] text-gray-400 opacity-70 bg-gray-50 dark:bg-white/5 p-2 rounded-md block">
                  {verifiedNote.script_root}
                </span>
              </MetaField>
            ) : null}
            {verifiedNote?.is_custom && verifiedNote.package_digest ? (
              <MetaField label="Package Digest">
                <span className="font-mono text-[10px] text-gray-400 opacity-70 bg-gray-50 dark:bg-white/5 p-2 rounded-md block">
                  {verifiedNote.package_digest}
                </span>
              </MetaField>
            ) : null}
            {verifiedNote?.is_custom && verifiedAt ? (
              <MetaField label="Verified">
                {verifiedAt}
                {source ? ` via ${source}` : null}
              </MetaField>
            ) : null}
          </div>
        </dt>
        <dd className="mt-8 sm:mt-0 min-w-0">
          {verifiedNote ? (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {verifiedNote.is_custom
                ? "The script of this note matches source code verified through the Miden source code verification service."
                : "The script of this note is a standard Miden note recognised by the explorer."}
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                The script of this note is neither a standard note nor verified against its
                source code yet. Verifying it makes every note sharing this script show as
                verified.
              </p>
              {note.note_type === "Public" ? (
                <div>
                  <VerifyResourceLink
                    resourceId={note.note_id}
                    label="Verify this note's source"
                  />
                </div>
              ) : null}
            </div>
          )}
        </dd>
      </div>
    </div>
  );
}

function NotePageScriptTabLoading() {
  return (
    <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-transparent shadow-sm ring-1 ring-black/5 dark:ring-white/5 p-6 sm:p-8 space-y-4 animate-pulse">
      <div className="h-6 w-40 rounded bg-gray-200 dark:bg-white/10" />
      <div className="h-4 w-64 rounded bg-gray-100 dark:bg-white/5" />
      <div className="h-64 rounded-xl bg-gray-100 dark:bg-white/5" />
    </div>
  );
}

function NotePageScriptTabError({ error }: { error: Error }) {
  return (
    <div className="rounded-2xl border border-red-200 dark:border-red-500/20 bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-200 px-4 py-3 shadow-sm">
      Failed to load note script: {error.message}
    </div>
  );
}

export function NotePageScriptTab({ noteId }: { noteId: string }) {
  const { data, loading, error } = useRelayQuery<NotePageScriptTabQuery>(
    NotePageScriptTabQueryGRAPHQL,
    {
      input: {
        note_id: noteId,
      },
    },
    {
      retain: true,
    }
  );

  if (error) {
    return <NotePageScriptTabError error={error} />;
  }

  if (loading || !data?.note) {
    return <NotePageScriptTabLoading />;
  }

  return <NotePageScriptTabContent note={data.note} />;
}
