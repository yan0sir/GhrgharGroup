import { Button, Container, Eyebrow, Heading } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col">
      <Container className="flex flex-1 flex-col justify-center gap-6 py-16">
        <Eyebrow>404</Eyebrow>
        <Heading as="h1" size="display-lg">
          Page not found
        </Heading>
        <Button
          href="/"
          variant="text"
          icon="arrow-left"
          className="self-start"
        >
          Back to home
        </Button>
      </Container>
    </main>
  );
}
