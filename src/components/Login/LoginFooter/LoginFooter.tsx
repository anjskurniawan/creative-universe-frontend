"use client";

import InformationDialog from "./InformationDialog";
import { information } from "./information.data";

export default function LoginFooter() {
  return (
    <footer className="w-full shrink-0 px-4 pt-2 pb-[max(12px,env(safe-area-inset-bottom))]">
      <div className="flex flex-wrap justify-center gap-x-2 gap-y-0">
        {information.map(item => <InformationDialog key={item.title} {...item} />)}
      </div>
    </footer>
  );
}
