import { DailyTip } from "./daily-tip";
import { Routines } from "./routines";
import Logo from "../logo";

export function DashboardView() {
  return (
    <div className="p-4 md:p-6 space-y-6 bg-background">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Hello,</h1>
          <p className="text-3xl font-headline text-primary">Sincere Seeker</p>
        </div>
        <Logo />
      </header>
      <DailyTip />
      <div>
        <h2 className="text-2xl font-headline text-primary mb-4">My Routines</h2>
        <Routines />
      </div>
    </div>
  );
}
