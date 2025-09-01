import {defineField, defineType} from 'sanity'

export const objectsSchema = defineType({
  name: '3d',
  title: '3D',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Titre',

      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'displayTitle',
      title: 'Afficher le titre',
      type: 'boolean',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'creationDate',
      title:'Date de Creation',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
        name: "categories",
        title: "Categories",
        type: 'array',
        of:[{type: 'string'}],
        options: {list:[
            {title:'sculpture', value:'sculpture'},
            {title:'obj2', value:'obj2'},
            {title:'obj3', value:'obj3'},
        ] },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'thumbnailImage',
      title:'Miniature (page galerie)',
      type: 'image',
    }),
        defineField({
      name: 'shortDescription',
        title: 'Description Courte (page galerie)',

      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
        name:'projectImage',
        title: 'Image (page Projet)',
      type: 'image',
    }),

    defineField({
      name: 'longDescription',
        title: 'Description longue (page Projet)',

      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'credits',
        title: 'Credits',

      type: 'array',
      of: [{type: 'block'}],
    }),
  ],
})