import Link from "next/link";

export default function NotFound() {
  return (
    <main className="m-auto space-y-4 p-8 text-center text-white">
      <h1 className="text-2xl font-semibold">Página no encontrada</h1>
      <Link href="/" className="underline underline-offset-4">
        Volver al calendario
      </Link>
    </main>
  );
}
