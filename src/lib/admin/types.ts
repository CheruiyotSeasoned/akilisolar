/**
 * The shapes the CMS sends. These mirror backend/app/Support/Present.php —
 * change one and change the other.
 */

export type Pagination = {
  page: number;
  perPage: number;
  total: number;
  lastPage: number;
};

export type AdminUser = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "editor";
  roleLabel: string;
  initials: string;
  isAdmin: boolean;
  lastLoginAt: string | null;
  createdAt: string | null;
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  categoryId: number | null;
  category: string | null;
  variant: string | null;
  description: string | null;
  price: string | null;
  position: number;
  image: string | null;
  imageUrl: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  updatedAt: string | null;
};

export type Solution = {
  id: number;
  title: string;
  slug: string;
  blurb: string | null;
  href: string | null;
  position: number;
  image: string | null;
  imageUrl: string | null;
  isPublished: boolean;
  updatedAt: string | null;
};

export type Project = {
  id: number;
  title: string;
  slug: string;
  categoryId: number | null;
  category: string | null;
  location: string | null;
  spec: string | null;
  body: string | null;
  position: number;
  image: string | null;
  imageUrl: string | null;
  isPublished: boolean;
  updatedAt: string | null;
};

export type Post = {
  id: number;
  title: string;
  slug: string;
  categoryId: number | null;
  category: string | null;
  label: string | null;
  dateLabel: string | null;
  excerpt: string | null;
  body: string | null;
  image: string | null;
  imageUrl: string | null;
  publishedAt: string | null;
  isPublished: boolean;
  updatedAt: string | null;
};

export type CategoryKind = "product" | "project" | "post";

export type Category = {
  id: number;
  kind: CategoryKind;
  kindLabel: string;
  name: string;
  slug: string;
  body: string | null;
  position: number;
  isPublished: boolean;
  useCount: number | null;
};

export type TeamMember = {
  id: number;
  name: string;
  slug: string;
  role: string | null;
  dept: string | null;
  bio: string | null;
  position: number;
  photo: string | null;
  photoUrl: string | null;
  isPublished: boolean;
  updatedAt: string | null;
};

export type EnquiryStatus =
  | "new"
  | "in_progress"
  | "quoted"
  | "won"
  | "closed";

export type Enquiry = {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  service: string | null;
  location: string | null;
  message: string | null;
  source: string | null;
  status: EnquiryStatus;
  statusLabel: string;
  notes: string | null;
  ip: string | null;
  isRead: boolean;
  readAt: string | null;
  receivedAt: string | null;
};

export type Setting = {
  key: string;
  group: string;
  label: string;
  value: string | null;
  type: string;
  position: number;
};

export type DashboardStat = {
  key: string;
  label: string;
  value: number;
  hint: string;
  accent?: boolean;
};

export type Dashboard = {
  stats: DashboardStat[];
  trend: { date: string; count: number }[];
  recent: Enquiry[];
  drafts: Record<"products" | "projects" | "posts" | "solutions", number>;
};

/** A category as the form selects need it. */
export type CategoryOption = Pick<Category, "id" | "name" | "kind">;
