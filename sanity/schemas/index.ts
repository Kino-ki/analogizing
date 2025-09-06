import { type SchemaTypeDefinition } from "sanity";
import { textSchema } from "./textsSchema";
import { imagesSchema } from "./imagesSchema";
import { objectsSchema } from "./objectsSchema";
import { bioSchema } from "./bioSchema";
import { homemenuSchema } from "./homeMenuSchema";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [homemenuSchema, bioSchema, textSchema, imagesSchema, objectsSchema],
};
