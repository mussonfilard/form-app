import { Building2 } from "lucide-react";

export function Header() {
  return (
    <header className="w-full bg-secondary py-6 px-4 shadow-lg">
      <div className="container mx-auto flex flex-col items-center gap-2">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary rounded-lg">
            <Building2 className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-secondary-foreground tracking-tight">
            PT FILARD MUSSON SYSTEM
          </h1>
        </div>
        <p className="text-secondary-foreground/80 text-sm md:text-base">
          Bergabung Bersama Tim Kami
        </p>
      </div>
    </header>
  );
}
