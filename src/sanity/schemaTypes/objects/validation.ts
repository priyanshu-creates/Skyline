type StringFieldValue = Record<string, unknown> | undefined;

function hasText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function warnIfPartiallyCompleted(
  value: StringFieldValue,
  fieldNames: string[],
  message: string
) {
  const values = fieldNames.map((fieldName) => value?.[fieldName]);
  const hasAnyValue = values.some(hasText);

  if (!hasAnyValue) {
    return true;
  }

  return values.every(hasText) ? true : message;
}

export function warnIfIncompleteSectionIntro(value: StringFieldValue) {
  if (!value) {
    return true;
  }

  const hasTitle = hasText(value.title);
  const hasSupportingContent =
    hasText(value.eyebrow) ||
    hasText(value.description) ||
    Boolean(value.cta && typeof value.cta === 'object');

  if (!hasTitle && !hasSupportingContent) {
    return true;
  }

  return hasTitle ? true : 'Add a section title or remove this intro block.';
}

export function warnIfIncompleteLinkGroup(value: StringFieldValue) {
  if (!value) {
    return true;
  }

  const hasTitle = hasText(value.title);
  const hasLinks = Array.isArray(value.links) && value.links.length > 0;

  if (!hasTitle && !hasLinks) {
    return true;
  }

  return hasTitle && hasLinks
    ? true
    : 'Add a group title and at least one link, or remove this link group.';
}
