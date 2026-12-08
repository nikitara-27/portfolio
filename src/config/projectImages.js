import { sized } from '../lib/images'
import luce720 from '../assets/images/luce-mockup-720.webp'
import luce1200 from '../assets/images/luce-mockup-1200.webp'
import homeward720 from '../assets/images/homeward-mockup-720.webp'
import homeward1200 from '../assets/images/homeward-mockup-1200.webp'
import bhacks720 from '../assets/images/bhacks-mockup-720.webp'
import bhacks1200 from '../assets/images/bhacks-mockup-1200.webp'
import luce240 from '../assets/images/luce-mockup-240.webp'
import luce560 from '../assets/images/luce-mockup-560.webp'
import homeward240 from '../assets/images/homeward-mockup-240.webp'
import homeward560 from '../assets/images/homeward-mockup-560.webp'
import bhacks240 from '../assets/images/bhacks-mockup-240.webp'
import bhacks560 from '../assets/images/bhacks-mockup-560.webp'

// Project cover mockups for the landing cards and the "Next project" link,
// sized for the screen (made by scripts/make-image-sizes.py from the full-size
// mockups in src/assets/images). The originals are up to 6000px wide: never
// show them directly.
export const LUCE_MOCKUP = sized([luce720, 720], [luce1200, 1200])
export const HOMEWARD_MOCKUP = sized([homeward720, 720], [homeward1200, 1200])
export const BHACKS_MOCKUP = sized([bhacks720, 720], [bhacks1200, 1200])

// The "Next project" cover: 280 x 175 on desktop, 112 x 80 on phones.
export const LUCE_NEXT = sized([luce240, 240], [luce560, 560])
export const HOMEWARD_NEXT = sized([homeward240, 240], [homeward560, 560])
export const BHACKS_NEXT = sized([bhacks240, 240], [bhacks560, 560])

// Card covers: full width on phones, 2 per row from 768px (~42vw), 602px max.
export const CARD_SIZES = '(max-width: 767px) 100vw, (max-width: 1488px) 42vw, 602px'
