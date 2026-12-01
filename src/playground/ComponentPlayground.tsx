import { useEffect, useState } from 'react'
import {
  Accordion,
  Button,
  ButtonGroup,
  Calendar,
  Card,
  Dialog,
  Footer,
  Header,
  Notification,
  Pagination,
  Tabs,
  Tag,
} from '../components'
import { FormShipping } from '../patterns/forms/FormPatterns'
import './playground.css'

type ThemeMode = 'sds-light' | 'sds-dark'

/** Copy + structure from Figma Component Playground (`522:12151`). */
const accordionItems = [
  {
    title: 'What are the terms and conditions for purchasing online orders?',
    content:
      'Experience seamless international delivery with us. When you shop on our website, you are bound by our terms, covering payment processing, shipping durations, and return guidelines. Kindly familiarize yourself with our comprehensive terms to ensure a smooth ordering process.',
  },
  {
    title: 'What are your opening hours?',
    content:
      'Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list.',
  },
  {
    title: 'How fast do you ship products?',
    content:
      'Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list.',
  },
  {
    title: 'Can I cancel my order once it has been placed?',
    content:
      'Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list.',
  },
]

const tabItems = [
  { label: 'Red', panel: 'Red panel.' },
  { label: 'Blue', panel: 'Blue panel.' },
  { label: 'Green', panel: 'Green panel.' },
  { label: 'Yellow', panel: 'Yellow panel.' },
  { label: 'Pink', panel: 'Pink panel.' },
  { label: 'Slate', panel: 'Slate panel.' },
]

const footerColumns = [
  {
    title: 'Use cases',
    links: [
      'UI design',
      'UX design',
      'Wireframing',
      'Diagramming',
      'Brainstorming',
      'Online whiteboard',
      'Team collaboration',
    ],
  },
  {
    title: 'Explore',
    links: [
      'Design',
      'Prototyping',
      'Development features',
      'Design systems',
      'Collaboration features',
      'Design process',
      'FigJam',
    ],
  },
  {
    title: 'Resources',
    links: [
      'Blog',
      'Best practices',
      'Colors',
      'Color wheel',
      'Support',
      'Developers',
      'Resource library',
    ],
  },
]

function readInitialTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'sds-light'
  const attr = document.documentElement.getAttribute('data-theme')
  return attr === 'sds-dark' ? 'sds-dark' : 'sds-light'
}

function PlaygroundSingleCalendar() {
  const [month, setMonth] = useState(() => new Date(2025, 8, 1))
  const [value, setValue] = useState<Date | null>(() => new Date(2025, 8, 15))
  return (
    <Calendar
      month={month}
      value={value}
      rangeEnd={null}
      onMonthChange={setMonth}
      onSelect={setValue}
    />
  )
}

function PlaygroundRangeCalendar() {
  const [month, setMonth] = useState(() => new Date(2025, 8, 1))
  const [value, setValue] = useState<Date | null>(() => new Date(2025, 8, 9))
  const [rangeEnd, setRangeEnd] = useState<Date | null>(() => new Date(2025, 8, 13))

  function handleSelect(date: Date) {
    if (!value || rangeEnd) {
      setValue(date)
      setRangeEnd(null)
      return
    }
    setRangeEnd(date)
  }

  return (
    <Calendar
      month={month}
      value={value}
      rangeEnd={rangeEnd}
      onMonthChange={setMonth}
      onSelect={handleSelect}
    />
  )
}

