import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("praktikum_session");

  if (!sessionCookie) redirect("/login");

  const user = JSON.parse(sessionCookie.value);

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full mb-2">
          HALAMAN TERPROTEKSI
        </span>
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Profil Pengguna</h1>

        <div className="bg-slate-50 rounded-lg p-5 border border-slate-200 space-y-2 text-sm text-slate-700">
          <p><strong>Nama Lengkap:</strong> {user.name}</p>
          <p><strong>NIM:</strong> {user.nim || "-"}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Hak Akses:</strong> {user.role}</p>
        </div>

        <Link href="/dashboard" className="inline-block mt-6 text-blue-600 font-semibold hover:underline">
          &larr; Kembali ke Dashboard
        </Link>
      </div>
    </main>
  );
}
