import {
  defineDocuments,
  defineLocations,
  type PresentationPluginOptions,
} from "sanity/presentation";
import { z } from "zod";

export const resolve: PresentationPluginOptions["resolve"] = {
  mainDocuments: defineDocuments([
    {
      route: "/blog/:slug",
      filter: "_type == 'post' && slug.current == $slug",
    },
    {
      route: "/blog/archive/:slug",
      filter: "_type == 'post' && slug.current == $slug",
    },
  ]),
  locations: {
    post: defineLocations({
      select: {
        title: "title",
        slug: "slug.current",
        archived: "archived",
      },
      resolve: (doc) => {
        // `doc` is null while the document is loading, and unset fields are null
        const parsed = z
          .object({
            title: z.string().nullish(),
            slug: z.string().nullish(),
            archived: z.boolean().nullish(),
          })
          .nullable()
          .parse(doc);

        if (!parsed?.slug) {
          return null;
        }

        const { title, slug, archived } = parsed;

        return {
          locations: archived
            ? [
                { title: title ?? "Untitled", href: `/blog/archive/${slug}` },
                { title: "Archived Blog", href: "/blog/archive" },
              ]
            : [
                { title: title ?? "Untitled", href: `/blog/${slug}` },
                { title: "Blog", href: "/blog" },
              ],
        };
      },
    }),
    personalInfo: defineLocations({
      select: {},
      resolve: () => ({
        locations: [{ title: "Home", href: `/` }],
      }),
    }),
    job: defineLocations({
      select: {},
      resolve: () => ({
        locations: [{ title: "Home", href: `/` }],
      }),
    }),
  },
};
