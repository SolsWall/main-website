import { PageHeader } from "@/components/sections";
import { PillLink, RedDot, TextLink } from "@/components/ui";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <PageHeader
      eyebrow="404"
      title={
        <>
          This page has
          <br />
          <strong>moved on</strong>
          <RedDot />
        </>
      }
      intro="The page you were looking for doesn't exist, or it has a new address."
    >
      <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
        <PillLink href="/">Back to home</PillLink>
        <TextLink href="/services">Browse services</TextLink>
      </div>
    </PageHeader>
  );
}
