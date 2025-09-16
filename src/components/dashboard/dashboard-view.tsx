import { DailyTip } from "./daily-tip";
import { RoutineForm } from "./routine-form";
import { Routines } from "./routines";
import { Separator } from "../ui/separator";

export function DashboardView() {
  return (
    <div className="p-4 md:p-6 space-y-6 bg-background">
      <DailyTip />
      <Separator />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <h2 className="text-2xl font-headline text-primary mb-4">My Routines</h2>
            <Routines />
        </div>
        <div>
            <h2 className="text-2xl font-headline text-primary mb-4">Create with AI</h2>
            <RoutineForm />
        </div>
      </div>
    </div>
  );
}
