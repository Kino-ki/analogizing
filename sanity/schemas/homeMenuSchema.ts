import { defineField, defineType } from "sanity";

export const homemenuSchema = defineType({
  name: "home",
  title: "Accueil/Menu",
  type: "document",
  fields: [
    defineField({
      name: "desktophomebg",
      title: "Background Accueil (Desktop)",
      type: "image",
    }),
    defineField({
      name: "mobilehomebg",
      title: "Background Accueil (Mobile)",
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
      name: "desktopmenuimage",
      title: "Image Menu (Desktop)",
      type: "image",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "mobilemenuimage",
      title: "Image Menu (Mobile)",
      type: "image",
      validation: (rule) => rule.required(),
    }),
  ],
});
