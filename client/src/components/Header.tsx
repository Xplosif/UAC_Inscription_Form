import { Bell, Search, UserCircle } from "lucide-react";

export function Header({ title }: { title: string }) {
  return (
    <header className="h-16 border-b border-border bg-white/50 backdrop-blur-sm px-8 flex items-center justify-between sticky top-0 z-20">
      <h2 className="text-xl font-display font-semibold text-foreground">{title}</h2>
      
      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input 
            placeholder="Rechercher..." 
            className="pl-9 pr-4 py-2 bg-secondary/50 rounded-full text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
          />
        </div>
        
        <button className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-secondary/50 transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-border/50">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-foreground">Admin</p>
            <p className="text-xs text-muted-foreground">Secrétariat Académique</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <UserCircle className="w-6 h-6" />
          </div>
        </div>
      </div>
    </header>
  );
}
