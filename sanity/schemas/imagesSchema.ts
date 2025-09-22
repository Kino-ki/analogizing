import { defineField, defineType } from "sanity";

export const imagesSchema = defineType({
  name: "2d",
  title: "2D",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Titre",

      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "displayTitle",
      title: "Afficher le titre",
      type: "boolean",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "creationDate",
      title: "Date de Creation",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "collage", value: "collage" },
          { title: "impression", value: "impression" },
          { title: "dessin", value: "dessin" },
          { title: "photographie", value: "photographie" },
        ],
      },
    }),

    defineField({
      name: "thumbnailImage",
      title: "Miniature (page galerie)",
      type: "image",
    }),
    defineField({
      name: "shortDescription",
      title: "Description Courte (page galerie)",

      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "projectImage",
      title: "Image (page Projet)",
      type: "image",
    }),

    defineField({
      name: "longDescription",
      title: "Description longue (page Projet)",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "credits",
      title: "Credits",

      type: "array",
      of: [{ type: "block" }],
    }),
  ],
});
