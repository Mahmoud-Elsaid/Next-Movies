"use client";


import React, { useEffect } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {

    const path = usePathname();
    const { data: session } = useSession();
    const router = useRouter();



    const links = [
        { path: "/", link: "Home" },
        { path: "/movie", link: "movies" },
        { path: "/tv", link: "tv" },
        { path: "/actors", link: "actors" },
        { path: "/comments", link: "comments" },
    ];

    return (
        <nav className="navbar navbar-expand-lg bg-dark">
        <div className="container-fluid">

            <a className="navbar-brand text-white mx-5" href="#">Movies</a>

            <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 mx-5">

                {links.map((l) => (
                <li className="nav-item" key={l.path}>
                    <Link
                    href={l.path}
                    className={
                        path === l.path
                        ? "nav-link text-danger mx-3"
                        : "nav-link text-white mx-3"
                    }
                    >
                    {l.link}
                    </Link>
                </li>
                ))}

                <div className="d-flex gap-2 align-items-center">
                {session ? (
                <>
                    <span className="text-warning fw-semibold mx-5">
                        hello{session.user.name}
                    </span>
                    <button
                    onClick={() => signOut()}
                    className="btn btn-outline-danger btn-sm px-3"
                    style={{ borderRadius: "20px" }}
                    >
                    Logout
                    </button>
                </>
                ) : (
                <>
                    <button
                    onClick={() => router.push("/login")}
                    className="btn btn-outline-danger btn-sm px-3"
                    style={{ borderRadius: "20px" }}
                    >
                    Login
                    </button>
                    <button
                    onClick={() => router.push("/login")}
                    className="btn btn-danger btn-sm px-3 text-dark fw-bold"
                    style={{ borderRadius: "20px" }}
                    >
                    Signup
                    </button>
                </>
                )}
            </div>
            </ul>
            </div>
        </div>
        </nav>
    );
}
