import Link from "next/link";
import { redirect } from "next/navigation";
import NavLink from "@/components/admin/NavLink";
import SignOutButton from "@/components/admin/SignOutButton";
import { CmsNotConfigured, NotSignedIn, cmsRead } from "@/lib/admin/api";
import type { AdminUser } from "@/lib/admin/types";

export const dynamic = "force-dynamic";

async function loadShell() {
  const [user, unread] = await Promise.all([
    cmsRead<AdminUser>("/auth/me"),
    cmsRead<{ unread: number }>("/admin/enquiries/unread-count").catch(() => ({
      unread: 0,
    })),
  ]);

  return { user, unread: unread.unread };
}

export default async function ShellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let shell: Awaited<ReturnType<typeof loadShell>>;

  try {
    shell = await loadShell();
  } catch (error) {
    if (error instanceof NotSignedIn) {
      // Clearing the cookie needs a route handler; a layout cannot do it.
      redirect("/admin/signout");
    }

    if (error instanceof CmsNotConfigured) {
      return <SetupNotice />;
    }

    throw error;
  }

  const { user, unread } = shell;

  return (
    <div className="min-h-screen bg-cream lg:flex">
      <aside className="flex flex-col gap-6 bg-forest-900 px-4 py-6 lg:sticky lg:top-0 lg:h-screen lg:w-[16.5rem] lg:shrink-0">
        <Link href="/admin" className="px-3.5">
          <span className="display block text-xl text-white">Chagika</span>
          <span className="mt-0.5 block text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-lime-accent">
            Content admin
          </span>
        </Link>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
          <NavLink href="/admin" icon="dashboard" label="Dashboard" />
          <NavLink
            href="/admin/enquiries"
            icon="inbox"
            label="Enquiries"
            badge={unread}
          />

          <p className="mt-5 px-3.5 pb-1 text-[0.625rem] font-bold uppercase tracking-[0.18em] text-white/30">
            Content
          </p>
          <NavLink href="/admin/products" icon="box" label="Products" />
          <NavLink href="/admin/solutions" icon="layers" label="Solutions" />
          <NavLink href="/admin/projects" icon="map" label="Projects" />
          <NavLink href="/admin/posts" icon="news" label="News" />
          <NavLink href="/admin/team" icon="people" label="Team" />
          <NavLink href="/admin/categories" icon="tag" label="Categories" />

          {user.isAdmin ? (
            <>
              <p className="mt-5 px-3.5 pb-1 text-[0.625rem] font-bold uppercase tracking-[0.18em] text-white/30">
                Administration
              </p>
              <NavLink
                href="/admin/settings"
                icon="sliders"
                label="Site settings"
              />
              <NavLink href="/admin/users" icon="key" label="Accounts" />
            </>
          ) : null}
        </nav>

        <div className="border-t border-white/10 pt-3">
          <Link
            href="/admin/profile"
            className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 transition-colors hover:bg-white/6"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-lime-accent text-xs font-bold text-forest-900">
              {user.initials}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-white">
                {user.name}
              </span>
              <span className="block text-xs text-white/45">
                {user.roleLabel}
              </span>
            </span>
          </Link>
          <SignOutButton />
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto w-full max-w-5xl space-y-8">{children}</div>
      </main>
    </div>
  );
}

/** Shown when CMS_URL is missing, which is the one thing the admin cannot do without. */
function SetupNotice() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-forest-900 px-5">
      <div className="max-w-lg rounded-card bg-white p-9">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-brand-600">
          Not connected
        </p>
        <h1 className="display mt-2 text-3xl text-ink">
          The admin has no CMS to talk to.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-forest-900/65">
          Set <code className="font-mono text-xs">CMS_URL</code> in{" "}
          <code className="font-mono text-xs">.env.local</code> to wherever the
          Laravel API is running, then restart the site.
        </p>
        <pre className="mt-5 overflow-x-auto rounded-2xl bg-forest-900 px-4 py-3.5 font-mono text-xs text-mint-200">
          CMS_URL=http://127.0.0.1:8000
        </pre>
      </div>
    </div>
  );
}
