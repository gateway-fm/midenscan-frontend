import { isString } from "lodash";

const HEX_REGEX = /0[xX][0-9a-fA-F]+$/;
export function isHexString(value: unknown): boolean {
  if (typeof value !== "string") {
    return false;
  }
  return HEX_REGEX.test(value);
}

// ──────────────────────────────────────────────────────────────────────────
// Rough-and-ready Bech32 detection.
// - Accepts only lowercase [0-9a-z] (Bech32 charset)
// - Must contain a single-char HRP followed by a '1'
// - Needs at least the 6-char checksum after the HRP + data
// - Rejects purely numeric strings (e.g. block heights)
// This is *heuristic*—good enough for UI display, not validation.
const BECH32_BODY = /^[0-9a-z]+$/;
function isBech32Like(value: string): boolean {
  if (!BECH32_BODY.test(value)) return false; // illegal char → no
  if (/^[0-9]+$/.test(value)) return false; // all digits → no

  const sep = value.lastIndexOf("1"); // Bech32 separator
  if (sep < 1 || sep + 7 > value.length) return false; // need HRP + 6-byte checksum
  return true;
}

export function unixTimestampSecondsToHumanDisplayTime(
  unixTimestampSeconds: number
) {
  return unixTimestampSecondsToDate(unixTimestampSeconds).toLocaleString(
    undefined,
    {
      dateStyle: "long",
      timeStyle: "long",
    }
  );
}

export function unixTimestampSecondsToDate(unixTimestampSeconds: number) {
  return new Date(unixTimestampSeconds * 1000);
}

export function getBigIntOrNull(value: any): Nullable<bigint> {
  try {
    return BigInt(value);
  } catch (err) {
    return null;
  }
}

export function getStringOrNull(value: any): Nullable<string> {
  if (!isString(value)) {
    return null;
  }

  return value as string;
}

export function getHexStringOrNull(value: unknown): Nullable<string> {
  if (!isString(value)) {
    return null;
  }

  if (!isHexString(value)) {
    return null;
  }

  return value as string;
}

export function truncateSmart(value: string) {
  if (isHexString(value)) {
    return truncateHexString(value);
  }

  if (isBech32Like(value)) {
    return truncateByMiddle(value, 6, 6);
  }

  return truncateValue(value);
}

export function normalizeAccountIdentifier(accountIdentifier: string): string {
  let normalized = accountIdentifier.trim().toLowerCase();
  normalized = normalized.replace(/^0x/i, "");

  const separatorIdx = normalized.indexOf("_");
  if (separatorIdx >= 0) {
    normalized = normalized.slice(0, separatorIdx);
  }

  return normalized;
}

// Truncates an hex string to the format 0x0000…0000
// https://github.com/gpxl-dev/truncate-eth-address/blob/main/src/index.ts
const TRUNCATE_HEX_STR_REGEX =
  /^(0x[a-zA-Z0-9]{4})[a-zA-Z0-9]+([a-zA-Z0-9]{4})$/;
export function truncateHexString(hexString: string) {
  if (isHexString(hexString)) {
    const match = hexString?.match(TRUNCATE_HEX_STR_REGEX);
    if (match) {
      return `${match[1]}…${match[2]}`;
    }
  }

  return hexString;
}

export function truncateByMiddle(
  value: string,
  head_length: number,
  tail_length: number
) {
  if (head_length + tail_length >= value.length) {
    return value;
  }
  return value.slice(0, head_length) + "…" + value.slice(-tail_length);
}

export function truncateValue(value: string, length = 11) {
  if (value.length <= length) {
    return value;
  }
  return value.substring(0, length) + "…";
}

export function timeDifferenceFromTimestamp(
  unixTimestampSeconds: number,
  current?: number | Date
) {
  const currentDate =
    typeof current === "number" ? new Date(current) : current;

  return timeDifference({
    previous: new Date(unixTimestampSeconds * 1000),
    current: currentDate,
  });
}

// Copied & modified from https://stackoverflow.com/questions/6108819/javascript-timestamp-to-relative-time
// also used in aspect-frontend
const msPerMinute = 60 * 1000;
const msPerHour = msPerMinute * 60;
const msPerDay = msPerHour * 24;
const msPerMonth = msPerDay * 30;
const msPerYear = msPerDay * 365;
function timeDifference({
  current = new Date(),
  previous,
}: {
  current?: Date;
  previous: Date;
}) {
  var elapsed = current.getTime() - previous.getTime();
  return displayTime(elapsed);
}

export function displayTime(valueInMilliSeconds: number) {
  const { value, unit } = getTimeMeta(valueInMilliSeconds);
  return value + unit;
}

function getTimeMeta(valueInMilliSeconds: number) {
  if (valueInMilliSeconds < msPerMinute) {
    return {
      value: Math.round(valueInMilliSeconds / 1000),
      unit: "s",
    };
  } else if (valueInMilliSeconds < msPerHour) {
    return {
      value: Math.round(valueInMilliSeconds / msPerMinute),
      unit: "min",
    };
  } else if (valueInMilliSeconds < msPerDay) {
    return {
      value: Math.round(valueInMilliSeconds / msPerHour),
      unit: "h",
    };
  } else if (valueInMilliSeconds < msPerMonth) {
    return {
      value: Math.round(valueInMilliSeconds / msPerDay),
      unit: "d",
    };
  } else if (valueInMilliSeconds < msPerYear) {
    return {
      value: Math.round(valueInMilliSeconds / msPerMonth),
      unit: "mo",
    };
  } else {
    return {
      value: Math.round(valueInMilliSeconds / msPerYear),
      unit: "y",
    };
  }
}

export function toNumberWithCommas(value: string): string {
  // Split the input into the whole and decimal parts
  const [whole, decimal] = value.split(".");

  // Insert commas into the whole number part
  const wholeWithCommas = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  // Combine the whole and decimal parts
  return decimal ? `${wholeWithCommas}.${decimal}` : wholeWithCommas;
}

function getFiniteNumberOrNull(value: unknown): number | null {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }

  if (typeof value === "bigint") {
    return Number(value);
  }

  if (typeof value === "string") {
    const trimmedValue = value.trim();
    if (trimmedValue.length === 0) {
      return null;
    }

    const parsedValue = Number(trimmedValue);
    return Number.isFinite(parsedValue) ? parsedValue : null;
  }

  return null;
}

export function formatByteSize(value: unknown): string {
  const sizeInBytes = getFiniteNumberOrNull(value);

  if (sizeInBytes == null || sizeInBytes < 0) {
    return "0 B";
  }

  if (sizeInBytes < 1024) {
    return `${sizeInBytes} B`;
  }

  const units = ["KB", "MB", "GB", "TB"];
  let size = sizeInBytes / 1024;
  let unitIndex = 0;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex += 1;
  }

  const displayValue = size >= 10 ? size.toFixed(0) : size.toFixed(1);
  return `${displayValue.replace(/\.0$/, "")} ${units[unitIndex]}`;
}
