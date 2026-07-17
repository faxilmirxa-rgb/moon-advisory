import { Section } from "../components/primitives/Section";
import { Container } from "../components/primitives/Container";
import { Heading } from "../components/primitives/Heading";
import { Text } from "../components/primitives/Text";

export default function UnifiedIntelligence() {
  return (
    <Section tone="light" className="min-h-screen flex items-center">
      <Container>
        <Heading level={1}>Unified Intelligence</Heading>
        <Text muted className="mt-4">Coming next.</Text>
      </Container>
    </Section>
  );
}