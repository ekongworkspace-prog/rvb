
import { getServerSession } from "@/lib/auth-server";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

const DashboardAuthGate = async ({
  children,
}: {
  children: ReactNode;
}) => {
  const session = await getServerSession();

  if (!session) {
    redirect("/authentication/login");
  }

  return <>{children}</>;
};

export default DashboardAuthGate;
