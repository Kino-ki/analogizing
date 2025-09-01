import { defineField, defineType } from "sanity";

export const bioSchema = defineType({
  name: "biography",
  title: "bio",
  type: "document",
  fields: [
    defineField({
      name: "firstImage",
      title: "Image Principale",
      type: "image",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "firstText",
      title: "Texte intro",
      type: "array",
      of: [{ type: "block" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "secondImage",
      title: "Image Secondaire",
      type: "image",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "secondText",
      title: "Texte secondaire",
      type: "array",
      of: [{ type: "block" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "optionalText",
      title: "Texte optionnel",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "email",
      title: "Adresse Courriel",
      type: "string",
      validation: (rule) => rule.required(),
    }),
  ],
});
