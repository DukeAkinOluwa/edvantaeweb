import {
  company,
  getMediaAsset,
  media,
  navigation,
} from "@/data";
import {
  NavigationClient,
  type NavigationItemView,
  type NavigationMenuLinkView,
} from "./navigation-client";
import type {
  NavigationItem,
  NavigationMenuLink,
} from "@/types/content";

function resolveLink(link: NavigationMenuLink): NavigationMenuLinkView {
  const asset = link.visualReference
    ? getMediaAsset(link.visualReference, `navigation link ${link.id}`)
    : null;

  return {
    id: link.id,
    label: link.label,
    href: link.href,
    description: link.description,
    visual: asset?.width && asset.height
      ? {
          src: asset.src,
          alt: asset.alt ?? link.label,
          width: asset.width,
          height: asset.height,
        }
      : null,
  };
}

function resolveItem(item: NavigationItem): NavigationItemView {
  if (!item.menu) {
    return { ...item, menu: null };
  }

  return {
    ...item,
    menu: {
      heading: item.menu.heading,
      description: item.menu.description,
      overview: item.menu.overview
        ? resolveLink(item.menu.overview)
        : null,
      groups: item.menu.groups.map((group) => ({
        id: group.id,
        heading: group.heading,
        description: group.description,
        links: group.links.map(resolveLink),
      })),
      featured: item.menu.featured
        ? resolveLink(item.menu.featured)
        : null,
    },
  };
}

const logo = getMediaAsset(media.brand.logo, "site navigation logo");

export function SiteNavigation() {
  return (
    <NavigationClient
      companyName={company.name}
      cta={navigation.cta}
      items={navigation.primary.map(resolveItem)}
      logoSrc={logo.src}
    />
  );
}
