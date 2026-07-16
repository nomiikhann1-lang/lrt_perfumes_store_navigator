import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import { Shell } from "@/components/Shell";
import { getCountries, getStoresByCountry } from "@/lib/store-data";
import { Search, MapPin, ChevronRight, Store as StoreIcon } from "lucide-react";

export const Route = createFileRoute("/country/$code")({
  head: ({ params }) => ({
    meta: [
      { name: "description", content: `Find LRT Perfumes boutiques in ${params.code.toUpperCase()}.` },
    ],
  }),
  component: CountryPage,
});

function CountryPage() {
  const { code } = Route.useParams();
  const [q, setQ] = useState("");
  const countries = useQuery({ queryKey: ["countries"], queryFn: getCountries });
  const stores = useQuery({
    queryKey: ["stores", code],
    queryFn: () => getStoresByCountry(code),
  });

  const country = countries.data?.find((c) => c.code === code);
  const filtered = useMemo(
    () =>
      (stores.data || []).filter(
        (s) =>
          s.name.toLowerCase().includes(q.toLowerCase()) ||
          s.city.toLowerCase().includes(q.toLowerCase()),
      ),
    [stores.data, q],
  );

  return (
    <Shell back="/" title={country?.name}>
      <section className="mb-6 animate-fade-in">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-muted text-2xl">
            {country?.flag}
          </div>
          <div>
            <h1 className="font-display text-2xl font-semibold">{country?.name}</h1>
            <p className="text-xs text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "store" : "stores"} available
            </p>
          </div>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search stores or cities..."
            className="w-full rounded-2xl border border-border bg-card py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-gold"
          />
        </div>
      </section>

      <section className="space-y-3">
        {filtered.map((s, i) => (
          <Link
            key={s.id}
            to="/store/$id"
            params={{ id: s.id }}
            className="group block overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:border-gold hover:shadow-gold animate-fade-in"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            {s.image ? (
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={s.image}
                  alt={s.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="font-display text-xl font-semibold drop-shadow">{s.name}</div>
                  <div className="mt-0.5 flex items-center gap-1 text-xs opacity-90">
                    <MapPin className="h-3 w-3" /> {s.city}
                  </div>
                </div>
                <div className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-black/40 backdrop-blur-sm transition-all group-hover:bg-gold">
                  <ChevronRight className="h-4 w-4 text-white" />
                </div>
              </div>
            ) : (
              <div className="flex items-stretch gap-4 p-4">
                <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-dark text-gold">
                  <StoreIcon className="h-8 w-8" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-center">
                  <div className="font-display text-lg font-semibold">{s.name}</div>
                  <div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" /> {s.city}
                  </div>
                </div>
                <ChevronRight className="m-auto h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-gold" />
              </div>
            )}
            {s.description && (
              <p className="line-clamp-2 px-5 py-4 text-sm text-muted-foreground">
                {s.description}
              </p>
            )}
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            No stores found
          </div>
        )}
      </section>
    </Shell>
  );
}
