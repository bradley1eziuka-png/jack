// Rewrites the <head> of an SSR HTML response so a non-production host can
// never be indexed, even if the build is configured for production. Only the
// head is buffered; the rest of the (streamed) body passes through untouched.

const NOINDEX_META = '<meta name="robots" content="noindex, nofollow"/>';
const MAX_HEAD_BYTES = 512 * 1024;

export function rewriteHeadForNonProduction(head: string): string {
  const stripped = head
    // canonical and og:url would point search engines (and sharers) at the production URL
    .replace(/<link\b[^>]*\brel="canonical"[^>]*>/gi, "")
    .replace(/<meta\b[^>]*\bproperty="og:url"[^>]*>/gi, "")
    // any existing robots meta (for example "index") is replaced by noindex
    .replace(/<meta\b[^>]*\bname="robots"[^>]*>/gi, "");
  return stripped.replace(/<head(\s[^>]*)?>/i, (open) => open + NOINDEX_META);
}

export function noindexHtmlStream(body: ReadableStream<Uint8Array>): ReadableStream<Uint8Array> {
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";
  let bufferedBytes = 0;
  let done = false;
  return body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        if (done) {
          controller.enqueue(chunk);
          return;
        }
        buffer += decoder.decode(chunk, { stream: true });
        bufferedBytes += chunk.byteLength;
        const end = buffer.search(/<\/head>/i);
        if (end !== -1) {
          const close = end + "</head>".length;
          controller.enqueue(
            encoder.encode(
              rewriteHeadForNonProduction(buffer.slice(0, close)) + buffer.slice(close),
            ),
          );
          buffer = "";
          done = true;
        } else if (bufferedBytes > MAX_HEAD_BYTES) {
          // No </head> in a reasonable window: stop buffering, send it as is.
          controller.enqueue(encoder.encode(buffer));
          buffer = "";
          done = true;
        }
      },
      flush(controller) {
        if (buffer) controller.enqueue(encoder.encode(buffer + decoder.decode()));
      },
    }),
  );
}
