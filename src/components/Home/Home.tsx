import Navbar from "@/components/Navbar";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import Greeting from "./Greeting";
import AppShowcase from "./AppShowcase/AppShowcase";
import AttentionPanel from "./AttentionPanel";
import CreaAI from "./CreaAI";
import { greetingData } from "./home.data";

export default function Home() {
  return (
    <div
      className={`flex min-h-dvh flex-1 flex-col lg:h-dvh lg:overflow-hidden ${style({ backgroundColor: "base" })}`}
    >
      <Navbar />
      <main className="flex w-full flex-1 flex-col px-4 lg:min-h-0 py-8 md:px-6 lg:py-10 xl:px-8">
        <div className="grid flex-1 grid-cols-4 lg:min-h-0 gap-4 md:grid-cols-8 lg:grid-cols-12 lg:gap-6">
          <div className="col-span-4 flex min-w-0 flex-col gap-8 lg:overflow-y-auto md:col-span-8 lg:col-span-4">
            <Greeting {...greetingData} />
            <AttentionPanel />
            <CreaAI />
          </div>
          <div
            className="hidden min-w-0 lg:col-span-8 lg:-my-10 lg:-mr-6 lg:flex lg:items-center xl:-mr-8"
          >
            <AppShowcase />
          </div>
        </div>
      </main>
    </div>
  );
}
