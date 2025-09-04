import { defineField, defineType } from "sanity";

export const textSchema = defineType({
  name: "1d",
  title: "1D",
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
          { title: "poésie", value: "poésie" },
          { title: "traduction littéraire", value: "traduction littéraire" },
          { title: "essais", value: "essais" },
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
