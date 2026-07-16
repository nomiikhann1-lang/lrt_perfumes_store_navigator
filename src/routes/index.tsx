import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Shell } from "@/components/Shell";
import { getCountries, getStores } from "@/lib/store-data";
import { MapPin, ChevronRight } from "lucide-react";
import logo from "@/assets/logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { name: "description", content: "Find an LRT Perfumes boutique. Select your country to explore stores, contact details, maps, and social channels." },
      { property: "og:title", content: "LRT Perfumes Store Navigator" },
      { property: "og:description", content: "Find an LRT Perfumes boutique near you." },
    ],
  }),
  component: Home,
});

function Home() {
  const countries = useQuery({ queryKey: ["countries"], queryFn: getCountries });
  const stores = useQuery({ queryKey: ["stores"], queryFn: getStores });

  const countByCode = (code: string) =>
    stores.data?.filter((s) => s.country === code).length ?? 0;

  return (
    <Shell>
      <section className="mb-8 text-center animate-fade-in">
        <img
          src={logo}
          alt="LRT Perfumes"
          className="mx-auto mb-4 h-20 w-20 object-contain drop-shadow-[0_4px_20px_rgba(212,175,55,0.35)]"
        />
        
        <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Find Your <span className="text-gold">LRT</span> Store
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Select your country to discover our fragrances
        </p>
        <div className="gold-divider mx-auto mt-6 w-24" />
      </section>

      <section className="space-y-3">
        <h2 className="px-1 text-xs font-medium uppercase tracking-[0.28em] text-muted-foreground">
          Select Your Country
        </h2>
        {countries.data?.map((c, i) => {
          const count = countByCode(c.code);
          return (
            <Link
              key={c.code}
              to="/country/$code"
              params={{ code: c.code }}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-gold"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-muted text-3xl">
                {c.flag}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-display text-xl font-semibold">{c.name}</div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {count} {count === 1 ? "store" : "stores"}
                </div>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-gold" />
            </Link>
          );
        })}
      </section>
    </Shell>
  );
}
