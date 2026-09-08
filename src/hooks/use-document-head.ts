import { useEffect } from "react";

type MetaEntry =
  | { title: string }
  | {
      name?: string;
      property?: string;
      content?: string;
    };

/**
 * Sets document.title and upserts <meta> tags on mount.
 * Replaces the head() API used by TanStack Start's file-based routes
 * now that pages are plain client-rendered components.
 */
export function useDocumentHead(entries: MetaEntry[]) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    entries.forEach((entry) => {
      if ("title" in entry && entry.title) {
        document.title = entry.title;
        return;
      }

      const { name, property, content } = entry as {
        name?: string;
        property?: string;
        content?: string;
      };

      if (content === undefined) return;
      const selector = name ? `meta[name="${name}"]` : property ? `meta[property="${property}"]` : null;
      if (!selector) return;

      let tag = document.head.querySelector<HTMLMetaElement>(selector);
      if (!tag) {
        tag = document.createElement("meta");
        if (name) tag.setAttribute("name", name);
        if (property) tag.setAttribute("property", property);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    });
  }, []);
}
