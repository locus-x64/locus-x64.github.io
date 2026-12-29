/**
 * External posts — articles written for an employer/vendor blog. Rendered as
 * cards in the "On the BlueRock blog" section of the Blog page; each card
 * opens the original post in a new tab. Ordered newest first.
 */

export interface ExternalPost {
  title: string
  excerpt: string
  /** ISO date (yyyy-mm-dd) */
  date: string
  url: string
  /** Publisher domain shown on the card */
  site: string
  /** Minutes, when the original page states one */
  readingTime?: number
  tags: string[]
}

export const EXTERNAL_POSTS: ExternalPost[] = [
  {
    title: 'AWS MCP Server RCE: exec() Denylist Bypass via getattr()',
    excerpt:
      "AWS's aws-diagram-mcp-server wraps Python's exec() behind an eight-pattern string denylist, with os, __builtins__ and urlretrieve pre-loaded into the namespace. One line of reflection — getattr(os, 'system')('cmd') — bypasses the scanner for full RCE. Reported via HackerOne #3557138; AWS patched and deprecated the server.",
    date: '2026-04-21',
    url: 'https://www.bluerock.io/post/aws-mcp-server-rce-exec-bypass-hackerone-3557138',
    site: 'bluerock.io',
    readingTime: 9,
    tags: ['Agentic Security', 'MCP', 'RCE'],
  },
  {
    title: "CVE-2025-68472: Inside MindsDB's File Upload Path Traversal",
    excerpt:
      "MindsDB's file ingestion API joins a user-controlled filename into a temp path with os.path.join — but an absolute path silently discards the prefix, giving an unauthenticated attacker arbitrary file read and removal on the server.",
    date: '2026-02-18',
    url: 'https://www.bluerock.io/post/cve-2025-68472-mindsdb-file-upload-path-traversal',
    site: 'bluerock.io',
    readingTime: 5,
    tags: ['Agentic Security', 'Path Traversal', 'CVE'],
  },
  {
    title: 'CVE-2025-61765: BlueRock Discovers Critical RCE in Socket.IO Ecosystem',
    excerpt:
      "python-socketio's client managers blindly unpickle every message from the shared message broker. Anyone who can publish to the channel — via a compromised edge service or a misconfigured broker — gets arbitrary code execution on every subscribed server.",
    date: '2025-11-12',
    url: 'https://www.bluerock.io/post/cve-2025-61765-bluerock-discovers-critical-rce-in-socket-io-ecosystem',
    site: 'bluerock.io',
    tags: ['Deserialization', 'RCE', 'CVE'],
  },
]
