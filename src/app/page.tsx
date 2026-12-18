import { Avatar } from '@astryxdesign/core/Avatar';
import { AvatarGroup } from '@astryxdesign/core/AvatarGroup';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { getTranslations } from 'next-intl/server';
import { EventList } from '@/components/EventList';
import { EventsCalendar } from '@/components/EventsCalendar';
import { Sticker } from '@/components/illustrations/Sticker';
import { JoinCallout } from '@/components/JoinCallout';
import { PageBand } from '@/components/PageFrame';
import { PaperHero } from '@/components/PaperHero';
import { PaperMotion } from '@/components/PaperMotion';
import { PaperReveal } from '@/components/PaperReveal';
import { PaperStagger } from '@/components/PaperStagger';
import { PostCard } from '@/components/PostCard';
import { SectionHeading } from '@/components/SectionHeading';
import { StemFestSection } from '@/components/stemfest/StemFestSection';
import { site } from '@/data/site';
import { stemFestPhotos } from '@/data/stemfest';
import { allMembers, publishedEvents, publishedPosts } from '@/libs/Content';

export const dynamic = 'force-dynamic';


const divisionTones: Record<string, 'red' | 'blue' | 'yellow'> = {
  activity: 'red',
  media: 'yellow',
  academic: 'blue',
  it: 'blue',
  engineering: 'red',
  creative: 'blue',
};

/**
 * Club homepage: hero, facts, about, divisions, events, journal, and one invitation.
 * @returns The public landing page.
 */
