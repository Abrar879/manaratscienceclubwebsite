import { Button } from '@astryxdesign/core/Button';
import { HStack } from '@astryxdesign/core/HStack';
import { getTranslations } from 'next-intl/server';
import { PublicPage } from '@/components/PageFrame';
import { PageHeader } from '@/components/PageHeader';

export default async function NotFoundPage() {
  const t = await getTranslations('NotFoundPage');
  return (
    <PublicPage>
      <PageHeader
        art="mark"
        eyebrow={t('eyebrow')}
        title={t('title')}
        lede={t('lede')}
        actions={
          <HStack gap={2} wrap="wrap">
            <Button label={t('home')} href="/" />
            <Button label={t('members')} variant="ghost" href="/members" />
            <Button label={t('journal')} variant="ghost" href="/journal" />
          </HStack>
        }
      />
    </PublicPage>
  );
}
