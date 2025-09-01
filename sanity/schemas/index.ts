import { type SchemaTypeDefinition } from "sanity";
import { textSchema } from "./textsSchema";
import { imagesSchema } from "./imagesSchema";
import { objectsSchema } from "./objectsSchema";
import { bioSchema } from "./bioSchema";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [textSchema, imagesSchema, objectsSchema, bioSchema],
};
