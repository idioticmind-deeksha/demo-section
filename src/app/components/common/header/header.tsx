"use client";

import { useEffect, useState } from "react";
import { Col, Container, Offcanvas, Row } from "react-bootstrap";
import Logo from '../../../../../public/images/logo.png';
import './header.scss';
import Link from "next/link";
import Image from "next/image";
import HeaderMenu from "./headerMenu";
import CommonButton from "../../ui/commonButton/CommonButton";
export const Header = ({ logoClick }: { logoClick?: () => void }) => {
  const [show, setShow] = useState(false);
  const [menu, setMenu] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const handleResize = () => {
    if (window.innerWidth < 1280) {
      setMenu(false);
    } else {
      setMenu(true);
    }
  };
  useEffect(() => {
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 1) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <header className={isScrolled ? "header tinny" : "header"}>
      <Container>
        <Row className="header_row">
          <Col xs={3} lg={1}>
            <div data-animate className="header_left">
              <Link href="/" onClick={logoClick}>
                <Image src={Logo} width={60} height={66.4} quality={100} alt="Logo" />
              </Link>
            </div>
          </Col>
          <Col xs={9} lg className="header_mid_outer">
            <div className="header_mid">
              {menu ? (
                <HeaderMenu
                  onClick={() => {
                    setShow(!show);
                  }}
                />
              ) : (
                <Offcanvas
                  show={show}
                  onHide={() => {
                    setShow(false);
                  }}
                  placement="end"
                  className="header_canvas"
                >
                  <Offcanvas.Header closeButton>
                    <Offcanvas.Title>
                      <Image src={Logo} width={50} height={53} quality={100} alt="Logo" />
                    </Offcanvas.Title>
                  </Offcanvas.Header>
                  <Offcanvas.Body>
                    <HeaderMenu
                      className="header_menu_canvas"
                      onClick={() => {
                        setShow(!show);
                      }}
                    />
                  </Offcanvas.Body>
                </Offcanvas>
              )}
            </div>
          </Col>
          <Col xs={9} lg>
            <div className="header_right">
              <CommonButton className="border-btn-dark" title="Connect Wallet" />
              {menu ? (
                ""
              ) : (
                <div
                  className="header_right_toggler"
                  onClick={() => {
                    setShow(true);
                  }}
                >
                  <button
                    type="button"
                    className="header_right_toggler_btn"
                  ></button>
                </div>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </header>
  );
};