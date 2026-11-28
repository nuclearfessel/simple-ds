import { DocsContainer as StorybookDocsContainer } from '@storybook/addon-docs/blocks'
import type { ComponentProps } from 'react'
import { useEffect } from 'react'
import { BackToTop } from './BackToTop'

type DocsContainerProps = ComponentProps<typeof StorybookDocsContainer>

/** Project docs shell: theme + Back to top for MDX and autodocs pages. */
export function DocsContainer(props: DocsContainerProps) {
  const theme = (props.context?.globals?.theme as string) || 'sds-light'

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <>
      <StorybookDocsContainer {...props} />
      <BackToTop />
    </>
  )
}
