import Navbar from "@/components/Navbar";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import OperationalAttention from "@/components/OperationalAttention";
import Greeting from "./Greeting";
import AppShowcase from "./AppShowcase";
import AttentionPanel from "./AttentionPanel";
import CreaAI from "./CreaAI";
import { getHomeConfig } from "./home.config";
import type { HomeRole } from "./home.types";

export default function Home({ role = "creative" }: { role?: HomeRole } = {}) {
  const config = getHomeConfig(role);
  const equalLayout = config.layout === "6:6";
  return (
    <div className={`flex min-h-dvh flex-1 flex-col lg:h-dvh lg:overflow-hidden ${style({ backgroundColor: "base" })}`}>
      <Navbar />
      <main className="flex w-full flex-1 flex-col px-4 lg:min-h-0 py-8 md:px-6 lg:py-10 xl:px-8">
        <div className="grid flex-1 grid-cols-4 lg:min-h-0 gap-4 md:grid-cols-8 lg:grid-cols-12 lg:gap-6">
          <div className={`col-span-4 flex min-w-0 flex-col gap-8 lg:overflow-y-auto md:col-span-8 ${equalLayout ? "lg:col-span-6" : "lg:col-span-4"}`}>
            <Greeting {...config.greeting} />
            <AttentionPanel items={config.attention} role={role} />
            {config.operationalRole && <OperationalAttention role={config.operationalRole} items={config.operational} />}
            <CreaAI role={role} />
          </div>
          <div className={`hidden min-w-0 lg:-my-10 lg:-mr-6 lg:flex lg:items-center xl:-mr-8 ${equalLayout ? "lg:col-span-6" : "lg:col-span-8"}`}>
            <AppShowcase role={role} defaultCard={config.defaultCard} />
          </div>
        </div>
      </main>
    </div>
  );
}
