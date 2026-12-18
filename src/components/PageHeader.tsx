import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import type { ReactNode } from 'react';

/**
 * Shared page opener with eyebrow, display title, lede, and optional actions.
 * @param props - Header copy and actions.
 * @returns The page header.
 */
export function PageHeader(props: {
  eyebrow: string;
  title: string;
  lede: string;
  actions?: ReactNode;
}) {
  return (
    <header className="msc-page-head">
      <HStack gap={2} vAlign="center">
        <span className="msc-eyebrow__dot" aria-hidden="true" />
        <Text type="label" weight="semibold" color="secondary">
          {props.eyebrow}
        </Text>
      </HStack>
      <Heading level={1} type="display-2" textWrap="balance">
        {props.title}
      </Heading>
      <Text type="large" color="secondary">
        {props.lede}
      </Text>
      {props.actions && (
        <HStack gap={2} wrap="wrap">
          {props.actions}
        </HStack>
      )}
    </header>
  );
}
