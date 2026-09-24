import React from "react";

export function AddressSkeletonLong({
  className,
  address,
}: {
  className?: string;
  address?: string;
}) {
  return (
    <td
      className={`whitespace-nowrap px-2 py-2 text-sm text-gray-500 ${className}`}
    >
      <div className="bg-gray-100 text-gray-100 dark:bg-gray-700 dark:text-gray-700 w-fit">
        {address ??
          "0x47aed4a6b25b3fedeaa4a3c223e5b1ae91d7da1de9cb1b845f7de32a2e347b60"}
      </div>
    </td>
  );
}
