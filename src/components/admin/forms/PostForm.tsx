"use client";

import { useActionState } from "react";
import { saveRecord } from "@/lib/admin/actions";
import { emptyForm } from "@/lib/admin/form-state";
import type { CategoryOption, Post } from "@/lib/admin/types";
import ImageField from "../ImageField";
import SaveBar from "../SaveBar";
import { Field, FieldGrid, Input, Select, Switch, Textarea } from "../fields";
import { Card } from "../ui";
import FormAlerts from "./FormAlerts";

export default function PostForm({
  post,
  categories,
}: {
  post: Post | null;
  categories: CategoryOption[];
}) {
  const [state, action] = useActionState(
    saveRecord.bind(null, "posts", post?.id ?? null),
    emptyForm,
  );

  return (
    <form action={action} className="space-y-6">
      <FormAlerts state={state} />

      <Card title="The post">
        <div className="space-y-5">
          <Field label="Headline" name="title" errors={state.errors}>
            <Input
              name="title"
              defaultValue={post?.title ?? ""}
              required
              maxLength={200}
              errors={state.errors}
            />
          </Field>

          <FieldGrid>
            <Field label="Category" name="category_id" errors={state.errors}>
              <Select
                name="category_id"
                defaultValue={post?.categoryId ?? ""}
                errors={state.errors}
              >
                <option value="">Uncategorised</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </Select>
            </Field>

            <Field
              label="Label"
              name="label"
              errors={state.errors}
              hint="The tag on the card. Falls back to the category."
            >
              <Input
                name="label"
                defaultValue={post?.label ?? ""}
                maxLength={80}
                placeholder="Company news"
                errors={state.errors}
              />
            </Field>
          </FieldGrid>

          <Field
            label="Summary"
            name="excerpt"
            errors={state.errors}
            hint="Shown on the news index and in search results."
          >
            <Textarea
              name="excerpt"
              rows={3}
              defaultValue={post?.excerpt ?? ""}
              maxLength={1000}
              errors={state.errors}
            />
          </Field>

          <Field label="Article" name="body" errors={state.errors}>
            <Textarea
              name="body"
              rows={14}
              defaultValue={post?.body ?? ""}
              maxLength={40000}
              errors={state.errors}
            />
          </Field>

          <Field
            label="Web address"
            name="slug"
            errors={state.errors}
            hint="Left blank, this follows the headline."
          >
            <Input
              name="slug"
              defaultValue={post?.slug ?? ""}
              maxLength={200}
              errors={state.errors}
            />
          </Field>
        </div>
      </Card>

      <Card title="Picture">
        <ImageField
          name="image"
          folder="posts"
          defaultPath={post?.image}
          defaultUrl={post?.imageUrl}
        />
      </Card>

      <Card
        title="Publishing"
        description="A post is live once it has a date, and that date has passed. Leave the date empty to keep it a draft."
      >
        <div className="space-y-5">
          <FieldGrid>
            <Field
              label="Publish date"
              name="published_at"
              errors={state.errors}
              hint="Set it ahead to schedule, or back to backdate."
            >
              <Input
                name="published_at"
                type="datetime-local"
                defaultValue={post?.publishedAt ?? ""}
                errors={state.errors}
              />
            </Field>

            <Field
              label="Date shown"
              name="date_label"
              errors={state.errors}
              hint="Overrides how the date reads on the card."
            >
              <Input
                name="date_label"
                defaultValue={post?.dateLabel ?? ""}
                maxLength={40}
                placeholder="Dec 26"
                errors={state.errors}
              />
            </Field>
          </FieldGrid>

          <Switch
            name="publish_now"
            label="Publish now"
            hint="Ticking this dates the post this moment, whatever is above."
          />
        </div>
      </Card>

      <SaveBar
        label={post ? "Save changes" : "Create post"}
        cancelHref="/admin/posts"
      />
    </form>
  );
}
