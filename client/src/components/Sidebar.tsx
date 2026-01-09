import { Link, useLocation } from "wouter";
import { GraduationCap, Users, LayoutDashboard, ChevronRight } from "lucide-react";

export function Sidebar() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Tableau de Bord", icon: LayoutDashboard },
    { href: "/inscription", label: "Inscription", icon: GraduationCap },
    { href: "/etudiants", label: "Liste des Étudiants", icon: Users },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-border hidden md:flex flex-col sticky top-0 h-screen">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold leading-none text-primary">UAC / Beni</h1>
            <p className="text-xs text-muted-foreground mt-1">Gestion Académique</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => {
          const isActive = location === link.href;
          return (
            <Link key={link.href} href={link.href} className={`sidebar-link group ${isActive ? "active" : ""}`}>
              <link.icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary"}`} />
              <span className="flex-1">{link.label}</span>
              {isActive && <ChevronRight className="w-4 h-4 text-primary opacity-50" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border/50">
        <div className="bg-primary/5 rounded-xl p-4">
          <p className="text-xs font-semibold text-primary mb-1">Besoin d'aide ?</p>
          <p className="text-xs text-muted-foreground">Contactez le secrétariat général académique.</p>
        </div>
      </div>
    </aside>
  );
}
