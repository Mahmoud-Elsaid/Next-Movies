"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Login() {
  const { data: session } = useSession();
  const router = useRouter();

    useEffect(() => {
        if (session) router.push("/");
    }, [session, router]);

    return (
        <div className="row d-flex justify-center align-items-center vh-100 "style={{ background: "linear-gradient(to right, #0b0b0b, #1a1a1a)", color: "#fff", }} >
            <div
                className=" col-lg-6 my-5 d-flex flex-column justify-content-center px-5"
                >
                <h1 className="fw-bold mb-3" style={{ color: "#ff2d2d" }}>
                    Step Into the Movie World
                </h1>

                <p className="text-light opacity-75 fs-5" style={{ lineHeight: "1.6" }}>
                    Discover trending films.\n
                    Track your favorite actors.\n
                    Build your own watchlist.\n
                    Chat with the movie community.
                </p>

                <p className="mt-4 text-danger fw-semibold">
                Log in to start your journey →
                </p>
            </div>

            <div
                className=" col-lg-6 my-5  d-flex flex-column justify-content-center px-5 gap-4"
                style={{
                borderLeft: "2px solid rgba(255,0,0,0.2)",
                }}
            >
                <button onClick={() => signIn("github")} className="py-2 fw-semibold bg-secondary" style={{
                    border: "none",
                    color: "#fff",
                    borderRadius: "8px",
                    transition: ".2s",
                }}
                onMouseEnter={(e) =>
                    (e.target.style.background = "rgba(255,255,255,0.18)")
                }
                onMouseLeave={(e) =>
                    (e.target.style.background = "rgba(255,255,255,0.1)")
                }
                >
                    Sign in with GitHub
                </button>

                <button
                onClick={() => signIn("google")}
                className="py-2 fw-semibold"
                style={{
                    border: "none",
                    background: "rgba(13,110,253,0.25)",
                    color: "#fff",
                    borderRadius: "8px",
                }}
                >
                    Sign in with Google
                </button>

                <button
                onClick={() => router.push("/")}
                className="py-2 fw-semibold text-danger"
                style={{
                    background: "transparent",
                    border: "1px solid #ff2d2d",
                    borderRadius: "8px",
                }}
                >
                Continue as Guest
                </button>
            </div>
        </div>
    );
}
