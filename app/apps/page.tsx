import { apps } from "@/lib/site";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { ArrowRight } from "@/components/icons";
import { CpuScheduler } from "@/components/apps/cpu-scheduler";
import { JsonFormatter } from "@/components/apps/json-formatter";
import { TimestampConverter } from "@/components/apps/timestamp-converter";

export default function AppsPage() {
  return (
    <div className="container py-8">
      <PageHeader
        title="Apps"
        subtitle="Try a browser tool or explore my other apps on GitHub."
      />

      <section aria-labelledby="tools-title" className="mb-10">
        <h2 id="tools-title" className="mb-4 text-xl font-semibold">Browser tools</h2>
        <div className="grid gap-4">
          <CpuScheduler />
          <div className="grid gap-4 md:grid-cols-2">
            <JsonFormatter />
            <TimestampConverter />
          </div>
        </div>
      </section>

      <h2 className="mb-4 text-xl font-semibold">More apps</h2>
      <div className="grid gap-4">
        {apps.map((app, i) => (
          <Reveal key={app.name} delay={i * 80}>
            <div className="flex items-center justify-between gap-4 rounded-lg border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ring hover:shadow-lg">
              <div>
                <h3 className="text-lg font-semibold tracking-tight">
                  {app.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {app.description}
                </p>
              </div>
              {app.link ? (
                <a
                  href={app.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-all duration-200 hover:bg-primary/90 active:scale-95"
                >
                  Open
                  <ArrowRight className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
