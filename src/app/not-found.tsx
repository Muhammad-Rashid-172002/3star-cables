import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center bg-ink px-5 pt-24 text-center">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-5 text-[2.6rem] sm:text-[4rem]">
          This line is <span className="text-gold">disconnected</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-mute">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/products" variant="outline">Browse Products</ButtonLink>
        </div>
      </div>
    </section>
  );
}
