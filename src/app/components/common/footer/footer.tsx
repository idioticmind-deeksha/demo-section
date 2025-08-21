"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  DiscordIcon,
  FacebookIcon,
  TelegramIcon,
  TikTokIcon,
  TwitterIcon,
  YoutubeIcon,
} from "../../../assests/icons/svgIcons";
import Logo from "../../../../../public/images/logo.png";
import "./footer.scss";

export const Footer: React.FC = () => {
  const socialLinks = [
    { name: "twitter", icon: <TwitterIcon />, url: "#" },
    { name: "facebook", icon: <FacebookIcon />, url: "#" },
    { name: "youtube", icon: <YoutubeIcon />, url: "#" },
    { name: "telegram", icon: <TelegramIcon />, url: "#" },
    { name: "tiktok", icon: <TikTokIcon />, url: "#" },
    { name: "discord", icon: <DiscordIcon />, url: "#" },
  ];

  const quickLinks = ["Home", "Features", "About Us", "Plans & Pricing"];
  const supportLinks = [
    "Blog",
    "Contact Us",
    "Online Chat",
    "Whatsapp",
    "Telegram",
    "Help Center",
  ];
  const resourcesLinks = [
    "Help Center",
    "How it works",
    "Business",
    "Page",
    "Enterprise",
  ];
  const companyLinks = ["About Us", "Contact Us", "Career Tips", "Career"];

  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          {/* Left column */}
          <div className="col-12 col-lg-5">
            <div className="logo-col">
              <Image src={Logo} alt="Logo" width={60} height={66} />
              <p>
                Lorem ipsum is simply dummy text of the printing and typesetting
                industry. Lorem ipsum has been the industry's standard dummy
                text ever since the
              </p>
              <div className="social-icons">
                {socialLinks.map((item, index) => (
                  <Link key={index} href={item.url}>
                    {item.icon}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="col-12 col-lg-7">
            <div className="footer_list">
              <div className="footer_list_item">
                <h5>Quick Links</h5>
                <ul>
                  {quickLinks.map((link, index) => (
                    <li key={index}>
                      <Link href="#">{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer_list_item">
                <h5>Support</h5>
                <ul>
                  {supportLinks.map((link, index) => (
                    <li key={index}>
                      <Link href="#">{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer_list_item">
                <h5>Resources</h5>
                <ul>
                  {resourcesLinks.map((link, index) => (
                    <li key={index}>
                      <Link href="#">{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer_list_item">
                <h5>Company</h5>
                <ul>
                  {companyLinks.map((link, index) => (
                    <li key={index}>
                      <Link href="#">{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="row">
            <div className="col-12 col-md-8 footer-bottom-links">
              {[
                "Terms of Service",
                "Privacy Policy",
                "Legal Notice",
                "Cookie Setting",
              ].map((link, index) => (
                <Link key={index} href="#">
                  {link}
                </Link>
              ))}
            </div>
            <div className="col-12 col-md-4 footer-copyright">
              <p>© {new Date().getFullYear()}, MULK Token</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

