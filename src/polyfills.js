// gray-matter expects Node's Buffer; provide it in the browser.
// Imported FIRST in main.jsx so it runs before any content parsing.
import { Buffer } from 'buffer'

globalThis.Buffer = globalThis.Buffer || Buffer
