import { Layout } from "@/components/Layout";
import { NotificationsPage } from "@/components/Notifications";

export default function Page() {
  return (
    <Layout variant="header-only">
      <NotificationsPage />
    </Layout>
  );
}
