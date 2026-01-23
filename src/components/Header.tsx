import { Building2 } from "lucide-react";

export function Header() {
  return (
    <header className="w-full bg-secondary py-4 px-4 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-center gap-3">
        <div className="p-2 bg-primary rounded-lg">
          <Building2 className="h-6 w-6 text-primary-foreground" />
        </div>
        <h1 className="text-xl md:text-2xl font-bold text-secondary-foreground tracking-tight">
          FILARD MUSSON SYSTEM
        </h1>
      </div>
    </header>
  );
}
