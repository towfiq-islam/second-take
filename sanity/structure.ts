import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Second Take Editorial")
    .items([
      S.listItem()
        .title("Site Settings")
        .id("siteSettings")
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Site Settings")
        ),
      S.divider(),
      S.documentTypeListItem("page").title("Pages (Block Builder)"),
      S.documentTypeListItem("movie").title("Films"),
      S.documentTypeListItem("review").title("Reviews"),
      S.divider(),
      S.documentTypeListItem("author").title("Critics & Authors"),
      S.documentTypeListItem("genre").title("Genres"),
    ]);