export default async function HomePage() {
  const t = await getTranslations('LandingPage');
  const [posts, roster, events] = await Promise.all([
    publishedPosts(),
    allMembers(),
    publishedEvents(),
  ]);
  const latest = posts.slice(0, 3);
  const nextEvents = events.filter((event) => event.startsAt >= new Date()).slice(0, 4);

  return (
    <main className="msc-paper-page" data-paper-page>
      <PaperHero
        kicker={t('hero_kicker')}
        title={t('hero_paper_title')}
        titleMark={t('hero_paper_mark')}
        lede={t('hero_lede')}
        join={t('hero_join')}
        joinHref="/join"
        secondary={t('hero_stemfest')}
        secondaryHref="/stemfest"
        members={site.metrics[0].value}
        membersLabel={t('metric_members')}
        divisions={String(site.divisions.length)}
        divisionsLabel={t('hero_divisions_label')}
        photos={stemFestPhotos}
        alts={{
          'project-displays': t('hero_photo_project_displays'),
          esports: t('hero_photo_esports'),
          committee: t('hero_photo_committee'),
          field: t('hero_photo_field'),
        }}
      />
      <PaperReveal>
        <PageBand id="about" hasRule>
          <PaperMotion variant="burst" />
          <section className="msc-about__grid">
            <VStack className="msc-about__art">
              <Sticker art="flask" label={t('about_figure_title')} />
              <Badge label={t('hero_est')} variant="yellow" className="msc-about__stamp" />
            </VStack>
            <VStack gap={4} className="msc-about__copy">
              <HStack gap={2} vAlign="center" hAlign="between" className="msc-about__meta">
                <HStack gap={2} vAlign="center">
                  <span className="msc-eyebrow__dot msc-eyebrow__dot--blue" aria-hidden="true" />
                  <Text type="label" weight="semibold" color="secondary">
                    {t('about_eyebrow')}
                  </Text>
                </HStack>
                <Text
                  type="label"
                  color="secondary"
                  className="msc-section-head__index"
                  aria-hidden="true"
                >
                  01 / 06
                </Text>
              </HStack>
              <Heading level={2} textWrap="balance">
                {t.rich('about_title', {
                  mark: (chunks) => <mark>{chunks}</mark>,
                })}
              </Heading>
              <Text type="large" color="secondary">
                {t('about_body_one')}
              </Text>
              <HStack gap={3} vAlign="center" wrap="wrap">
                <AvatarGroup size="md">
                  {roster.slice(0, 6).map((member) => (
                    <Avatar key={member.id} name={member.name} src={member.imageUrl} />
                  ))}
                </AvatarGroup>
                <Text type="supporting" color="secondary">
                  {t('about_people')}
                </Text>
              </HStack>
            </VStack>
          </section>
        </PageBand>
      </PaperReveal>

      <PaperReveal>
        <PageBand id="divisions" hasRule>
          <SectionHeading
            eyebrow={t('divisions_eyebrow')}
            title={t('divisions_title')}
            lede={t('divisions_lede')}
            tone="red"
            index="02 / 06"
          />
          <PaperStagger itemSelector=".msc-division" className="msc-division-grid">
            {site.divisions.map((division, index) => {
              const tone = divisionTones[division.slug] ?? 'red';
              return (
                <Card
                  key={division.slug}
                  height="100%"
                  padding={4}
                  className={`msc-division msc-division--${tone}`}
                >
                  <VStack gap={3} height="100%">
                    <HStack gap={2} vAlign="center" className="msc-division__meta">
                      <Text
                        type="label"
                        weight="semibold"
                        color="secondary"
                        className="msc-division__index"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </Text>
                    </HStack>
                    <VStack className="msc-division__thumb">
                      <Sticker art={division.art} label={division.name} />
                    </VStack>
                    <Heading level={3} className="msc-division__title">
                      {division.name}
                    </Heading>
                    <Text color="secondary" className="msc-division__body">
                      {t(`division_${division.slug}_body`)}
                    </Text>
                    <VStack className="msc-division__lead" gap={0}>
                      <Text type="supporting" color="secondary">
                        {t('division_led_by')} <strong>{division.lead.name}</strong>
                      </Text>
                    </VStack>
                  </VStack>
                </Card>
              );
            })}
            <Card className="msc-division msc-division--cta" padding={4} height="100%">
              <VStack gap={3} height="100%">
                <Text type="label" weight="semibold" color="inherit" className="msc-cta__kicker">
                  {t('divisions_cta_label')}
                </Text>
                <VStack className="msc-cta__thumb">
                  <Sticker art="calendar" label={t('divisions_cta_figure')} />
                </VStack>
                <Heading level={3} className="msc-division__title">
                  {t('divisions_cta_title')}
                </Heading>
                <Text color="inherit" className="msc-cta__body">
                  {t('divisions_cta_body')}
                </Text>
                <Button
                  label={t('divisions_cta_action')}
                  variant="primary"
                  size="sm"
                  href="/events"
                  className="msc-cta__action"
                />
              </VStack>
            </Card>
          </PaperStagger>
        </PageBand>
      </PaperReveal>

      <PaperReveal>
        <PageBand id="events" hasRule tone="yellow">
          <PaperMotion variant="ribbon" />
          <SectionHeading
            eyebrow={t('events_eyebrow')}
            title={t('events_title')}
            lede={t('events_lede')}
            tone="ink"
            index="03 / 06"
            action={<Button label={t('events_cta')} variant="secondary" href="/events" />}
          />
          <section className="msc-events__grid">
            <EventList
              events={nextEvents}
              emptyLabel={t('events_empty')}
              nextLabel={t('events_next_label')}
            />
            <EventsCalendar events={events} hasUpcomingList={false} />
          </section>
        </PageBand>
      </PaperReveal>

      <PaperReveal>
        <PageBand id="stemfest" hasRule>
          <PaperMotion variant="ribbon" />
          <SectionHeading
            eyebrow={t('stemfest_eyebrow')}
            title={t('stemfest_title')}
            lede={t('stemfest_lede')}
            tone="red"
            index="04 / 06"
            action={<Button label={t('stemfest_cta')} variant="secondary" href="/stemfest" />}
          />
          <StemFestSection />
        </PageBand>
      </PaperReveal>

      <PaperReveal>
        <PageBand id="journal">
          <PaperMotion variant="burst" />
          <SectionHeading
            eyebrow={t('journal_eyebrow')}
            title={t('journal_title')}
            lede={t('journal_lede')}
            tone="blue"
            index="05 / 06"
            action={<Button label={t('journal_cta')} variant="ghost" href="/journal" />}
          />
          {latest.length === 0 ? (
            <Text className="msc-empty__body" color="secondary">
              {t('journal_empty')}
            </Text>
          ) : (
            <PaperStagger
              itemSelector=".msc-post"
              className={
                latest.length === 2 ? 'msc-journal-grid msc-journal-grid--two' : 'msc-journal-grid'
              }
            >
              {latest.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  readLabel={t('read_article')}
                  tagsLabel={t('journal_lede')}
                />
              ))}
            </PaperStagger>
          )}
        </PageBand>
      </PaperReveal>

      <PaperReveal>
        <PageBand hasRule>
          <JoinCallout
            eyebrow={t('callout_eyebrow')}
            title={t('callout_title')}
            lede={t('callout_lede')}
            label={t('callout_cta')}
            href="/join"
          />
        </PageBand>
      </PaperReveal>
    </main>
  );
}
