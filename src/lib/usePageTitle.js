import { useEffect } from 'react'

const SITE_TITLE = 'Jasmitha Garre’s Portfolio'

/** Sets the browser tab title for the current page. */
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Jasmitha Garre` : SITE_TITLE
  }, [title])
}
