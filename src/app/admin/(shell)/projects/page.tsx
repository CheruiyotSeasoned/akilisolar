import Link from "next/link";
import type { Metadata } from "next";
import Filters, { FilterSelect } from "@/components/admin/Filters";
import {
  Alert,
  ButtonLink,
  EmptyState,
  PageHeader,
  Pager,
  StateBadge,
  Table,
  Td,
  Th,
  Thumb,
} from "@/components/admin/ui";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { Category, Pagination, Project } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Projects" };

type Search = {
  q?: string;
  category?: string;
  state?: string;
  page?: string;
  error?: string;
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const params = await searchParams;
  const query = new URLSearchParams();

  for (const key of ["q", "category", "state", "page"] as const) {
    if (params[key]) {
      query.set(key, params[key]);
    }
  }

  const { data: projects, meta } = await cmsReadEnvelope<
    Project[],
    { pagination: Pagination; categories: Category[] }
  >(`/admin/projects?${query.toString()}`);

  return (
    <>
      <PageHeader
        eyebrow="Content"
        title="Projects"
        description="Installations shown in the portfolio."
      >
        <ButtonLink href="/admin/projects/new" icon="plus">
          New project
        </ButtonLink>
      </PageHeader>

      {params.error ? <Alert tone="error">{params.error}</Alert> : null}

      <Filters action="/admin/projects" q={params.q} placeholder="Search projects…">
        <FilterSelect
          name="category"
          label="Any category"
          value={params.category}
          options={meta.categories.map((category) => ({
            value: String(category.id),
            label: category.name,
          }))}
        />
        <FilterSelect
          name="state"
          label="Any state"
          value={params.state}
          options={[
            { value: "published", label: "Published" },
            { value: "draft", label: "Draft" },
          ]}
        />
      </Filters>

      {projects.length === 0 ? (
        <EmptyState
          icon="map"
          title="No projects match"
          description="Change the filters, or add the first one."
          action={<ButtonLink href="/admin/projects/new">New project</ButtonLink>}
        />
      ) : (
        <>
          <Table
            head={
              <>
                <Th className="w-16" />
                <Th>Project</Th>
                <Th>Location</Th>
                <Th>Specification</Th>
                <Th>State</Th>
              </>
            }
          >
            {projects.map((project) => (
              <tr
                key={project.id}
                className="transition-colors hover:bg-mint-50/60"
              >
                <Td>
                  <Thumb src={project.imageUrl} />
                </Td>
                <Td>
                  <Link
                    href={`/admin/projects/${project.id}`}
                    className="font-semibold text-ink hover:text-brand-600"
                  >
                    {project.title}
                  </Link>
                  {project.category ? (
                    <span className="mt-0.5 block text-xs text-forest-900/50">
                      {project.category}
                    </span>
                  ) : null}
                </Td>
                <Td className="text-forest-900/65">{project.location ?? "—"}</Td>
                <Td className="text-forest-900/65">{project.spec ?? "—"}</Td>
                <Td>
                  <StateBadge published={project.isPublished} />
                </Td>
              </tr>
            ))}
          </Table>

          <Pager
            pagination={meta.pagination}
            basePath="/admin/projects"
            query={{
              q: params.q,
              category: params.category,
              state: params.state,
            }}
          />
        </>
      )}
    </>
  );
}
