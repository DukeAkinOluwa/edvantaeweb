"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import styles from "./site-navigation.module.css";
import type {
  CallToAction,
  NavigationItem,
  NavigationMegaMenu,
  NavigationMenuGroup,
  NavigationMenuLink,
} from "@/types/content";

type ResolvedVisual = Readonly<{
  src: string;
  alt: string;
  width: number;
  height: number;
}>;

export type NavigationMenuLinkView = Omit<
  NavigationMenuLink,
  "visualReference"
> &
  Readonly<{ visual: ResolvedVisual | null }>;

type NavigationMenuGroupView = Omit<NavigationMenuGroup, "links"> &
  Readonly<{ links: NavigationMenuLinkView[] }>;

type NavigationMegaMenuView = Omit<
  NavigationMegaMenu,
  "overview" | "featured" | "groups"
> &
  Readonly<{
    overview: NavigationMenuLinkView | null;
    groups: NavigationMenuGroupView[];
    featured: NavigationMenuLinkView | null;
  }>;

export type NavigationItemView = Omit<NavigationItem, "menu"> &
  Readonly<{ menu: NavigationMegaMenuView | null }>;

type NavigationClientProps = Readonly<{
  companyName: string;
  logoSrc: string;
  items: NavigationItemView[];
  cta: CallToAction & { mobileLabel: string };
}>;

