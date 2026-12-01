// Anchors of a guide's parts, for its table of contents (GuidePage) and its body (GuideBody).
export const sectionId = (s) => `guia-${s.heading.en.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
export const EXAMPLE_ID = 'guia-ejemplo';
