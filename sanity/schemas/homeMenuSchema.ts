import { defineField, defineType } from "sanity";

export const homemenuSchema = defineType({
  name: "home",
  title: "Accueil/Menu",
  type: "document",
  fields: [
    defineField({
      name: "homebg",
      title: "Background Accueil",
      type: "image",
    }),
    defineField({
      name: "h1",
      title: "H1",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "name",
      title: "Nom",
      type: "string",
    }),
    defineField({
      name: "email",
      title: "Courriel",
      type: "string",
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: "menuimage",
      title: "Image Menu",
      type: "image",
      validation: (rule) => rule.required(),
    }),
  ],
});
