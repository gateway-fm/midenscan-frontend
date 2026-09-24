import React from "react";
import { Twitter, GitHub } from "components/modules/Icons";
import { SocialCard } from "./SocialCard";

export function SocialCards() {
  return (
    <div className="flex gap-x-2 items-end">
      <SocialCard
        href="https://x.com/0xMiden"
        icon={<Twitter className="h-5 w-5 fill-sky-400" />}
      />
      <SocialCard
        href="https://github.com/0xMiden"
        icon={<GitHub className="h-5 w-5 fill-gray-400" />}
      />
    </div>
  );
}

export function SocialCardsVertical() {
  return (
    <div className="flex flex-col gap-3 items-end">
      <SocialCard
        href="https://x.com/0xMiden"
        icon={<Twitter className="h-5 w-5 fill-sky-400" />}
      />
      <SocialCard
        href="https://github.com/0xMiden"
        icon={<GitHub className="h-5 w-5 fill-gray-400" />}
      />
    </div>
  );
}
