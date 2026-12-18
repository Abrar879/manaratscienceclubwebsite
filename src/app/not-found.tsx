import { Button } from '@astryxdesign/core/Button';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { getTranslations } from 'next-intl/server';
import { PublicPage } from '@/components/PageFrame';

export default async function NotFoundPage() {
  const t = await getTranslations('NotFoundPage');
  return (
    <PublicPage>
      <section className="msc-empty">
        <HStack gap={2} vAlign="center">
          <span className="msc-eyebrow__dot" aria-hidden="true" />
          <Text type="label" weight="semibold" color="secondary">
            {t('eyebrow')}
          </Text>
        </HStack>
        <h1 className="msc-empty__title">{t('title')}</h1>
        <p className="msc-empty__body">{t('lede')}</p>
        <HStack gap={2} wrap="wrap">
          <Button label={t('home')} href="/" />
          <Button label={t('members')} variant="ghost" href="/members" />
          <Button label={t('journal')} variant="ghost" href="/journal" />
        </HStack>
      </section>
    </PublicPage>
  );
}