export function NavigationClient({
  companyName,
  logoSrc,
  items,
  cta,
}: NavigationClientProps) {
  const pathname = usePathname();
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMobileMenuId, setActiveMobileMenuId] = useState<string | null>(
    null,
  );
  const [isScrolled, setIsScrolled] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());
  const panelRefs = useRef(new Map<string, HTMLDivElement>());
  const mobileMenuId = useId();
  const shortCompanyName = companyName.split(/\s+/)[0] ?? companyName;

  useEffect(() => {
    const updateScrollState = () => {
      const nextValue = window.scrollY > 12;
      setIsScrolled((currentValue) =>
        currentValue === nextValue ? currentValue : nextValue,
      );
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!activeMenuId && !mobileOpen) return;

    const handlePointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node) || !rootRef.current?.contains(target)) {
        setActiveMenuId(null);
        setMobileOpen(false);
        setActiveMobileMenuId(null);
      }
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;

      event.preventDefault();
      if (activeMenuId) {
        triggerRefs.current.get(activeMenuId)?.focus();
      } else if (mobileOpen) {
        mobileButtonRef.current?.focus();
      }
      setActiveMenuId(null);
      setMobileOpen(false);
      setActiveMobileMenuId(null);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeMenuId, mobileOpen]);

  function closeNavigation() {
    setActiveMenuId(null);
    setMobileOpen(false);
    setActiveMobileMenuId(null);
  }

  function handleTriggerKeyDown(
    event: ReactKeyboardEvent<HTMLButtonElement>,
    itemId: string,
  ) {
    if (event.key !== "ArrowDown") return;

    event.preventDefault();
    setActiveMenuId(itemId);
    requestAnimationFrame(() => {
      panelRefs.current
        .get(itemId)
        ?.querySelector<HTMLAnchorElement>("a")
        ?.focus();
    });
  }

  return (
    <>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>
      <header
        className={styles.navigation}
        data-scrolled={isScrolled}
        ref={rootRef}
      >
        <div className={styles.bar}>
          <Link
            aria-label={`${companyName} home`}
            className={styles.brand}
            href="/"
            onClick={closeNavigation}
          >
            <Image
              alt=""
              className={styles.logo}
              height={44}
              preload
              src={logoSrc}
              width={44}
            />
            <span className={styles.brandName}>
              <span className={styles.brandFullName}>{companyName}</span>
              <span className={styles.brandShortName}>{shortCompanyName}</span>
            </span>
          </Link>

          <nav aria-label="Primary" className={styles.desktopNavigation}>
            <ul className={styles.primaryList}>
              {items.map((item) => (
                <li
                  className={`${styles.primaryItem} ${item.menu ? styles.hasMenu : ""}`}
                  key={item.id}
                  onMouseEnter={() => {
                    if (item.menu) setActiveMenuId(item.id);
                  }}
                  onMouseLeave={() => {
                    if (item.menu) setActiveMenuId(null);
                  }}
                >
                  {item.menu ? (
                    <>
                      <button
                        aria-controls={`desktop-${item.id}-menu`}
                        aria-expanded={activeMenuId === item.id}
                        className={styles.navigationTrigger}
                        onClick={() => setActiveMenuId(item.id)}
                        onKeyDown={(event) =>
                          handleTriggerKeyDown(event, item.id)
                        }
                        ref={(element) => {
                          if (element) triggerRefs.current.set(item.id, element);
                          else triggerRefs.current.delete(item.id);
                        }}
                        type="button"
                      >
                        {item.label}
                        <ChevronIcon expanded={activeMenuId === item.id} />
                      </button>
                      <MegaMenu
                        id={`desktop-${item.id}-menu`}
                        isOpen={activeMenuId === item.id}
                        menu={item.menu}
                        onNavigate={closeNavigation}
                        panelRef={(element) => {
                          if (element) panelRefs.current.set(item.id, element);
                          else panelRefs.current.delete(item.id);
                        }}
                      />
                    </>
                  ) : (
                    <NavigationAnchor
                      ariaCurrent={isCurrentPath(pathname, item.href)}
                      className={styles.navigationLink}
                      href={item.href}
                      onNavigate={closeNavigation}
                    >
                      {item.label}
                    </NavigationAnchor>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <NavigationAnchor
            className={styles.projectCta}
            href={cta.href}
            onNavigate={closeNavigation}
          >
            <span className={styles.desktopCtaLabel}>{cta.label}</span>
            <span className={styles.mobileCtaLabel}>{cta.mobileLabel}</span>
            <ArrowIcon />
          </NavigationAnchor>

          <button
            aria-controls={mobileMenuId}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            className={styles.mobileToggle}
            onClick={() => {
              setMobileOpen((isOpen) => !isOpen);
              setActiveMobileMenuId(null);
              setActiveMenuId(null);
            }}
            ref={mobileButtonRef}
            type="button"
          >
            <MenuIcon isOpen={mobileOpen} />
          </button>
        </div>

        <div
          className={styles.mobilePanel}
          hidden={!mobileOpen}
          id={mobileMenuId}
        >
          <nav aria-label="Mobile primary">
            <ul className={styles.mobileList}>
              {items.map((item) => (
                <li className={styles.mobileItem} key={item.id}>
                  {item.menu ? (
                    <>
                      <button
                        aria-controls={`mobile-${item.id}-menu`}
                        aria-expanded={activeMobileMenuId === item.id}
                        className={styles.mobileMenuTrigger}
                        onClick={() =>
                          setActiveMobileMenuId((currentId) =>
                            currentId === item.id ? null : item.id,
                          )
                        }
                        type="button"
                      >
                        {item.label}
                        <ChevronIcon
                          expanded={activeMobileMenuId === item.id}
                        />
                      </button>
                      <div
                        className={styles.mobileSubmenu}
                        hidden={activeMobileMenuId !== item.id}
                        id={`mobile-${item.id}-menu`}
                      >
                        <MobileMenuContent
                          menu={item.menu}
                          onNavigate={closeNavigation}
                          pathname={pathname}
                        />
                      </div>
                    </>
                  ) : (
                    <NavigationAnchor
                      ariaCurrent={isCurrentPath(pathname, item.href)}
                      className={styles.mobileLink}
                      href={item.href}
                      onNavigate={closeNavigation}
                    >
                      {item.label}
                    </NavigationAnchor>
                  )}
                </li>
              ))}
            </ul>
            <NavigationAnchor
              className={styles.mobileCta}
              href={cta.href}
              onNavigate={closeNavigation}
            >
              {cta.label}
              <ArrowIcon />
            </NavigationAnchor>
          </nav>
        </div>
      </header>
    </>
  );
}

type MegaMenuProps = Readonly<{
  id: string;
  isOpen: boolean;
  menu: NavigationMegaMenuView;
  onNavigate: () => void;
  panelRef: (element: HTMLDivElement | null) => void;
}>;

function MegaMenu({ id, isOpen, menu, onNavigate, panelRef }: MegaMenuProps) {
  return (
    <div
      className={styles.megaMenu}
      hidden={!isOpen}
      id={id}
      ref={panelRef}
    >
      <div className={styles.megaIntro}>
        <div>
          <h2 className={styles.megaHeading}>{menu.heading}</h2>
          <p className={styles.megaDescription}>{menu.description}</p>
        </div>
        {menu.overview ? (
          <MenuLink link={menu.overview} onNavigate={onNavigate} />
        ) : null}
      </div>
      <div className={styles.megaGroups}>
        {menu.groups.map((group) => (
          <MenuGroup key={group.id} group={group} onNavigate={onNavigate} />
        ))}
      </div>
      {menu.featured ? (
        <div className={styles.featured}>
          <MenuLink link={menu.featured} onNavigate={onNavigate} />
        </div>
      ) : null}
    </div>
  );
}

type MenuGroupProps = Readonly<{
  group: NavigationMenuGroupView;
  onNavigate: () => void;
}>;

function MenuGroup({ group, onNavigate }: MenuGroupProps) {
  return (
    <section className={styles.menuGroup}>
      <h3 className={styles.menuGroupHeading}>{group.heading}</h3>
      {group.description ? (
        <p className={styles.menuGroupDescription}>{group.description}</p>
      ) : null}
      <ul className={styles.menuLinks}>
        {group.links.map((link) => (
          <li key={link.id}>
            <MenuLink link={link} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </section>
  );
}

type MenuLinkProps = Readonly<{
  link: NavigationMenuLinkView;
  onNavigate: () => void;
}>;

function MenuLink({ link, onNavigate }: MenuLinkProps) {
  const hrefContent = (
    <>
      {link.visual ? (
        <Image
          alt={link.visual.alt}
          className={styles.menuVisual}
          height={link.visual.height}
          src={link.visual.src}
          width={link.visual.width}
        />
      ) : null}
      <span className={styles.menuLinkCopy}>
        <span className={styles.menuLinkLabel}>{link.label}</span>
        {link.description ? (
          <span className={styles.menuLinkDescription}>
            {link.description}
          </span>
        ) : null}
      </span>
      <ArrowIcon />
    </>
  );

  return (
    <NavigationAnchor
      className={styles.menuLink}
      href={link.href}
      onNavigate={onNavigate}
    >
      {hrefContent}
    </NavigationAnchor>
  );
}

type MobileMenuContentProps = Readonly<{
  menu: NavigationMegaMenuView;
  onNavigate: () => void;
  pathname: string;
}>;

function MobileMenuContent({
  menu,
  onNavigate,
  pathname,
}: MobileMenuContentProps) {
  return (
    <>
      <div className={styles.mobileMenuIntro}>
        <h3 className={styles.mobileMenuHeading}>{menu.heading}</h3>
        <p className={styles.mobileMenuDescription}>{menu.description}</p>
      </div>
      {menu.overview ? (
        <NavigationAnchor
          ariaCurrent={isCurrentPath(pathname, menu.overview.href)}
          className={styles.mobileOverview}
          href={menu.overview.href}
          onNavigate={onNavigate}
        >
          {menu.overview.label}
        </NavigationAnchor>
      ) : null}
      {menu.groups.map((group) => (
        <section className={styles.mobileGroup} key={group.id}>
          <h3 className={styles.mobileGroupHeading}>{group.heading}</h3>
          {group.description ? (
            <p className={styles.mobileGroupDescription}>
              {group.description}
            </p>
          ) : null}
          {group.links.map((link) => (
            <NavigationAnchor
              ariaCurrent={isCurrentPath(pathname, link.href)}
              className={styles.mobileNestedLink}
              href={link.href}
              key={link.id}
              onNavigate={onNavigate}
            >
              {link.visual ? (
                <Image
                  alt={link.visual.alt}
                  className={styles.mobileNestedVisual}
                  height={link.visual.height}
                  src={link.visual.src}
                  width={link.visual.width}
                />
              ) : null}
              <span>{link.label}</span>
              {link.description ? <small>{link.description}</small> : null}
            </NavigationAnchor>
          ))}
        </section>
      ))}
      {menu.featured ? (
        <NavigationAnchor
          ariaCurrent={isCurrentPath(pathname, menu.featured.href)}
          className={styles.mobileNestedLink}
          href={menu.featured.href}
          onNavigate={onNavigate}
        >
          {menu.featured.visual ? (
            <Image
              alt={menu.featured.visual.alt}
              className={styles.mobileNestedVisual}
              height={menu.featured.visual.height}
              src={menu.featured.visual.src}
              width={menu.featured.visual.width}
            />
          ) : null}
          <span>{menu.featured.label}</span>
          {menu.featured.description ? (
            <small>{menu.featured.description}</small>
          ) : null}
        </NavigationAnchor>
      ) : null}
    </>
  );
}

type NavigationAnchorProps = Readonly<{
  ariaCurrent?: boolean;
  className: string;
  href: string;
  onNavigate: () => void;
  children: ReactNode;
}>;

function NavigationAnchor({
  ariaCurrent,
  className,
  href,
  onNavigate,
  children,
}: NavigationAnchorProps) {
  const current = ariaCurrent ? "page" : undefined;

  if (/^https?:\/\//i.test(href)) {
    return (
      <a
        aria-current={current}
        className={className}
        href={href}
        onClick={onNavigate}
        rel="noreferrer"
        target="_blank"
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      aria-current={current}
      className={className}
      href={href}
      onClick={onNavigate}
      prefetch={false}
    >
      {children}
    </Link>
  );
}

function isCurrentPath(pathname: string, href: string): boolean {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

function ChevronIcon({ expanded }: Readonly<{ expanded: boolean }>) {
  return (
    <svg
      aria-hidden="true"
      className={expanded ? styles.chevronExpanded : styles.chevron}
      fill="none"
      viewBox="0 0 16 16"
    >
      <path d="m3.5 6 4.5 4 4.5-4" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className={styles.arrow}
      fill="none"
      viewBox="0 0 16 16"
    >
      <path d="M3 8h9M8 3l5 5-5 5" />
    </svg>
  );
}

function MenuIcon({ isOpen }: Readonly<{ isOpen: boolean }>) {
  return (
    <svg
      aria-hidden="true"
      className={styles.menuIcon}
      fill="none"
      viewBox="0 0 24 24"
    >
      {isOpen ? (
        <path d="m6 6 12 12M18 6 6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}
