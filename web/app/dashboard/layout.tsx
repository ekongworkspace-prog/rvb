
import DashboardAuthGate from "@/components/dashboard/DashboardAuthGate";
import { Suspense } from "react";
import type { ReactNode } from "react";

const DashboardLayout = ({
  children,
}: {
  children: ReactNode;
}) => {
  return (
    <div className="bg-slate-950 flex items-center justify-center">
      <div className="sm:w-272.5 w-full">
        <Suspense
          fallback={
            <div className="flex items-center justify-center h-screen">
              <div className="w-10 h-10 rounded-full border-4 border-t-emerald-500 border-gray-200 animate-spin" />
            </div>
          }
        >
          <DashboardAuthGate>
            {children}
          </DashboardAuthGate>
        </Suspense>
      </div>
    </div>
  );
};

export default DashboardLayout;
