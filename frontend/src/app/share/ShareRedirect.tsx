
"use client";

import { useRouter } from "next/navigation"; 
import { useEffect } from "react";

export default function ShareRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/");
  }, [router]);
  return <p>Redirecting...</p>;
}