/** Standalone page from Figma Component Playground, stacked vertically. */
export function ComponentPlayground() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme)
  const [page, setPage] = useState(1)
  const [dialogOpen, setDialogOpen] = useState(true)
  const [notificationVisible, setNotificationVisible] = useState(true)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const isDark = theme === 'sds-dark'

  return (
    <div className="sds-playground">
      <div className="sds-playground__toolbar">
        <p className="sds-playground__toolbar-label">Component Playground</p>
        <div className="sds-playground__theme-switch" role="group" aria-label="Color theme">
          <Button
            type="button"
            size="small"
            variant={!isDark ? 'neutral' : 'subtle'}
            aria-pressed={!isDark}
            onClick={() => setTheme('sds-light')}
          >
            Light
          </Button>
          <Button
            type="button"
            size="small"
            variant={isDark ? 'neutral' : 'subtle'}
            aria-pressed={isDark}
            onClick={() => setTheme('sds-dark')}
          >
            Dark
          </Button>
        </div>
      </div>

      <div className="sds-playground__stack">
        <section className="sds-playground__section" aria-label="Header">
          <Header
            brand="Simple DS"
            navItems={['Products', 'Solutions', 'Community', 'Resources', 'Pricing', 'Contact', 'Link']}
            signInLabel="Sign in"
            signUpLabel="Register"
          />
        </section>

        {notificationVisible ? (
          <section className="sds-playground__section" aria-label="Notification">
            <Notification
              variant="alert"
              title="Components are low in stock"
              body="Hurry! Stock is running low on our website for Figma components. Don't miss out on getting your hands on these popular items before they sell out. Shop now to secure your favorite Figma components before they're gone. Grab them while you still can!"
              buttonLabel="Browse components"
              onDismiss={() => setNotificationVisible(false)}
            />
          </section>
        ) : null}

        <section className="sds-playground__section" aria-label="Tags">
          <div className="sds-playground__tag-row">
            <Tag label="Tag" scheme="neutral" removable />
            <Tag label="Tag" scheme="danger" removable />
            <Tag label="Tag" scheme="positive" removable />
            <Tag label="Tag" scheme="warning" removable />
            <Tag label="Tag" scheme="brand" removable />
          </div>
        </section>

        <section className="sds-playground__section" aria-label="Tabs">
          <Tabs items={tabItems} defaultSelectedIndex={0} />
        </section>

        <section className="sds-playground__section sds-playground__section--dialog" aria-label="Dialog">
          <div className="sds-playground__dialog-stage">
            {!dialogOpen ? (
              <Button label="Open dialog" onClick={() => setDialogOpen(true)} />
            ) : null}
            <Dialog
              open={dialogOpen}
              contained
              title="Would you like to upgrade?"
              onClose={() => setDialogOpen(false)}
            >
              <p className="sds-playground__dialog-body">
                We just released version 3.0 of the Simple Design System, would you like to update?
                If you’d prefer to wait, automatic updates are scheduled for 23:00 on the last
                Wednesday of every month.
              </p>
              <ButtonGroup align="end">
                <Button
                  variant="neutral"
                  label="View planned updates"
                  onClick={() => setDialogOpen(false)}
                />
                <Button
                  variant="primary"
                  label="Update to version 2.0"
                  onClick={() => setDialogOpen(false)}
                />
              </ButtonGroup>
            </Dialog>
          </div>
        </section>

        <section className="sds-playground__section" aria-label="Accordion">
          <Accordion items={accordionItems} defaultOpenIndexes={[0]} />
        </section>

        <section className="sds-playground__section" aria-label="Form Shipping">
          <FormShipping
            title="Shipping information"
            description="We ship within 2 working days"
            nameLabel="Full Name"
            locationLabel="Location"
            noteLabel="Delivery note"
            termsLabel="I accept the terms"
            submitLabel="Save shipping information"
          />
        </section>

        <section className="sds-playground__section" aria-label="Card">
          <Card
            assetType="icon"
            variant="stroke"
            direction="horizontal"
            iconTrue
            iconName="Star"
            showButton
            heading="Introducing the redesigned Figma"
            body="Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story."
            buttonLabel="Read this article"
            secondaryButtonLabel="Button"
          />
        </section>

        <section className="sds-playground__section" aria-label="Pagination">
          <Pagination current={page} total={68} onChange={setPage} />
        </section>

        <section className="sds-playground__section" aria-label="Calendar single day">
          <p className="sds-playground__section-label">Calendar — single day</p>
          <PlaygroundSingleCalendar />
        </section>

        <section className="sds-playground__section" aria-label="Calendar range">
          <p className="sds-playground__section-label">Calendar — range</p>
          <PlaygroundRangeCalendar />
        </section>

        <section className="sds-playground__section" aria-label="Footer">
          <Footer brand="Simple DS" columns={footerColumns} />
        </section>
      </div>
    </div>
  )
}

export default ComponentPlayground
