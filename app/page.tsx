import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function BentoGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 md:h-[700px] md:grid-cols-3 md:grid-rows-3">
      <Card className="relative h-full overflow-hidden rounded-xl bg-transparent p-0 sm:col-span-2 md:col-span-2 md:row-span-2">
        <img
          src="/IMG_3303.webp"
          alt="Screenshot 1"
          className="h-full w-full object-cover"
        />
      </Card>
      <Card className="relative h-full overflow-hidden rounded-xl bg-transparent p-0 md:col-span-1 md:row-span-1">
        <img
          src="/IMG_3320.webp"
          alt="Screenshot 2"
          className="h-full w-full object-cover"
        />
      </Card>
      <Card className="relative h-full overflow-hidden rounded-xl bg-transparent p-0 md:col-span-1 md:row-span-1">
        <img
          src="/IMG_3321.webp"
          alt="Screenshot 3"
          className="h-full w-full object-cover"
        />
      </Card>
      <Card className="relative h-full overflow-hidden rounded-xl bg-transparent p-0 sm:col-span-2 md:col-span-3 md:row-span-1">
        <img
          src="/IMG_3322.webp"
          alt="Screenshot 4"
          className="h-full w-full object-cover"
        />
      </Card>
    </div>
  );
}

export default function Page() {
  return (
    <main className="flex min-h-screen items-center bg-background text-foreground">
      <section className="w-full">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-24 px-6 py-16 md:flex-row md:items-center">
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Welcome to Moments
            </h1>
            <p className="max-w-xl text-base text-muted-foreground md:text-lg">
              An app that helps you capture unique moments from your day.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button asChild>
                <Link href="/terms">Terms of Service</Link>
              </Button>
              <a
                href="https://www.termsfeed.com/live/6092e2f2-0ba3-45d5-8cfc-f2e4d087fcc1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary underline-offset-4 hover:underline"
              >
                Privacy Policy
              </a>
            </div>
          </div>
          <div className="flex-1">
            <BentoGrid />
          </div>
        </div>
      </section>
    </main>
  );
}
