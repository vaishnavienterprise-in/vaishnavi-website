"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

const ALLOWED_EMAILS = [
  "vaishnavienterprise.print@gmail.com",
  "binoy1201@gmail.com",
];

export default function AuthGate({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const allowed =
    !!user?.email &&
    user.emailVerified &&
    ALLOWED_EMAILS.includes(user.email.toLowerCase());

  async function handleLogin() {
    setError("");
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch {
      setError("Sign-in did not work. Please try again.");
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </main>
    );
  }

  if (!allowed) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-sm w-full text-center space-y-4">
          <h1 className="text-2xl font-bold">Vaishnavi Enterprise</h1>
          <p>Private area. Please sign in with an approved Google account.</p>
          {user && (
            <p className="text-sm text-red-600">
              {user.email} is not allowed here.
            </p>
          )}
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            onClick={handleLogin}
            className="bg-green-700 text-white px-6 py-3 rounded font-semibold w-full"
          >
            Sign in with Google
          </button>
          {user && (
            <button
              onClick={() => signOut(auth)}
              className="underline text-sm"
            >
              Sign out
            </button>
          )}
        </div>
      </main>
    );
  }

  return (
    <>
      {children}
      <button
        onClick={() => signOut(auth)}
        className="fixed bottom-4 right-4 bg-black text-white text-sm px-4 py-2 rounded"
      >
        Sign out
      </button>
    </>
  );
}
