import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";
import { createElement, type ReactNode } from "react";
import {
  FaExclamation,
  FaImage,
  FaPen,
  FaRegRectangleXmark,
  FaVideo,
} from "react-icons/fa6";
import { MdHorizontalRule } from "react-icons/md";
import { SiCodesandbox } from "react-icons/si";
import { defineField, defineType } from "sanity";
import slugify from "slugify";

dayjs.extend(advancedFormat);

export const postType = defineType({
  name: "post",
  title: "Post",
  type: "document",
  icon: FaPen,
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      validation: (Rule) => Rule.required(),
      options: {
        source: "title",
        slugify: (input) => slugify(input, { lower: true, strict: true }),
      },
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "string",
      validation: (Rule) => Rule.required().max(140),
    }),
    defineField({
      name: "posted",
      title: "Posted",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "archived",
      title: "Archived",
      type: "boolean",
      validation: (Rule) => Rule.required(),
      initialValue: false,
      description:
        "Hide the post from the main blog and prevent it from being indexed",
    }),
    defineField({
      name: "notIndexed",
      title: "Not Indexed",
      type: "boolean",
      validation: (Rule) => Rule.required(),
      initialValue: false,
      readOnly: ({ document }) => document?.archived === true,
      description:
        "Prevent the post from being indexed by search engines (e.g. Google)",
    }),
    defineField({
      name: "content",
      title: "Content",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
            { title: "Heading 4", value: "h4" },
            { title: "Heading 5", value: "h5" },
            { title: "Heading 6", value: "h6" },
            { title: "Quote", value: "blockquote" },
          ],
          marks: {
            annotations: [
              {
                type: "link",
              },
            ],
          },
        },
        {
          type: "code",
          options: {
            withFilename: true,
          },
        },
        {
          name: "callout",
          title: "Callout",
          icon: FaExclamation,
          type: "object",
          fields: [
            defineField({
              name: "type",
              title: "Type",
              type: "string",
              options: {
                list: ["default", "info", "warn"],
                layout: "radio",
              },
              initialValue: "default",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "content",
              title: "Content",
              type: "array",
              of: [{ type: "block", styles: [], lists: [] }],
              validation: (Rule) => Rule.required(),
            }),
          ],
          validation: (Rule) => Rule.required(),
          preview: {
            select: {
              content: "content",
              type: "type",
            },
            prepare: ({
              content,
              type,
            }: {
              content?: { children?: { text?: string }[] }[];
              type?: string;
            }) => {
              const text =
                content
                  ?.map(
                    (block) =>
                      block.children
                        ?.map((child) => child.text ?? "")
                        .join("") ?? "",
                  )
                  .join(" ") ?? "";

              const typeLabel = type ?? "default";

              return {
                title: text.slice(0, 100),
                subtitle:
                  typeLabel.charAt(0).toUpperCase() + typeLabel.slice(1),
              };
            },
          },
        },
        {
          name: "image",
          title: "Image",
          icon: FaImage,
          type: "image",
          options: {
            hotspot: true,
          },
          validation: (Rule) =>
            Rule.custom((value?: { asset?: { _ref?: string } }) => {
              if (!value?.asset) {
                return "Image is required";
              }

              return true;
            }),
          fields: [
            defineField({
              name: "alt",
              title: "Alt",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "caption",
              title: "Caption",
              type: "string",
            }),
            defineField({
              name: "darkImage",
              title: "Dark mode image",
              type: "image",
              description:
                "Optional. Shown instead of the main image when the site is in dark mode.",
              options: {
                hotspot: true,
              },
            }),
          ],
          preview: {
            select: {
              title: "caption",
              subtitle: "alt",
              media: "asset",
            },
            prepare: ({
              title,
              subtitle,
              media,
            }: {
              title?: string;
              subtitle?: string;
              media?: ReactNode;
            }) => {
              return {
                title: title ?? subtitle,
                media,
              };
            },
          },
        },
        {
          name: "horizontalLine",
          title: "Horizontal Line",
          icon: MdHorizontalRule,
          type: "object",
          fields: [
            defineField({
              name: "style",
              type: "string",
              hidden: true,
              initialValue: "hr",
            }),
          ],
          preview: {
            prepare: () => ({
              title: "Horizontal Line",
            }),
          },
        },
        {
          name: "video",
          title: "Video",
          type: "object",
          icon: FaVideo,
          fieldsets: [
            {
              name: "options",
              title: "Options",
            },
          ],
          fields: [
            defineField({
              name: "title",
              title: "Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "video",
              type: "mux.video",
              title: "Video file",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "autoplay",
              title: "Autoplay",
              type: "boolean",
              initialValue: false,
              fieldset: "options",
              description:
                "Automatically plays the video (muted) when it's in view",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "loop",
              title: "Loop",
              type: "boolean",
              initialValue: false,
              fieldset: "options",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "hideControls",
              title: "Hide controls",
              type: "boolean",
              initialValue: false,
              fieldset: "options",
              validation: (rule) => rule.required(),
            }),
          ],
          validation: (Rule) => Rule.required(),
          preview: {
            select: {
              title: "title",
              playbackId: "video.asset.playbackId",
              status: "video.asset.status",
              thumbTime: "video.asset.thumbTime",
            },
            prepare: ({
              title,
              playbackId,
              status,
              thumbTime,
            }: {
              title?: string;
              playbackId?: string;
              status?: string;
              thumbTime?: number | null;
            }) => {
              return {
                title: title ?? "Video",
                subtitle: status,
                media: playbackId
                  ? createElement("img", {
                      src: `https://image.mux.com/${playbackId}/thumbnail.png?width=160${
                        typeof thumbTime === "number"
                          ? `&time=${String(thumbTime)}`
                          : ""
                      }`,
                      alt: "",
                    })
                  : FaVideo,
              };
            },
          },
        },
        {
          name: "iframe",
          title: "IFrame",
          type: "object",
          icon: FaRegRectangleXmark,
          fields: [
            defineField({
              name: "url",
              title: "URL",
              type: "url",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {
              url: "url",
            },
            prepare: ({ url }) => ({
              title: "Iframe",
              subtitle: url as string,
            }),
          },
          validation: (rule) => rule.required(),
        },
        {
          name: "codeSandbox",
          title: "Code Sandbox Wrapper",
          type: "object",
          icon: SiCodesandbox,
          fields: [
            defineField({
              name: "id",
              title: "ID",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {
              id: "id",
            },
            prepare: ({ id }) => ({
              title: "Code Sandbox Wrapper",
              subtitle: id as string,
            }),
          },
          validation: (rule) => rule.required(),
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "posted",
    },
    prepare: ({ title, subtitle }: { title?: string; subtitle?: string }) => {
      return {
        title,
        subtitle: dayjs(subtitle).format("Do MMMM YYYY"),
      };
    },
  },
});
