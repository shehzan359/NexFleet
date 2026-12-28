
import { Suspense } from "react";
import EmployeeDetailsContent from "./EmployeeDetailsContent";

export default function EmployeeDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-100 p-8">
          Loading employee profile...
        </div>
      }
    >
      <EmployeeDetailsContent />
    </Suspense>
  );
}
