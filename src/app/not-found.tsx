import Link from "next/link";

export default function NotFound() {
  return (
    <section className="blueprint grid min-h-[80vh] place-items-center bg-paper px-6 pt-24 text-center">
      <div>
        <p className="text-[80px] font-medium leading-none text-brand">404</p>
        <h1 className="mt-4 text-[28px]">This beam isn&apos;t on the drawing</h1>
        <p className="mt-3">The page you were looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-navy">Back to home</Link>
          <Link href="/contact/" className="btn btn-line">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
