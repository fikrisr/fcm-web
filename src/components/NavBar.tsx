"use client";

import Link from "next/link";

export default function Navbar() {
  const navItems = [
    {
      name: "FCM",
      link: "/fcm",
    },
  ];

  return (
    <nav className="bg-blue-600 text-white py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center px-6">
        <h1 className="text-2xl font-bold">My Website</h1>
        <ul className="flex space-x-6">
          {navItems.map((item, index) => (
            <li key={index}>
              <Link href={item.link} className="hover:underline">
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
