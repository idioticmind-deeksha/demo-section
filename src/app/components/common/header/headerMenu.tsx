"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

interface HeaderMenuProps {
  className?: string;
  onClick?: () => void;
}

const sectionIds = [
  "hero",
  "about",
  "solution",
  "ecosystem",
  "currencies",
  "tokenomics",
  "exchange",
  "roadmap",
  "companies",
  "team",
  "faq",
];
const sectionIdSet = new Set(sectionIds);

const HeaderMenu = ({ className = "", onClick }: HeaderMenuProps) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [activeSection, setActiveSection] = useState("");

  const isRootPage = pathname === "/";

  useEffect(() => {
    if (!isRootPage) {
      setActiveSection("");
      return;
    }

    const hash = window.location.hash.replace("#", "");

    if (hash && sectionIdSet.has(hash)) {
      setActiveSection(hash);
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    }

    const observers = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.5 }
      );

      observer.observe(el);
      return observer;
    });

    return () => {
      observers.forEach((obs) => obs?.disconnect());
    };
  }, [pathname, searchParams]);

  const renderNavHashLink = (id: string, label: string) => (
    <li key={id}>
      <Link
        href={`/#${id}`}
        onClick={onClick}
        className={isRootPage && activeSection === id ? "active" : ""}
      >
        {label}
      </Link>
    </li>
  );

  return (
    <ul className={`header_menu ${className}`}>
      {renderNavHashLink("about", "About")}
      {renderNavHashLink("tokenomics", "Tokenomics")}
      {renderNavHashLink("roadmap", "Roadmap")}
      {renderNavHashLink("team", "Team")}
      {renderNavHashLink("faq", "FAQ's")}
      <li>
        <Link
          href="/staking"
          onClick={onClick}
          className={pathname === "/staking" ? "active" : ""}
        >
          Staking
        </Link>
      </li>
    </ul>
  );
};

export default HeaderMenu;
