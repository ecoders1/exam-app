import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <section className="flex-1 flex items-center justify-center px-4 py-24 bg-gray-50">
        <div className="text-center space-y-6 max-w-md">
          <div className="text-8xl font-extrabold text-brand-primary">404</div>
          <h1 className="text-2xl font-bold text-gray-900">Page Not Found</h1>
          <p className="text-gray-500">
            The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get
            you back on track.
          </p>
          <Link href="/" className="btn-primary inline-flex">
            Go to Homepage
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
