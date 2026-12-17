/**
 * The content types the admin manages.
 *
 * Nothing here is derived from what a form submits: a request may only name a
 * key in this table, which fixes the API path it can reach, and only the
 * fields listed get coerced away from plain strings.
 */
export type ResourceKey =
  | "products"
  | "solutions"
  | "projects"
  | "posts"
  | "categories"
  | "team"
  | "users";

type ResourceConfig = {
  /** Singular, for messages like “Product deleted”. */
  label: string;
  /** Where the admin's own list screen lives. */
  index: string;
  /** Checkbox fields: absent in the form data means false, not missing. */
  booleans: readonly string[];
  /** Fields the API wants as numbers rather than strings. */
  integers: readonly string[];
  /** The upload folder pictures for this type go to, if it has any. */
  uploadFolder?: string;
};

export const RESOURCES: Record<ResourceKey, ResourceConfig> = {
  products: {
    label: "Product",
    index: "/admin/products",
    booleans: ["is_published", "is_featured"],
    integers: ["category_id", "position"],
    uploadFolder: "products",
  },
  solutions: {
    label: "Solution",
    index: "/admin/solutions",
    booleans: ["is_published"],
    integers: ["position"],
    uploadFolder: "solutions",
  },
  projects: {
    label: "Project",
    index: "/admin/projects",
    booleans: ["is_published"],
    integers: ["category_id", "position"],
    uploadFolder: "projects",
  },
  posts: {
    label: "Post",
    index: "/admin/posts",
    booleans: ["publish_now"],
    integers: ["category_id"],
    uploadFolder: "posts",
  },
  categories: {
    label: "Category",
    index: "/admin/categories",
    booleans: ["is_published"],
    integers: ["position"],
  },
  team: {
    label: "Team member",
    index: "/admin/team",
    booleans: ["is_published"],
    integers: ["position"],
    uploadFolder: "team",
  },
  users: {
    label: "Account",
    index: "/admin/users",
    booleans: [],
    integers: [],
  },
};

export const UPLOAD_FOLDERS = [
  "products",
  "solutions",
  "projects",
  "posts",
  "team",
] as const;

export type UploadFolder = (typeof UPLOAD_FOLDERS)[number];
