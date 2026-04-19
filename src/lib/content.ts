type MaybeLink = {
  label?: string | null;
  href?: string | null;
  openInNewTab?: boolean | null;
};

type MaybeSocialLink = {
  platform?: string | null;
  url?: string | null;
};

type MaybeLinkGroup = {
  title?: string | null;
  links?: MaybeLink[] | null;
};

type MaybeLabelValueItem = {
  label?: string | null;
  value?: string | null;
};

type MaybeStatItem = {
  label?: string | null;
  value?: string | null;
};

type MaybeFeatureCard = {
  iconName?: string | null;
  title?: string | null;
  description?: string | null;
};

function hasText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function trimText(value: string) {
  return value.trim();
}

export function sanitizeLink(link?: MaybeLink | null) {
  if (!hasText(link?.label) || !hasText(link?.href)) {
    return undefined;
  }

  return {
    label: trimText(link.label),
    href: trimText(link.href),
    openInNewTab: Boolean(link.openInNewTab),
  };
}

export function sanitizeLinks(links?: MaybeLink[] | null) {
  return (links ?? []).flatMap((link) => {
    const sanitized = sanitizeLink(link);
    return sanitized ? [sanitized] : [];
  });
}

export function sanitizeSocialLinks(links?: MaybeSocialLink[] | null) {
  return (links ?? []).flatMap((link) => {
    if (!hasText(link?.platform) || !hasText(link?.url)) {
      return [];
    }

    return [
      {
        platform: trimText(link.platform),
        url: trimText(link.url),
      },
    ];
  });
}

export function sanitizeLinkGroups(groups?: MaybeLinkGroup[] | null) {
  return (groups ?? []).flatMap((group) => {
    if (!hasText(group?.title)) {
      return [];
    }

    const links = sanitizeLinks(group.links);
    if (!links.length) {
      return [];
    }

    return [
      {
        title: trimText(group.title),
        links,
      },
    ];
  });
}

export function sanitizeLabelValueItems(items?: MaybeLabelValueItem[] | null) {
  return (items ?? []).flatMap((item) => {
    if (!hasText(item?.label) || !hasText(item?.value)) {
      return [];
    }

    return [
      {
        label: trimText(item.label),
        value: trimText(item.value),
      },
    ];
  });
}

export function sanitizeStatItems(items?: MaybeStatItem[] | null) {
  return (items ?? []).flatMap((item) => {
    if (!hasText(item?.label) || !hasText(item?.value)) {
      return [];
    }

    return [
      {
        label: trimText(item.label),
        value: trimText(item.value),
      },
    ];
  });
}

export function sanitizeFeatureCards(items?: MaybeFeatureCard[] | null) {
  return (items ?? []).flatMap((item) => {
    if (!hasText(item?.title) || !hasText(item?.description)) {
      return [];
    }

    return [
      {
        iconName: hasText(item.iconName) ? trimText(item.iconName) : undefined,
        title: trimText(item.title),
        description: trimText(item.description),
      },
    ];
  });
}
