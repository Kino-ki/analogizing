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
      name: "firstTextfr",
      title: "Texte intro fraçais",
      type: "array",
      of: [{ type: "block" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "firstTexteng",
      title: "Texte intro anglais",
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
      name: "secondTextfr",
      title: "Texte secondaire fraçais",
      type: "array",
      of: [{ type: "block" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "secondTexteng",
      title: "Texte secondaire anglais",
      type: "array",
      of: [{ type: "block" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "optionalTextfr",
      title: "Texte optionnel fraçais",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "optionalTexteng",
      title: "Texte optionnel anglais",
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
