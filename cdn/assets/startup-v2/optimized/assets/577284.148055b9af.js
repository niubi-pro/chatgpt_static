//# allFunctionsCalledOnLoad
export const __rspack_esm_ids=[577284];export const __webpack_modules__={gVt6:(function(e,t,r){let n;r.d(t,{a:()=>em,b:()=>ey,c:()=>eb,d:()=>ex,e:()=>ev});var a=r("vBkx"),o=r("Kkz8"),i=r("tB0X");r("SjT6");var s=r("LwKP"),l=r("fo2r"),c=r("PsLZ"),d=r("X1mr"),u=r("sIex"),p=r("ZWS5"),f=r("g5B3"),h=r("ibLK"),g=r("yC2B"),m=r("aPiO"),b=r("icDB"),v=r("pCJ7"),y=r("NYOq");function x(e){let t,r,n,a=(0,i.c)(7),{children:s}=e,[l,d]=(0,c.useState)();a[0]===Symbol.for("react.memo_cache_sentinel")?(t=(e,t)=>{let r=void 0!==t&&t,n={page:e,alongsideBuyer:r};if(d(n),r)return()=>d(e=>e===n?void 0:e)},a[0]=t):t=a[0];let u=t;a[1]!==s||a[2]!==l?(r=(!l||l.alongsideBuyer)&&(0,o.jsx)(y.a,{value:u,children:s}),a[1]=s,a[2]=l,a[3]=r):r=a[3];let p=l?.page;return a[4]!==r||a[5]!==p?(n=(0,o.jsxs)(o.Fragment,{children:[r,p]}),a[4]=r,a[5]=p,a[6]=n):n=a[6],n}var k=`// Classic inline script: install before the streamed Page content can paint.
(() => {
  if (window.__codexPageSsrPaint) {
    return;
  }
  document.documentElement.dataset.pageSsrStyleMode =
    document.head.querySelector("link[data-page-ssr-style]")
      ? "critical"
      : "standard";

  /** @type {number | null} */
  let earliest = null;
  let sheet = false;
  /** @type {string | undefined} */
  let sheetRevision;
  /** @type {number | undefined} */
  let callbackMs;
  const arm = document.documentElement.dataset.pageStartup;
  const directPage =
    arm === "control" ||
    arm === "deferred" ||
    arm === "lite" ||
    arm === "lite_fallback" ||
    arm === "lite_control";
  let sawEntry = false;
  /** @type {"unsupported" | "hidden_at_start" | "observer_error" | "rejected" | undefined} */
  let nativeMiss;
  /** @type {NonNullable<import("./early-paint").PageSsrPaint["coverage"]>["frame_result"]} */
  let frameResult;
  let onlyBodyBlocks = false;
  /** @type {IntersectionObserver | undefined} */
  let frames;
  /** @type {number | undefined} */
  let frameMs;
  let cutoff = Infinity;
  let finished = false;
  /** @type {PerformanceObserver | undefined} */
  let observer;
  /** @type {number | undefined} */
  let timeout;
  /** @type {number | undefined} */
  let drainTimeout;
  /** @type {(value: number | null) => void} */
  let resolveResult = () => {};
  /** @type {Promise<number | null>} */
  const result = new Promise((resolve) => {
    resolveResult = resolve;
  });

  const bodySelector = '[elementtiming="codex-page-ssr-content"]';

  /** @param {Element} root @param {DOMRectReadOnly} [clip] */
  function hasBodyText(root, clip) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    // Inspect only the start of the preview, even for a long or mixed Page.
    for (let i = 0; i < 128; i++) {
      const node = walker.nextNode();
      if (!node) {
        return false;
      }
      const parent = node.parentElement;
      const start = node.nodeValue?.search(/\\S/) ?? -1;
      if (
        start < 0 ||
        !parent?.closest(bodySelector) ||
        (root.matches(bodySelector) && parent.closest(bodySelector) !== root) ||
        parent.closest('[role="status"]')
      ) {
        continue;
      }
      if (!clip || intersectsText(parent, node, start, clip)) {
        return true;
      }
    }
    // An exhausted scan cannot confirm early paint or rule out later text.
    // Preserve the post-hydration opportunity when the result is unknown.
    return walker.nextNode() == null ? false : undefined;
  }

  // A block can intersect the viewport while only its loading label is visible.
  /** @param {Element} parent @param {Node} node @param {number} start @param {DOMRectReadOnly} clip */
  function intersectsText(parent, node, start, clip) {
    if (
      !parent.checkVisibility?.({
        checkOpacity: true,
        checkVisibilityCSS: true,
      })
    ) {
      return false;
    }
    const range = document.createRange();
    range.setStart(node, start);
    range.setEnd(node, start + 1);
    const rect = range.getBoundingClientRect();
    return (
      Math.max(rect.left, clip.left) < Math.min(rect.right, clip.right) &&
      Math.max(rect.top, clip.top) < Math.min(rect.bottom, clip.bottom)
    );
  }

  /** @param {Element} preview */
  function observePreview(preview) {
    if (
      finished ||
      cutoff !== Infinity ||
      preview.hasAttribute("data-page-ssr-slide")
    ) {
      return;
    }
    if (!preview.isConnected) {
      frameResult = "detached";
      return;
    }
    // Element Timing can lose its element after the editor replaces the preview.
    // The renderer marks only nonempty blocks. Retain one bit of evidence when
    // none of those blocks can report a placeholder. Never retain the DOM.
    onlyBodyBlocks =
      !!observer &&
      preview.querySelector(bodySelector) != null &&
      !preview.querySelector(
        \`$\{bodySelector} [role="status"], [role="status"] $\{bodySelector}, $\{bodySelector}[role="status"]\`,
      );
    if (typeof IntersectionObserver === "undefined") {
      frameResult = "unavailable";
      return;
    }
    // One sample after insertion. Entry time belongs to a rendering update,
    // even if JS delays delivery. It is not a browser-reported paint.
    try {
      const insertedAt = performance.now();
      frames = new IntersectionObserver((entries) => {
        frames?.disconnect();
        frames = undefined;
        if (finished) {
          return;
        }
        if (document.visibilityState !== "visible" || !preview.isConnected) {
          frameResult = preview.isConnected ? "hidden" : "detached";
          return;
        }
        const entry = entries.find(
          ({ isIntersecting, time, target, intersectionRect }) =>
            isIntersecting &&
            time < cutoff &&
            intersectionRect.width > 0 &&
            intersectionRect.height > 0 &&
            preview.contains(target) &&
            hasBodyText(target, intersectionRect),
        );
        frameResult = entry ? "intersected" : "unconfirmed";
        if (entry) {
          // A rendering update in progress can have started before insertion.
          frameMs = Math.max(insertedAt, entry.time);
          // Leave the native collector's drain and hydration yield unchanged.
          if (!observer) {
            finish();
          }
        }
      });
      // Observe the text blocks themselves so scroll containers clip each sample.
      const blocks = preview.querySelectorAll(bodySelector);
      frameResult = blocks.length ? "pending" : "no_tag";
      for (let i = 0; i < Math.min(blocks.length, 16); i++) {
        frames.observe(blocks[i]);
      }
    } catch {
      frameResult = "unavailable";
      frames?.disconnect();
      frames = undefined;
    }
  }

  /** @typedef {PerformanceEntry & { element?: Element | null, renderTime?: number, identifier?: string, intersectionRect?: { width: number, height: number } }} PaintEntry */

  /** @param {PaintEntry} entry */
  function visibleRenderTime(entry) {
    const time = entry.renderTime;
    if (
      (entry.identifier === "codex-page-ssr-content" ||
        entry.identifier === "codex-sheet-ssr-content") &&
      typeof time === "number" &&
      Number.isFinite(time) &&
      time > 0 &&
      time < cutoff &&
      (entry.intersectionRect?.width ?? 0) > 0 &&
      (entry.intersectionRect?.height ?? 0) > 0
    ) {
      return time;
    }
  }

  /** @param {Array<PaintEntry>} entries @param {number} [deliveredAt] */
  function collect(entries, deliveredAt) {
    if (finished) {
      return;
    }
    for (const entry of entries) {
      if (entry.identifier === "codex-page-ssr-content") {
        nativeMiss = "rejected";
      }
      const time = visibleRenderTime(entry);
      if (time == null || (earliest != null && time >= earliest)) {
        continue;
      }
      sawEntry = true;
      const isSheet = entry.identifier === "codex-sheet-ssr-content";
      if (
        directPage &&
        !isSheet &&
        !(entry.element ? hasBodyText(entry.element) : onlyBodyBlocks)
      ) {
        continue;
      }
      earliest = time;
      sheet = isSheet;
      // Hydration can detach the grid before the saved read settles. Keep only
      // the revision of a visible cell, never the cell or its contents.
      sheetRevision = isSheet
        ? (entry.element
            ?.closest("[data-sheet-ssr-grid]")
            ?.getAttribute("data-sheet-ssr-grid") ?? undefined)
        : undefined;
      // takeRecords() observes an entry without a callback delivery.
      callbackMs = deliveredAt;
      startDrain();
    }
  }

  function startDrain() {
    if (!finished && drainTimeout === undefined) {
      // Delivery can lag paint. Later signals must not extend this window.
      drainTimeout = window.setTimeout(finish, 100);
    }
  }

  function finish() {
    if (finished) {
      return earliest != null && earliest < cutoff ? earliest : null;
    }
    if (observer) {
      try {
        collect(observer.takeRecords());
      } catch {
        nativeMiss = "observer_error";
      }
    }
    finished = true;
    if (frameResult === "pending") {
      frameResult = "ended";
    }
    frames?.disconnect();
    frames = undefined;
    try {
      observer?.disconnect();
    } catch {
      // Still release the collector's timers, listeners and result.
    }
    observer = undefined;
    window.clearTimeout(timeout);
    window.clearTimeout(drainTimeout);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    window.removeEventListener("pagehide", onPageHide);
    resolveResult(earliest != null && earliest < cutoff ? earliest : null);
    return earliest != null && earliest < cutoff ? earliest : null;
  }

  function onPageHide() {
    cutoff = Math.min(cutoff, performance.now());
    finish();
  }

  function onVisibilityChange() {
    if (document.visibilityState === "hidden") {
      onPageHide();
    }
  }

  window.__codexPageSsrPaint = {
    result,
    get coverage() {
      /** @type {NonNullable<import("./early-paint").PageSsrPaint["coverage"]>["native_result"]} */
      let native_result = nativeMiss ?? "no_entry";
      if (earliest != null && earliest < cutoff) {
        native_result = "native";
      } else if (!finished && observer) {
        native_result = "pending";
      }
      return {
        native_result,
        frame_result:
          frameMs !== undefined && frameMs >= cutoff
            ? "unconfirmed"
            : frameResult,
      };
    },
    get sheet() {
      return sheet;
    },
    get sheetRevision() {
      return earliest != null && earliest < cutoff ? sheetRevision : undefined;
    },
    get timings() {
      return earliest != null && earliest < cutoff
        ? { native_render_ms: earliest, native_callback_ms: callbackMs }
        : undefined;
    },
    ...(directPage && { observePreview, hasBodyText }),
    get frameMs() {
      return frameMs !== undefined && frameMs < cutoff ? frameMs : undefined;
    },
    get pending() {
      return !finished && !!observer && !sawEntry;
    },
    finish() {
      cutoff = Math.min(cutoff, performance.now());
      return finish();
    },
    /** @param {number} atMs */
    seal(atMs) {
      // Match the owner's epoch clock after a fallback's relative-time round trip.
      if (
        finished ||
        !Number.isFinite(atMs) ||
        atMs < 0 ||
        performance.timeOrigin + atMs >
          performance.timeOrigin + performance.now()
      ) {
        return;
      }
      cutoff = Math.min(cutoff, atMs);
      startDrain();
    },
  };

  function start() {
    try {
      if (document.visibilityState === "hidden") {
        nativeMiss = "hidden_at_start";
        finish();
        return;
      }
      if (
        typeof PerformanceObserver !== "undefined" &&
        PerformanceObserver.supportedEntryTypes?.includes("element")
      ) {
        observer = new PerformanceObserver((list) => {
          const deliveredAt = performance.now();
          collect(list.getEntries(), deliveredAt);
        });
        observer.observe({ type: "element", buffered: true });
      } else {
        nativeMiss = "unsupported";
        if (!directPage || typeof IntersectionObserver === "undefined") {
          finish();
          return;
        }
      }
      document.addEventListener("visibilitychange", onVisibilityChange);
      window.addEventListener("pagehide", onPageHide);
      timeout = window.setTimeout(finish, 60_000);
    } catch {
      nativeMiss = "observer_error";
      finish();
    }
  }
  start();
})();
`,_=`// Inlined as raw JavaScript before streamed markup arrives, alongside early-paint-init.js.
// Waiting for the React bundle would delay the first visible cells.
(() => {
  const tag = "codex-sheet-grid";
  if (customElements.get(tag)) {
    return;
  }

  // The Sheet grid and browser entry can arrive in either order.
  /** @type {() => void} */
  let signalGrid = () => {};
  window.__codexInitialSheetGrid = new Promise((resolve) => {
    signalGrid = resolve;
  });

  // Hydration may replace the cover. Keep its one live table only for a
  // replacement in the same scroller with identical source and revision.
  /** @type {WeakMap<Element, ReturnType<typeof project> & {expiry?: number}>} */
  const removed = new WeakMap();
  customElements.define(
    tag,
    class extends HTMLElement {
      connectedCallback() {
        const template = this.previousElementSibling;
        if (!(template instanceof HTMLTemplateElement)) {
          return;
        }
        const source = template.content.querySelector("table");
        const viewport = this.closest("[data-page-ssr-scroll]");
        if (
          !viewport ||
          source?.localName !== "table" ||
          !this.parentElement?.dataset.sheetSsrGrid
        ) {
          return;
        }
        signalGrid();
        const revision = this.parentElement.dataset.sheetSsrGrid;
        const previous = removed.get(viewport);
        if (previous) {
          clearTimeout(previous.expiry);
        }
        removed.delete(viewport);
        const grid =
          previous?.revision === revision && previous.source.isEqualNode(source)
            ? previous
            : project(source, revision);
        const tabs = template.content.querySelector("ul[data-sheet-tabs]");
        this.replaceChildren(grid.table);
        if (tabs) {
          this.append(document.importNode(tabs, true));
        }
        this.style.display = "block";
        this.style.width = grid.width + "px";
        this.style.minHeight = grid.height + "px";
        const fit = () => {
          // A React stream segment is hidden until inserted into the live cover.
          if (!viewport.clientWidth || !viewport.clientHeight) {
            return;
          }
          const region = this.parentElement;
          const bars = region.previousElementSibling?.offsetHeight ?? 0;
          const status = region.nextElementSibling?.offsetHeight ?? 0;
          const footer = tabs ? this.lastElementChild : null;
          if (footer) {
            footer.style.width = viewport.clientWidth + "px";
          }
          grid.fit(
            viewport.clientWidth + viewport.scrollLeft,
            viewport.clientHeight +
              viewport.scrollTop -
              bars -
              status -
              (footer?.offsetHeight ?? 0),
          );
        };
        const observer = new ResizeObserver(fit);
        observer.observe(viewport);
        viewport.addEventListener("scroll", fit, { passive: true });
        fit();
        this.cleanup = () => {
          observer.disconnect();
          viewport.removeEventListener("scroll", fit);
          // React can remove and restore the cover in separate commits.
          if (!viewport.isConnected) {
            return;
          }
          removed.set(viewport, grid);
          grid.expiry = setTimeout(() => {
            if (removed.get(viewport) === grid) {
              removed.delete(viewport);
            }
          }, 500);
        };
      }
      disconnectedCallback() {
        this.cleanup?.();
        this.cleanup = undefined;
      }
    },
  );

  // Match Granola's whole-pixel width of the widest digit. The server has
  // no browser fonts. A single measurement per table avoids drift across
  // columns without waiting for fonts or starting the editor.
  /** @param {HTMLTableElement} source */
  function columnScale(source) {
    const unit = Number(source.dataset.sheetUnit);
    const font = source.dataset.sheetFont;
    if (!font || !unit) {
      return 1;
    }
    try {
      const ctx = new OffscreenCanvas(1, 1).getContext("2d");
      if (!ctx) {
        return 1;
      }
      ctx.font = font;
      let widest = 0;
      for (const digit of "0123456789") {
        widest = Math.max(widest, ctx.measureText(digit).width);
      }
      return widest > 0 ? Math.ceil(widest) / unit : 1;
    } catch {
      // Canvas measurement may be disabled. Keep the worker's estimate.
      return 1;
    }
  }

  /** @param {HTMLTableColElement[]} columns @param {number} scale */
  function columnWidths(columns, scale) {
    let total = 0;
    let edge = 0;
    return columns.map((column, index) => {
      const width = parseFloat(column.style.width);
      if (index === 0) {
        return width; // The row numbers have a fixed gutter.
      }
      total += width;
      const next = Math.round(total * scale);
      const size = next - edge;
      edge = next;
      return size;
    });
  }

  // Source cells are in an inert template, escaped and byte-limited by the
  // snapshot worker. Attach only whole rows/columns intersecting the view.
  /** @param {HTMLTableElement} source @param {string} revision */
  function project(source, revision) {
    const table = document.importNode(source, false);
    const cols = table.appendChild(document.createElement("colgroup"));
    const head = table.createTHead().insertRow();
    const body = table.createTBody();
    const columns = Array.from(source.querySelectorAll("col"));
    const widths = columnWidths(columns, columnScale(source));
    const rows = Array.from(source.tBodies[0].rows);
    // Include the right edge of every merged heading on the first fit.
    const minColumns = Number(source.dataset.sheetMinColumns ?? 2);
    // Styles come from the first occurrence in this inert, server-authored table.
    /** @type {Map<string,string>} */
    const styles = new Map();
    for (const cell of source.querySelectorAll("td[data-s][style]")) {
      const id = cell.getAttribute("data-s");
      const css = cell.getAttribute("style");
      if (id != null && css != null) {
        styles.set(id, css);
      }
    }
    const heights = rows.map((row) => parseFloat(row.style.height));
    /** @type {HTMLTableCellElement[]} */
    const numbers = [];
    let width = 0;
    let height = 20; // Column headers.
    let count = 0;
    let visible = 0;
    let minRows = 1;
    return {
      source,
      revision,
      table,
      width: widths.reduce((sum, size) => sum + size, 0),
      height: heights.reduce((sum, size) => sum + size, height),
      /** @param {number} right @param {number} bottom */
      fit(right, bottom) {
        const from = count;
        while (
          count < columns.length &&
          (width < right || count < minColumns)
        ) {
          const col = document.importNode(columns[count], false);
          col.style.width = widths[count] + "px";
          width += widths[count];
          cols.append(col);
          head.append(source.tHead.rows[0].cells[count].cloneNode(true));
          count++;
        }
        if (count !== from) {
          table.style.width = width + "px";
          for (let r = 0; r < visible; r++) {
            appendCells(body.rows[r], rows[r], from, count, numbers, styles);
          }
        }
        while (
          visible < rows.length &&
          (height < bottom || visible < minRows)
        ) {
          const row = document.importNode(rows[visible], false);
          appendCells(row, rows[visible], 0, count, numbers, styles);
          // Mount all rows in a merge together so its text stays in place.
          minRows = Math.max(minRows, Number(row.dataset.sheetThrough ?? 0));
          body.append(row);
          height += heights[visible++];
        }
        // Batch measurements after mounting. A clipped sign or digit changes the value.
        const overflow = numbers.filter(
          (cell) => cell.scrollWidth > cell.clientWidth,
        );
        numbers.length = 0;
        for (const cell of overflow) {
          cell.removeAttribute("elementtiming");
          cell.textContent = "###";
        }
      },
    };
  }
  /** @param {HTMLTableRowElement} row @param {HTMLTableRowElement} original @param {number} from @param {number} end @param {HTMLTableCellElement[]} numbers @param {Map<string,string>} styles */
  function appendCells(row, original, from, end, numbers, styles) {
    for (let c = from; c < end && row.cells.length < original.cells.length;) {
      const cell = document.importNode(original.cells[row.cells.length], true);
      const style =
        cell.dataset.s == null ? undefined : styles.get(cell.dataset.s);
      if (style) {
        cell.setAttribute("style", style);
      }
      // Only mounted cells need timing markers. Keep them out of the byte budget.
      if (
        c > 0 &&
        !cell.hasAttribute("data-sheet-pending") &&
        cell.textContent?.trim()
      ) {
        cell.setAttribute("elementtiming", "codex-sheet-ssr-content");
      }
      if (cell.hasAttribute("data-numeric")) {
        numbers.push(cell);
      }
      row.append(cell);
      c += cell.colSpan;
    }
  }
})();
`,w=`// Classic inline script: observe only the initial Page's preview boundary.
(() => {
  if (window.__codexPageSsrStream) {
    return;
  }

  /** @type {string | undefined} */
  let key;
  /** @type {HTMLElement | null | undefined} */
  let owner;
  /** @type {Element | undefined} */
  let target;
  /** @type {Element | null | undefined} */
  let preview;
  /** @type {MutationObserver | undefined} */
  let observer;
  /** @type {number | undefined} */
  let timeout;
  /** @type {import("../../metrics/browser-ssr-preview").PreviewOutcome | undefined} */
  let outcome;
  /** @type {import("../../metrics/browser-ssr-preview").StreamArtifactClass | undefined} */
  let artifactClass;
  /** @type {number | undefined} */
  let fragmentParsedMs;
  /** @type {number | undefined} */
  let outcomeObservedMs;
  let excludeTimings = false;
  let reported = false;
  /** @type {((outcome: import("../../metrics/browser-ssr-preview").PreviewOutcome, artifact: import("../../metrics/browser-ssr-preview").StreamArtifactClass) => void) | undefined} */
  let report;

  /** @param {MutationRecord[]} records */
  function collect(records) {
    if (!preview || !owner?.isConnected) {
      return;
    }
    for (const record of records) {
      if (record.target === owner && [...record.addedNodes].includes(preview)) {
        finish(owner.closest("[hidden]") ? "unknown" : "inserted");
        return;
      }
    }
  }

  /** @param {import("../../metrics/browser-ssr-preview").PreviewOutcome} value */
  function finish(value) {
    if (outcome || key === undefined) {
      return;
    }
    outcome = value;
    outcomeObservedMs = performance.now();
    if (preview && (value === "inserted" || value === "already_in_shell")) {
      /** @type {import("./early-paint").PageSsrPaint | undefined} */
      const paint = window.__codexPageSsrPaint;
      paint?.observePreview?.(preview);
    }
    observer?.disconnect();
    observer = undefined;
    owner = undefined;
    target = undefined;
    preview = undefined;
    publish();
  }

  function publish() {
    if (!outcome || !artifactClass) {
      return;
    }
    window.clearTimeout(timeout);
    window.removeEventListener("pagehide", end, true);
    if (!reported && report) {
      reported = true;
      report(outcome, artifactClass);
    }
  }

  function end() {
    if (observer) {
      collect(observer.takeRecords());
    }
    if (artifactClass == null) {
      artifactClass = "unknown";
    }
    finish("unknown");
    publish();
  }

  window.__codexPageSsrStream = {
    get timings() {
      // Empty and interrupted attempts can settle without a fragment.
      if (
        excludeTimings ||
        artifactClass === "non_page" ||
        (fragmentParsedMs === undefined && !outcome)
      ) {
        return undefined;
      }
      return {
        artifact_class: artifactClass ?? "unknown",
        outcome,
        outcome_observed_ms: outcomeObservedMs,
        fragment_parsed_ms: fragmentParsedMs,
        insertion_observed_ms:
          outcome === "inserted" ? outcomeObservedMs : undefined,
        shell_observed_ms:
          outcome === "already_in_shell" ? outcomeObservedMs : undefined,
      };
    },
    subscribe(callback) {
      report = callback;
      publish();
    },
    classify(value) {
      if (artifactClass != null || reported) {
        return;
      }
      artifactClass = value;
      if (value === "non_page") {
        finish("unknown");
      }
      publish();
    },
    mark(script) {
      if (!script || outcome) {
        return;
      }
      const markerKey = script.dataset.pageSsrBoundary;
      const stage = script.dataset.pageSsrStage;
      if (stage === "start") {
        if (key !== undefined) {
          return;
        }
        key = markerKey;
        owner = script.parentElement;
        timeout = window.setTimeout(end, 60_000);
        // Settle before the existing CES transport's normal-phase exit flush.
        window.addEventListener("pagehide", end, true);
        if (artifactClass === "non_page") {
          finish("unknown");
        }
        return;
      }
      if (key === undefined || markerKey !== key) {
        return;
      }
      if (stage === "empty") {
        finish(
          owner?.isConnected && !owner.closest("[hidden]")
            ? "no_preview"
            : "unknown",
        );
        return;
      }
      if (stage === "fallback") {
        const candidate = script.previousElementSibling;
        // Discover this boundary's actual template. React IDs are not a contract.
        if (
          script.parentElement !== owner ||
          candidate?.tagName !== "TEMPLATE" ||
          !candidate.id ||
          document.getElementById(candidate.id) !== candidate
        ) {
          excludeTimings = true;
          finish("unknown");
          return;
        }
        target = candidate;
        return;
      }
      if (stage !== "preview") {
        return;
      }
      preview = script.previousElementSibling;
      if (!preview?.hasAttribute("data-page-ssr-snapshot")) {
        excludeTimings = true;
        finish("unknown");
        return;
      }
      // Only text Pages have a parser timestamp. Sheets and slides share the marker.
      if (
        preview.hasAttribute("data-page-ssr-native") ||
        preview.hasAttribute("data-page-ssr-slide")
      ) {
        excludeTimings = true;
      } else if (fragmentParsedMs === undefined) {
        fragmentParsedMs = performance.now();
      }
      // The Page renderer produced this fragment, even if metadata is unavailable.
      artifactClass = "page";
      if (!target) {
        finish(
          script.parentElement === owner &&
            owner?.isConnected &&
            !owner.closest("[hidden]")
            ? "already_in_shell"
            : "unknown",
        );
        return;
      }
      // An outer stream may still discard this connected, hidden subtree.
      if (!owner?.isConnected || owner.closest("[hidden]")) {
        finish("unknown");
        return;
      }
      const current = document.getElementById(target.id);
      if (current == null) {
        // Absence at this fragment's arrival, not proof of React's later reveal.
        finish("arrived_missing_placeholder");
        return;
      }
      if (current !== target || target.parentElement !== owner) {
        finish("unknown");
        return;
      }
      try {
        observer = new MutationObserver(collect);
        observer.observe(owner, { childList: true });
      } catch {
        finish("unknown");
      }
    },
  };
})();
`;let S=`${w}
${k}`,C=`${S}
${_}`;var I=r("cGnG"),A=r("hEJC"),P=r("kErH"),L=r("esXD"),j=r("YUHX"),E=r("pt8I"),R=r("ECAJ"),M=r("cH1B"),N=r("cX6x"),O=r("YzYj"),D=r("jZDY"),T=r("oHL4"),B=r("Bzmb"),U=r("YGYV"),$=`// Resolve OS appearance before styles paint without a blocking network request.
// Hydration preserves this seed until AppearanceProvider takes over.
/** @param {string} browserThemeCacheKey */
// oxlint-disable-next-line no-unused-vars -- The raw source is called by browser-theme-bootstrap.ts when constructing the inline script.
function initializeBrowserTheme(browserThemeCacheKey) {
  const root = document.documentElement;
  const preference = root.dataset.appearanceMode;
  if (preference === "light" || preference === "dark") {
    root.dataset.theme = preference;
  } else {
    root.dataset.theme = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
      ? "dark"
      : "light";
  }
  try {
    const themes = JSON.parse(
      window.localStorage.getItem(browserThemeCacheKey),
    );
    const mode = themes?.[root.dataset.theme];
    if (
      typeof themes?.css === "string" &&
      (typeof mode === "boolean" ||
        (typeof mode?.preset === "string" &&
          typeof mode.chatGpt === "boolean")) &&
      // The origin-wide cache may belong to a different user or workspace.
      themes.accountId === (root.dataset.themeAccountId ?? null) &&
      themes.userId === (root.dataset.themeUserId ?? null)
    ) {
      document.querySelector("style[data-codex-app-themes]").textContent =
        root.dataset.theme === themes.variant
          ? themes.css
          : (themes.alternateCss ?? themes.css);
      if (typeof mode !== "boolean") {
        root.dataset.appearancePreset = mode.preset;
      }
      root.classList.toggle(
        "chatgpt-theme",
        typeof mode === "boolean" ? mode : mode.chatGpt === true,
      );
    }
  } catch {
    // Unavailable storage or an invalid cache leaves the default palette intact.
  }
}
`;let F=`(() => {${$}
initializeBrowserTheme(${JSON.stringify(U.a)});})();`;var q=r("wY5q"),z=r("YfZW");function H(){let e,t=(0,i.c)(2),r=(0,c.useContext)(a.c);if(null==r)throw Error("Classic route navigation requires a data router");let{router:o}=r;t[0]!==o?(e=e=>{let t;return n=o,t=o.subscribe(e),()=>{t(),n===o&&(n=void 0)}},t[0]=o,t[1]=e):e=t[1];let s=e;return(0,c.useSyncExternalStore)(s,V,V),null}function V(){return null}var G=r("n9hK"),W=r("CCZc"),K=r.p+"assets/page-lite-da14e745c4a8b0f7.js",Z=r("LLCb");function J(e){let t,r,n,s,l,d=(0,i.c)(66),{nonce:u,deferPageRoutes:p,deferDirectPage:f,lite:h}=e,g=(0,c.useContext)(a.d),m=(0,c.useContext)(a.f),b=Z.a();if(f&&g?.matches.some(ee)){let e,t,r,n,i;if(h&&m){let e,t,r,n,i,s,l,c,p,{manifest:f}=m;d[0]===Symbol.for("react.memo_cache_sentinel")?(e={module:K,imports:[]},d[0]=e):e=d[0],d[1]!==f?(t={...f,url:K,entry:e},d[1]=f,d[2]=t):t=d[2],d[3]!==m||d[4]!==t?(r={...m,manifest:t},d[3]=m,d[4]=t,d[5]=r):r=d[5],d[6]===Symbol.for("react.memo_cache_sentinel")?(n=[],d[6]=n):n=d[6],d[7]!==g?(i={...g,matches:n},d[7]=g,d[8]=i):i=d[8];let h=f.entry.module,b=f.url;return d[9]!==g.matches?(s=JSON.stringify(g.matches.map(Q)),d[9]=g.matches,d[10]=s):s=d[10],d[11]!==f.entry.module||d[12]!==f.url||d[13]!==u||d[14]!==s?(l=(0,o.jsx)(a.u,{nonce:u,"data-page-lite-entry":h,"data-page-lite-manifest":b,"data-deferred-direct-page-routes":s}),d[11]=f.entry.module,d[12]=f.url,d[13]=u,d[14]=s,d[15]=l):l=d[15],d[16]!==i||d[17]!==l?(c=(0,o.jsx)(a.d.Provider,{value:i,children:l}),d[16]=i,d[17]=l,d[18]=c):c=d[18],d[19]!==c||d[20]!==r?(p=(0,o.jsx)(a.f,{value:r,children:c}),d[19]=c,d[20]=r,d[21]=p):p=d[21],p}return d[22]===Symbol.for("react.memo_cache_sentinel")?(e=[],d[22]=e):e=d[22],d[23]!==g?(t={...g,matches:e},d[23]=g,d[24]=t):t=d[24],d[25]!==g.matches?(r=JSON.stringify(g.matches.map(X)),d[25]=g.matches,d[26]=r):r=d[26],d[27]!==u||d[28]!==r?(n=(0,o.jsx)(a.u,{nonce:u,"data-deferred-direct-page-routes":r}),d[27]=u,d[28]=r,d[29]=n):n=d[29],d[30]!==t||d[31]!==n?(i=(0,o.jsx)(a.d.Provider,{value:t,children:n}),d[30]=t,d[31]=n,d[32]=i):i=d[32],i}if(p&&g){let e,t,r,n,i,s,l;if(d[33]!==u||d[34]!==g){let o,[s,...l]=g.matches;t=a.d.Provider,d[40]!==s?(o=[s],d[40]=s,d[41]=o):o=d[41],d[42]!==g||d[43]!==o?(i={...g,matches:o},d[42]=g,d[43]=o,d[44]=i):i=d[44],e=a.u,r=u,n=JSON.stringify(l.map(Y)),d[33]=u,d[34]=g,d[35]=e,d[36]=t,d[37]=r,d[38]=n,d[39]=i}else e=d[35],t=d[36],r=d[37],n=d[38],i=d[39];return d[45]!==e||d[46]!==r||d[47]!==n?(s=(0,o.jsx)(e,{nonce:r,"data-deferred-page-routes":n}),d[45]=e,d[46]=r,d[47]=n,d[48]=s):s=d[48],d[49]!==t||d[50]!==i||d[51]!==s?(l=(0,o.jsx)(t,{value:i,children:s}),d[49]=t,d[50]=i,d[51]=s,d[52]=l):l=d[52],l}if(null==g||null==b){let e;return d[53]!==u?(e=(0,o.jsx)(a.u,{nonce:u}),d[53]=u,d[54]=e):e=d[54],e}return d[55]===Symbol.for("react.memo_cache_sentinel")?(t=[],d[55]=t):t=d[55],d[56]!==g?(r={...g,matches:t},d[56]=g,d[57]=r):r=d[57],d[58]!==b?(n=JSON.stringify(b),d[58]=b,d[59]=n):n=d[59],d[60]!==u||d[61]!==n?(s=(0,o.jsx)(a.u,{nonce:u,"data-deferred-home-routes":n}),d[60]=u,d[61]=n,d[62]=s):s=d[62],d[63]!==r||d[64]!==s?(l=(0,o.jsx)(a.d.Provider,{value:r,children:s}),d[63]=r,d[64]=s,d[65]=l):l=d[65],l}function Y(e){let{route:t}=e;return t.id}function X(e){let{route:t}=e;return t.id}function Q(e){let{route:t}=e;return t.id}function ee(e){let{route:t}=e;return"space-page.route"===t.id}var et=r("eAav");let er=`
(() => {
  const envelope = new URLSearchParams(location.hash.slice(1)).get("email_handoff");
  history.replaceState(history.state, "", location.pathname);
  if (envelope && envelope.length <= 6000) {
    window.__emailContinuationEnvelope = envelope;
  }
})();
`;var en=r("OCwh"),ea=r.p+"assets/favicon-48x48.7d42b2e65f.png",eo=r.p+"assets/favicon-180x180.9e0103ce69.png",ei=r.p+"assets/favicon-dark.cdf009c235.svg",es=r.p+"assets/favicon-light.2e21f504de.svg",el=r.p+"assets/favicon.6a33781f61.svg",ec=`(() => {
  const script = document.currentScript;
  if (!(script instanceof HTMLScriptElement)) {
    return;
  }

  window.__codexPageRouteDownloads = new Promise((resolve) => {
    const lite = document.documentElement.dataset.pageStartup === "lite";
    if (lite) {
      const retryText =
        script.dataset.pageLiteRetry ??
        "Something went wrong. Try again to continue";
      // Router's module script reports dependency errors even when the small
      // loader never runs. Ignore unrelated preloads and never reload an edit.
      document.addEventListener(
        "error",
        function onError(event) {
          const marker = event.target;
          if (
            !(marker instanceof HTMLScriptElement) ||
            !marker.hasAttribute("data-page-lite-entry")
          ) {
            return;
          }
          document.removeEventListener("error", onError, true);
          const retry = document.createElement("a");
          retry.href = location.pathname + "?editor=1" + location.hash;
          retry.className = "underline";
          retry.textContent = retryText;
          const notice = document.createElement("div");
          notice.setAttribute("role", "alert");
          notice.className =
            "fixed inset-x-0 top-0 z-50 bg-primary p-3 text-center";
          notice.append(retry);
          document.body.prepend(notice);
        },
        true,
      );
    }
    const streamed = script.hasAttribute("data-page-streamed-downloads");
    const waitForReveal =
      streamed || script.hasAttribute("data-page-reveal-before-downloads");
    /** @type {string[]} */
    let queue = [];
    let unloaded = 0;
    /** @type {"waiting" | "painting" | "released"} */
    let phase = "waiting";
    /** @type {MutationObserver | undefined} */
    let observer;
    /** @type {number | undefined} */
    let timer;

    /** @param {Window["__codexPageRouteRelease"]} [reason] */
    function release(reason = "fallback") {
      if (phase === "released") {
        return;
      }
      phase = "released";
      resolve();
      window.clearTimeout(timer);
      observer?.disconnect();
      if (streamed) {
        delete window.__codexReleaseCachedRoutes;
        window.__codexPageRouteRelease = reason;
        performance.mark?.("page.startup.routes_released");
      }
      const catalog = document.getElementById("page-catalog");
      if (lite || catalog) {
        // Lite has its own loader. Extra hints can starve the catalog.
        catalog?.removeAttribute("media");
        return;
      }
      for (const href of queue) {
        document.head.append(moduleHint(href));
      }
    }

    /** @param {string} href */
    function moduleHint(href) {
      const link = document.createElement("link");
      link.rel = "modulepreload";
      link.nonce = script.nonce;
      link.href = href;
      return link;
    }

    function preloadNext() {
      const href = queue[0];
      if (phase !== "waiting" || !href) {
        return;
      }
      queue.shift();
      const link = moduleHint(href);
      link.fetchPriority = "low";
      link.onload = () => {
        if (!lite && !cached(link)) {
          return;
        }
        if (
          --unloaded === 0 &&
          !document.querySelector("[data-page-ssr-snapshot]")
        ) {
          return release("warm");
        }
        preloadNext();
      };
      document.head.append(link);
    }

    /** @param {Element | null} link */
    function cached(link) {
      const hit =
        link instanceof HTMLLinkElement &&
        performance.getEntriesByName?.(link.href, "resource")[0];
      return hit && "deliveryType" in hit && hit.deliveryType === "cache";
    }

    /** @param {Element} preview */
    function afterPreview(preview) {
      // Cached modules can stall the first frame even before React reveals the Page.
      if (
        phase !== "waiting" ||
        (waitForReveal && preview.closest("[hidden]"))
      ) {
        return;
      }
      if (document.hidden || !window.requestAnimationFrame) {
        release("preview");
        return;
      }
      phase = "painting";
      if (lite) {
        // Tasks posted from the first frame can beat its presentation.
        window.requestAnimationFrame(() =>
          window.requestAnimationFrame(() => afterText(3)),
        );
        return;
      }
      // Resume in a task after rAF. Its callbacks run before paint.
      window.requestAnimationFrame(() =>
        window.setTimeout(() => release("preview"), 0),
      );
    }

    /** @param {number} remaining */
    function afterText(remaining) {
      if (phase === "released") {
        return;
      }
      const paint = window.__codexPageSsrPaint;
      // The native text observer may report a frame later. Empty pages,
      // non-text blocks, and browsers without Element Timing still advance.
      if (
        remaining > 0 &&
        paint?.pending &&
        !paint.timings &&
        !document.hidden
      ) {
        window.requestAnimationFrame(() => afterText(remaining - 1));
      } else {
        release("preview");
      }
    }

    function check() {
      const preview = document.querySelector("[data-page-ssr-snapshot]");
      if (
        preview &&
        !preview.matches("[data-page-ssr-slide], [data-page-ssr-native]")
      ) {
        afterPreview(preview);
        return;
      }
      // A React fallback still has a pending read. An absent boundary doesn't.
      if (
        preview ||
        document.querySelector('script[data-page-ssr-stage="empty"]') ||
        (document.getElementById("client-bootstrap") &&
          !document.querySelector('script[data-page-ssr-stage="start"]'))
      ) {
        release();
      }
    }

    try {
      const { pageRouteDownloads = "[]" } = script.dataset;
      queue = JSON.parse(pageRouteDownloads);
      unloaded = queue.length;
      if (streamed) {
        window.__codexReleaseCachedRoutes = () => release("warm");
        timer = window.setTimeout(() => release("deadline"), 700);
      } else {
        // Native imports and RUM share large scripts. If the stream stalls,
        // let them start after the usual Page read (3 s) and render (0.5 s).
        const cacheCheckMs = 250;
        timer = window.setTimeout(() => {
          if (document.readyState !== "loading") {
            return release();
          }
          timer = window.setTimeout(resolve, 3500 - cacheCheckMs);
          document.addEventListener("readystatechange", () => release(), {
            once: true,
          });
          // Router hints the manifest first. Readers may leave before the
          // app loads, so follow each cache hit with just one public module.
          if (cached(document.head.querySelector("link[rel=modulepreload]"))) {
            preloadNext();
          }
        }, cacheCheckMs);
      }
      observer = new MutationObserver(check);
      observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
      });
      check();
      if (lite) {
        preloadNext();
        preloadNext();
      }
    } catch {
      release();
    }
  });
})();
`,ed=r("wPeI"),eu=r.n(ed),ep=r("ncZO"),ef=r("t7G8");let eh=eu()(function(){return ef.b({light:ep.e(ep.d(void 0,"light"),"light",void 0,!0),dark:ep.e(ep.d(void 0,"dark"),"dark",void 0,!0)})});var eg=r("YK1a");let em=a.mb(eg.a),eb=[e=>{let{request:t,pattern:r}=e,o=n?.state,i=n?.window,s=o?.navigation;if(null==o||null==i||s?.state!=="loading"||"GET"!==t.method||null!=s.formMethod&&"GET"!==s.formMethod||a.A(s.location)===a.A(o.location))return;let l=new URL(a.A(s.location),i.location.href),c=new URL(t.url),u="https://gov.chatgpt-staging.com"===l.origin;if(c.origin!==l.origin||c.pathname!==l.pathname||c.search!==l.search||"https://chatgpt.com"!==l.origin&&!u||i.top!==i.self||function(e,t){if("/rosalind/application"!==e.pathname||e.pathname!==t.pathname||e.hash!==t.hash)return!1;let r=new URLSearchParams(e.search),n=new URLSearchParams(t.search);return r.get("application_type")!==n.get("application_type")&&(r.delete("application_type"),n.delete("application_type"),r.toString()===n.toString())}(o.location,l))return;let p=d.getClientBootstrap(),{dynamic_configs:f}=p.statsigPayload,h=f["3298833837"],g=l.pathname.replace(/\/$/,"").replace(/(?:\/_)?\.data$/,""),m=u||!0===p.isFedrampCompliantWorkspace;if(n?.basename==="/"&&"codex/cloud/settings/policies"===r&&(m||"true"===q.a("_account_is_fedramp"))||/^\/rosalind\/application(?:\/status)?$/.test(g)||z.b(l.pathname,h?.value,l.search,m))return s.historyAction===a.a.Pop?(i.location.replace(l.href),new Promise((e,r)=>{t.signal.addEventListener("abort",()=>r(new DOMException("Navigation aborted","AbortError")),{once:!0})})):(0,a.O)(l.href)}],ev=e=>{let{location:t}=e;return[{title:A.h(t.pathname)?I.a:"ChatGPT"}]};function ey(e){var t,r,n;let u,k,_,w,I,A,P,L,j,U,$,q,z,H,V,K,Y,X,Q,ee,ed,eu,ep,ef,eg,em,eb,ev,ey,ex,ek,ew,eS,eC,eI,eA,eP,eL,ej,eE,eR,eM,eN,eO,eD=(0,i.c)(150),{children:eT}=e,eB=l.y(et.a).value,{pathname:eU}=a._(),{pageRouteDownloads:e$,streamPageRoutes:eF}=eB,eq="lite"===eB.pageStartupArm,[ez]=(0,c.useState)(y.b),eH=Z.a();eD[0]!==eB.themeAccountId||eD[1]!==eB.themeUserId||eD[2]!==eU?(u=null!=eB.themeUserId&&null!=eB.themeAccountId&&/^\/checkout\/(?:openai_llc|openai_ie)\/cs_[A-Za-z0-9_]+\/?$/.test(eU)&&N.d("1883649599")?.value.checkout_loading_perf_enabled===!0,eD[0]=eB.themeAccountId,eD[1]=eB.themeUserId,eD[2]=eU,eD[3]=u):u=eD[3];let eV=u;eD[4]!==eU?(k=B.b(eU),eD[4]=eU,eD[5]=k):k=eD[5];let eG=k;if(eD[6]!==eB.locale||eD[7]!==eq){let e=W.a(eB.locale);_=e?(t=e.locale,eq?{labels:b.c(t)?.messages}:{catalog:m.a[`../locales/${t}.json`]}):{},eD[6]=eB.locale,eD[7]=eq,eD[8]=_}else _=eD[8];let{catalog:eW,labels:eK}=_;eD[9]!==eU?(r=eU,w=/^\/data-export\/download\/?$/i.test(r)?G.a:/^\/email\/continue\/?$/.test(r)?er:/^\/email\/setup\/?$/.test(r)?en.a:null,eD[9]=eU,eD[10]=w):w=eD[10];let eZ=w,eJ=/^\/login\/workspace\/[^/]+\/?$/.test(eU),eY="origin";null!=eZ||eG||eJ?eY="no-referrer":T.a.some(e=>{let{id:t}=e;return eU===`/${t}`})&&(eY="same-origin");let eX=D.a(),eQ=h.a("(prefers-color-scheme: dark)"),e0=el;eX&&(e0=eQ?ei:es),eD[11]!==eB.revealBeforePageDownloads||eD[12]!==eB.scriptNonce||eD[13]!==eK||eD[14]!==e$||eD[15]!==eF?(I=e$&&(0,o.jsx)("script",{nonce:eB.scriptNonce,"data-page-route-downloads":e$,"data-page-lite-retry":eK?.["errorRecovery.retryDescription"],"data-page-reveal-before-downloads":eB.revealBeforePageDownloads||void 0,"data-page-streamed-downloads":eF||void 0,dangerouslySetInnerHTML:{__html:ec}}),eD[11]=eB.revealBeforePageDownloads,eD[12]=eB.scriptNonce,eD[13]=eK,eD[14]=e$,eD[15]=eF,eD[16]=I):I=eD[16];let e1=I,e2=eB.themeClassName??"chatgpt-theme",e5=eB.locale;eD[17]!==eB.locale?(A=g.a(eB.locale),eD[17]=eB.locale,eD[18]=A):A=eD[18];let e4=eB.pageStartupArm,e3=eB.slidesSsrArm,e6=eB.sheetsSsrArm,e8=eB.pageCheckpointHtml?.mode,e7=eB.pageCheckpointHtml?.arm,e9="dark"===eB.appearanceTheme?"dark":"light",te=eB.themePreset??"codex",tt=eB.appearanceTheme,tr=eB.themeAccountId,tn=eB.themeUserId,ta=eB.isIos,to=eB.release,ti=eB.clientRevision;eD[19]===Symbol.for("react.memo_cache_sentinel")?(P=p.a()||void 0,L=v.a(),eD[19]=P,eD[20]=L):(P=eD[19],L=eD[20]);let ts=eB.basename,tl=eB.deployment,tc=eB.webDeployment,td=eB.codexBackendApiUrl,tu=eB.pageLoadId,tp=eB.jsProfilingEnabled||void 0,tf=eB.preservePagePreview||void 0;eD[21]!==eY?(j=(0,o.jsx)("meta",{name:"referrer",content:eY}),eD[21]=eY,eD[22]=j):j=eD[22],eD[23]!==eB.scriptNonce||eD[24]!==eZ?(U=null!=eZ?(0,o.jsx)("script",{nonce:eB.scriptNonce,dangerouslySetInnerHTML:{__html:eZ}}):null,eD[23]=eB.scriptNonce,eD[24]=eZ,eD[25]=U):U=eD[25],eD[26]!==eB.scriptNonce||eD[27]!==eG?($=eG?(0,o.jsx)("script",{nonce:eB.scriptNonce,dangerouslySetInnerHTML:{__html:B.a}}):null,eD[26]=eB.scriptNonce,eD[27]=eG,eD[28]=$):$=eD[28],eD[29]!==eB.scriptNonce?(q=(0,o.jsx)("meta",{property:"csp-nonce",nonce:eB.scriptNonce}),eD[29]=eB.scriptNonce,eD[30]=q):q=eD[30],eD[31]===Symbol.for("react.memo_cache_sentinel")?(z=(0,o.jsx)("meta",{charSet:"UTF-8"}),eD[31]=z):z=eD[31],eD[32]!==eB.scriptNonce||eD[33]!==eB.themeAccountId?(H=null!=eB.themeAccountId&&!d.getClientBootstrap().isBrowserSideChat&&(0,o.jsx)("script",{nonce:eB.scriptNonce,suppressHydrationWarning:!0,children:E.d}),eD[32]=eB.scriptNonce,eD[33]=eB.themeAccountId,eD[34]=H):H=eD[34];let th=eF&&e1;if(eD[35]!==eB.isIos){n=eB.isIos,V=`width=device-width, initial-scale=1${n?", maximum-scale=1":""}, viewport-fit=cover, interactive-widget=resizes-content`,eD[35]=eB.isIos,eD[36]=V}else V=eD[36];eD[37]!==V?(K=(0,o.jsx)("meta",{name:"viewport",content:V}),eD[37]=V,eD[38]=K):K=eD[38],eD[39]===Symbol.for("react.memo_cache_sentinel")?(Y=(0,o.jsx)(a.j,{}),eD[39]=Y):Y=eD[39],eD[40]!==eB.cspOriginConstrainedScriptNonce||eD[41]!==eV?(X=eV?(0,o.jsx)("link",{rel:"preload",as:"script",href:f.a,nonce:d.getClientBootstrap({optional:!0})?.cspOriginConstrainedScriptNonce}):null,eD[40]=eB.cspOriginConstrainedScriptNonce,eD[41]=eV,eD[42]=X):X=eD[42],eD[43]!==eW||eD[44]!==e$?(Q=eW&&(0,o.jsx)("link",{id:"page-catalog",rel:"preload",as:"fetch",href:eW,media:void 0,crossOrigin:"anonymous",fetchPriority:"low"}),eD[43]=eW,eD[44]=e$,eD[45]=Q):Q=eD[45],eD[46]===Symbol.for("react.memo_cache_sentinel")?(ee=(0,o.jsx)("style",{children:"@layer properties, theme, base, components, utilities;"}),eD[46]=ee):ee=eD[46],eD[47]!==eB.scriptNonce?(ed=(0,o.jsx)(a.h,{nonce:eB.scriptNonce}),eD[47]=eB.scriptNonce,eD[48]=ed):ed=eD[48];let tg=!eF&&e1;eD[49]!==eB.appThemesCss?(eu=eB.appThemesCss??eh(),eD[49]=eB.appThemesCss,eD[50]=eu):eu=eD[50],eD[51]!==eu?(ep=(0,o.jsx)("style",{"data-codex-app-themes":"",children:eu}),eD[51]=eu,eD[52]=ep):ep=eD[52],eD[53]!==eB.scriptNonce?(ef=(0,o.jsx)("script",{nonce:eB.scriptNonce,suppressHydrationWarning:!0,children:F}),eD[53]=eB.scriptNonce,eD[54]=ef):ef=eD[54];let tm=e0;eD[55]!==tm?(eg=(0,o.jsx)("link",{rel:"icon",href:tm,type:"image/svg+xml"}),eD[55]=tm,eD[56]=eg):eg=eD[56],null!==eD[57]?(em=(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("link",{rel:"icon",href:ea,type:"image/png",sizes:"48x48"}),(0,o.jsx)("link",{rel:"apple-touch-icon",href:eo,sizes:"180x180"})]}),eD[57]=null,eD[58]=em):em=eD[58],eD[59]!==j||eD[60]!==U||eD[61]!==$||eD[62]!==q||eD[63]!==H||eD[64]!==th||eD[65]!==K||eD[66]!==X||eD[67]!==Q||eD[68]!==ed||eD[69]!==tg||eD[70]!==ep||eD[71]!==ef||eD[72]!==eg||eD[73]!==em?(eb=(0,o.jsxs)("head",{children:[j,U,$,q,z,H,th,K,Y,X,Q,ee,ed,tg,ep,ef,eg,em]}),eD[59]=j,eD[60]=U,eD[61]=$,eD[62]=q,eD[63]=H,eD[64]=th,eD[65]=K,eD[66]=X,eD[67]=Q,eD[68]=ed,eD[69]=tg,eD[70]=ep,eD[71]=ef,eD[72]=eg,eD[73]=em,eD[74]=eb):eb=eD[74],eD[75]===Symbol.for("react.memo_cache_sentinel")?(ev=d.getClientBootstrap().isBrowserSideChat||void 0,eD[75]=ev):ev=eD[75];let tb=eB.mobileWebHandoffEnabled??void 0;eD[76]!==eB.mobileWebHandoffEnabled?(ey=eB.mobileWebHandoffEnabled?d.getClientBootstrap().auth.provider:void 0,eD[76]=eB.mobileWebHandoffEnabled,eD[77]=ey):ey=eD[77],eD[78]===Symbol.for("react.memo_cache_sentinel")?(ex=(0,o.jsx)("span",{"data-radix-focus-start":"",style:{display:"contents"}}),eD[78]=ex):ex=eD[78],eD[79]!==eB.scriptNonce||eD[80]!==eB.sheetsSsrArm||eD[81]!==eU?(ek=eU.startsWith("/space/")?(0,o.jsx)("script",{nonce:eB.scriptNonce,dangerouslySetInnerHTML:{__html:"on"===eB.sheetsSsrArm?C:S}}):null,eD[79]=eB.scriptNonce,eD[80]=eB.sheetsSsrArm,eD[81]=eU,eD[82]=ek):ek=eD[82],eD[83]===Symbol.for("react.memo_cache_sentinel")?(ew={__html:s.a},eD[83]=ew):ew=eD[83],eD[84]!==eB.scriptNonce?(eS=(0,o.jsx)("script",{nonce:eB.scriptNonce,dangerouslySetInnerHTML:ew}),eD[84]=eB.scriptNonce,eD[85]=eS):eS=eD[85],eD[86]!==eB.scriptNonce||eD[87]!==eU?(eC="/invite"===eU||"/invite/"===eU?(0,o.jsx)("script",{nonce:eB.scriptNonce,dangerouslySetInnerHTML:{__html:M.a}}):null,eD[86]=eB.scriptNonce,eD[87]=eU,eD[88]=eC):eC=eD[88],eD[89]!==eB.mobileWebHandoffEnabled||eD[90]!==eB.scriptNonce?(eI=null==eB.mobileWebHandoffEnabled?null:(0,o.jsx)("script",{nonce:eB.scriptNonce,dangerouslySetInnerHTML:{__html:R.a}}),eD[89]=eB.mobileWebHandoffEnabled,eD[90]=eB.scriptNonce,eD[91]=eI):eI=eD[91],eD[92]!==eH||eD[93]!==eB.scriptNonce?(eA=eH&&(0,o.jsx)("script",{nonce:eB.scriptNonce,suppressHydrationWarning:!0,children:""}),eD[92]=eH,eD[93]=eB.scriptNonce,eD[94]=eA):eA=eD[94],eD[95]!==eT||eD[96]!==ez?(eP=ez?(0,o.jsx)(x,{children:eT}):eT,eD[95]=eT,eD[96]=ez,eD[97]=eP):eP=eD[97],eD[98]!==eP?(eL=(0,o.jsx)("div",{id:"root",children:eP}),eD[98]=eP,eD[99]=eL):eL=eD[99],eD[100]!==eB.scriptNonce||eD[101]!==eL?(ej=(0,o.jsx)(O.a,{value:eB.scriptNonce,children:eL}),eD[100]=eB.scriptNonce,eD[101]=eL,eD[102]=ej):ej=eD[102],eD[103]!==eB.clientBootstrapJson?(eE={__html:eB.clientBootstrapJson},eD[103]=eB.clientBootstrapJson,eD[104]=eE):eE=eD[104],eD[105]!==eB.scriptNonce||eD[106]!==eE?(eR=(0,o.jsx)("script",{id:"client-bootstrap",nonce:eB.scriptNonce,type:"application/json",dangerouslySetInnerHTML:eE}),eD[105]=eB.scriptNonce,eD[106]=eE,eD[107]=eR):eR=eD[107];let tv=null!=e$;return eD[108]!==eB.deferDirectPage||eD[109]!==eB.scriptNonce||eD[110]!==eq||eD[111]!==tv?(eM=(0,o.jsx)(J,{nonce:eB.scriptNonce,deferDirectPage:eB.deferDirectPage,lite:eq,deferPageRoutes:tv}),eD[108]=eB.deferDirectPage,eD[109]=eB.scriptNonce,eD[110]=eq,eD[111]=tv,eD[112]=eM):eM=eD[112],eD[113]!==tb||eD[114]!==ey||eD[115]!==ek||eD[116]!==eS||eD[117]!==eC||eD[118]!==eI||eD[119]!==eA||eD[120]!==ej||eD[121]!==eR||eD[122]!==eM?(eN=(0,o.jsxs)("body",{ref:e_,"data-browser-side-chat":ev,"data-mobile-web-handoff-enabled":tb,"data-mobile-web-handoff-provider":ey,children:[ex,ek,eS,eC,eI,eA,ej,eR,eM]}),eD[113]=tb,eD[114]=ey,eD[115]=ek,eD[116]=eS,eD[117]=eC,eD[118]=eI,eD[119]=eA,eD[120]=ej,eD[121]=eR,eD[122]=eM,eD[123]=eN):eN=eD[123],eD[124]!==eB.appearanceTheme||eD[125]!==eB.basename||eD[126]!==eB.clientRevision||eD[127]!==eB.codexBackendApiUrl||eD[128]!==eB.deployment||eD[129]!==eB.isIos||eD[130]!==eB.locale||eD[131]!==eB.pageLoadId||eD[132]!==eB.pageStartupArm||eD[133]!==eB.release||eD[134]!==eB.sheetsSsrArm||eD[135]!==eB.slidesSsrArm||eD[136]!==eB.themeAccountId||eD[137]!==eB.themeUserId||eD[138]!==eB.webDeployment||eD[139]!==e8||eD[140]!==e7||eD[141]!==e9||eD[142]!==te||eD[143]!==tp||eD[144]!==tf||eD[145]!==eb||eD[146]!==e2||eD[147]!==eN||eD[148]!==A?(eO=(0,o.jsxs)("html",{className:e2,lang:e5,dir:A,"data-page-startup":e4,"data-slides-ssr-arm":e3,"data-sheets-ssr-arm":e6,"data-page-checkpoint-html-mode":e8,"data-page-checkpoint-html-arm":e7,"data-theme":e9,"data-appearance-preset":te,"data-appearance-mode":tt,"data-theme-account-id":tr,"data-theme-user-id":tn,"data-ios":ta,"data-build":to,"data-client-build-revision":ti,"data-icon-sprite-url":P,"data-codex-cli-version":L,"data-router-basename":ts,"data-deployment":tl,"data-web-deployment":tc,"data-codex-backend-api-url":td,"data-page-load-id":tu,"data-jsp":tp,"data-page-ssr-preserve-preview":tf,"data-codex-window-type":"browser","data-window-type":"browser","data-codex-pricing-overlay-ready":"1",suppressHydrationWarning:!0,children:[eb,eN]}),eD[124]=eB.appearanceTheme,eD[125]=eB.basename,eD[126]=eB.clientRevision,eD[127]=eB.codexBackendApiUrl,eD[128]=eB.deployment,eD[129]=eB.isIos,eD[130]=eB.locale,eD[131]=eB.pageLoadId,eD[132]=eB.pageStartupArm,eD[133]=eB.release,eD[134]=eB.sheetsSsrArm,eD[135]=eB.slidesSsrArm,eD[136]=eB.themeAccountId,eD[137]=eB.themeUserId,eD[138]=eB.webDeployment,eD[139]=e8,eD[140]=e7,eD[141]=e9,eD[142]=te,eD[143]=tp,eD[144]=tf,eD[145]=eb,eD[146]=e2,eD[147]=eN,eD[148]=A,eD[149]=eO):eO=eD[149],eO}var ex=a.lb(function(){let e,t,r,n,s,l,d,p=(0,i.c)(13),{key:f}=a._(),h=a.ab();p[0]!==h?(e=h.some(ek),p[0]=h,p[1]=e):e=p[1];let g=e,m=(0,c.useContext)(u.b),b=(0,c.useContext)(a.c)?.router;return p[2]!==b?(t=()=>b&&L.e(b,void 0,!0),r=[b],p[2]=b,p[3]=t,p[4]=r):(t=p[3],r=p[4]),(0,c.useLayoutEffect)(t,r),p[5]!==m?(n=()=>{m?.getInput()},p[5]=m,p[6]=n):n=p[6],p[7]!==m||p[8]!==f?(s=[m,f],p[7]=m,p[8]=f,p[9]=s):s=p[9],(0,c.useLayoutEffect)(n,s),p[10]===Symbol.for("react.memo_cache_sentinel")?(l=(0,o.jsx)(H,{}),p[10]=l):l=p[10],p[11]!==g?(d=(0,o.jsxs)(j.b,{value:!0,children:[l,g?(0,o.jsx)(a.n,{}):(0,o.jsx)(P.i,{children:(0,o.jsx)(a.n,{})})]}),p[11]=g,p[12]=d):d=p[12],d});function ek(e){let{handle:t}=e;return"object"==typeof t&&null!=t&&"providesRouteInteraction"in t&&!0===t.providesRouteInteraction}function e_(e){if(null==e)return;let t=window.visualViewport,r=()=>{e.toggleAttribute("data-contain-pane-overscroll",(t?.scale??1)<=1)};return r(),t?.addEventListener("resize",r),()=>t?.removeEventListener("resize",r)}}),Lmfn:(function(){}),BpVu:(function(e,t){t.a={ghostSecondaryPillBackground:"mV3Y7oR5",accent:"uZ0SiiuW",conversationAccent:"UvCyDGDc",accentSubtle:"jm2vVC2d",limitedOutline:"_z1HTx9C",surfaceTint:"pscqPof_"}}),F2qa:(function(e,t,r){e.exports=r.p+"assets/fallen-pet.6711e7a4c7.avif"}),y7gX:(function(e,t,r){var n=r("Kkz8");r("PsLZ"),t.a=e=>(0,n.jsxs)("svg",{width:24,height:24,viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e,children:[(0,n.jsx)("path",{opacity:.3,d:"M18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18C15.3137 18 18 15.3137 18 12ZM20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12Z",fill:"currentColor"}),(0,n.jsx)("path",{d:"M12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12H6C6 15.3137 8.68629 18 12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6V4Z",fill:"currentColor"})]})}),fLln:(function(e,t,r){var n=r("Kkz8"),a=r("PsLZ");let o=(0,a.createContext)(null),i="u"<typeof window?a.useEffect:a.useLayoutEffect;function s(){return(0,a.useContext)(o)}function l(e){return!function(e){let{active:t=!0,name:r,description:n,startTime:o,metadata:l}=e,c=s(),d=(0,a.useRef)(l),u=(0,a.useRef)(null);i(()=>{d.current=l},[l]),i(()=>{if(!t||!c?.interactionId||!c.tracer.isActive(c.interactionId))return;let{tracer:e,interactionId:a,sectionPath:i}=c,s=e.addHold(a,{name:r,description:n,startTime:o,metadata:d.current,sectionPath:i});return u.current={tracer:e,interactionId:a,holdId:s},()=>{u.current=null,e.releaseHold(a,s)}},[c,t,r,n,o]),i(()=>{let e=u.current;e&&l&&e.tracer.isActive(e.interactionId)&&e.tracer.addMetadata(e,l)},[l])}(e),null}r.d(t,{},{a:function(e){let{name:t,children:r}=e,i=s(),l=(0,a.useMemo)(()=>i?{...i,sectionPath:[...i.sectionPath,t]}:null,[i,t]);return(0,n.jsx)(o.Provider,{value:l,children:r})},b:l,c:function(e){let{name:t,active:r}=e,n=s(),o=(0,a.useRef)(null);return i(()=>{let e=n?.interactionId;if(!e)return;if((o.current?.id!==e||o.current.tracer!==n.tracer)&&(o.current={tracer:n.tracer,id:e,settled:!1}),!r){o.current.settled=!0;return}if(o.current.settled||!n.tracer.isActive(e))return;let a=n.tracer.addHold(e,{name:t,sectionPath:n.sectionPath});return()=>{n.tracer.releaseHold(e,a)}},[n,t,r]),null},d:function(e){let{tracer:t,interactionId:r,children:i}=e,l=s(),c=(0,a.useMemo)(()=>t?{tracer:t,interactionId:r??null,sectionPath:[]}:l&&void 0!==r?{...l,interactionId:r,sectionPath:[]}:l,[t,r,l]);return(0,n.jsx)(o.Provider,{value:c,children:i})},e:function(e){let{name:t,description:r,fallback:o,children:i}=e;return(0,n.jsx)(a.Suspense,{fallback:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(l,{name:t,description:r}),o]}),children:i})},f:s})}),iXf8:(function(e,t,r){r.d(t,{},{a:{dark:{accent:"#339cff",contrast:60,fonts:{code:null,ui:null},ink:"#ffffff",opaqueWindows:!1,semanticColors:{diffAdded:"#40c977",diffRemoved:"#fa423e",skill:"#ad7bf9"},surface:"#181818"},light:{accent:"#339cff",contrast:45,fonts:{code:null,ui:null},ink:"#1a1c1f",opaqueWindows:!1,semanticColors:{diffAdded:"#00a240",diffRemoved:"#ba2623",skill:"#924ff7"},surface:"#ffffff"}}})}),u91B:(function(e,t,r){var n=r("F8bn"),a=r("UDOE"),o=r("GNeG");let i="#000000",s="#ffffff";function l(e,t,r){return a.b(a.a(a.d(e),a.d(t),r))}function c(e,t){let r=o.b(a.d(e))+.05,n=o.b("string"==typeof t?a.d(t):t)+.05;return Math.max(r,n)/Math.min(r,n)}function d(e,t){return Math.abs(n.a(a.d(e),"string"==typeof t?a.d(t):t))}function u(e){return d(i,e)>d(s,e)?i:s}function p(e,t){if(t&&c(t,e)>=4.5)return t;let r=u(e);return c(r,e)>=4.5?r:r===i?s:i}let f=[.25,.4,.55,.75,1],h=[.5,.65,.75,.9,1];function g(e){return m(e,[e.surface],e.link)}function m(e,t,r){let{accent:n,surface:a,foreground:o,ring:u}=e,p=e=>Math.min(...t.map(t=>c(e,t))),g=e=>Math.min(...t.map(t=>d(e,t))),m=r?.foreground??n,b=f.map(e=>l(m,i,e)),v=h.map(e=>l(m,s,e)),y=[m,...g(i)>g(s)?[...b,...v]:[...v,...b],...o?[o]:[]].filter(e=>p(e)>=4.5),x=r&&p(r.foreground)>=4.5?r.foreground:y.find(e=>g(e)>=60)??y.reduce((e,t)=>g(t)>g(e)?t:e),k=y.slice(y.indexOf(x)+1).find(e=>e!==x)??y.find(e=>e!==x),_=r?.hover&&p(r.hover)>=4.5?r.hover:k??x,w=u??n;return{"--color-text-accent":x,"--color-text-accent-hover":_,"--color-ring-accent":c(w,a)>=3?w:x}}function b(e){let{accent:t,surface:r}=e,n=(e,t)=>a.a(a.d(r),a.d(e),t),o=e=>[r,...[.1,.17,.25].map(t=>n(e,t))],l=[t,i].find(e=>c(e,r)>=1.1&&[i,s].some(t=>o(e).every(e=>c(t,e)>=4.5)))??s,d=m(e,o(l)),u=d["--color-text-accent"];return{...d,"--color-text-accent-soft":u,"--color-border-accent-outline":c(r,n(t,.45))>=3?v(t,45):u,...y(l),...e.link&&{...g(e),...x(u,d["--color-text-accent-hover"])}}}function v(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}function y(e){return{"--color-background-accent-soft-alpha":v(e,10),"--color-background-accent-soft-alpha-hover":v(e,17),"--color-background-accent-soft-alpha-active":v(e,25)}}function x(e,t){return{"--color-border-accent-outline-hover":e,"--color-text-accent-ghost":e,"--color-text-accent-ghost-hover":t,"--color-text-accent-outline":e,"--color-text-accent-outline-hover":t}}let k={...x("var(--color-text-accent)","var(--color-text-accent-hover)"),"--color-background-accent-ghost-hover":"var(--color-background-accent-soft-alpha-hover)","--color-background-accent-ghost-active":"var(--color-background-accent-soft-alpha-active)","--color-background-accent-outline-hover":"var(--color-background-accent-soft-alpha-hover)","--color-background-accent-outline-active":"var(--color-background-accent-soft-alpha-active)","--color-background-accent-soft-alt":"var(--color-background-accent-soft-alpha)","--color-border-accent-soft-alt":"var(--color-border-accent-outline)","--color-text-accent-soft-alt":"var(--color-text-accent-soft)","--checkbox-checked-background-color":"var(--color-background-accent-solid)","--checkbox-checked-mark-color":"var(--color-text-accent-solid)","--switch-track-color-checked":"var(--color-background-accent-solid)","--switch-thumb-color-checked":"var(--color-text-accent-solid)","--switch-track-color-checked-disabled":"color-mix(in srgb, var(--switch-track-color-checked) 50%, transparent)"};r.d(t,{},{a:k,b:function(e){return{"--color-accent":e.accent,"--color-text-on-accent":p(e.accent),...function(e,t){let r=t?.background??e,n=t?p(r,t.foreground):u(e),f=o.b(a.d(n))<=o.b(a.d(r))?s:i,h=r;for(let e=1;4.5>c(n,h);e++)h=l(r,f,e/100);let g=3>d(h,f);g&&4.5>c(n,l(h,n,.24))&&(n=p(h));let m=g?n:f,b=l(r,m,.12),v=b!==h&&c(n,b)>=4.5?r:h,y=l(v,m,.12),x=l(v,m,.24);if(t?.hover&&t.hover.toLowerCase()!==h.toLowerCase()&&c(n,t.hover)>=4.5){let e=t.hover.toLowerCase(),r=[l(e,m,.12),x,l(e,h,.5),y].find(t=>t!==e&&t!==h.toLowerCase()&&c(n,t)>=4.5);r&&(y=e,x=r)}return{"--color-background-accent-solid":h,"--color-background-accent-solid-hover":y,"--color-background-accent-solid-active":x,"--color-text-accent-solid":n}}(e.accent,e.solid),...k,...b(e)}},c:g,d:b,e:function(){return{"--color-accent":"var(--blue-400)","--color-text-on-accent":"var(--black)","--color-background-accent-solid":"var(--color-background-neutral-solid)","--color-background-accent-solid-hover":"light-dark(var(--gray-700), var(--gray-900))","--color-background-accent-solid-active":"light-dark(var(--gray-600), var(--gray-850))","--color-text-accent-solid":"var(--color-text-neutral-solid)","--color-background-accent-soft-alpha":"var(--color-background-neutral-soft-alpha)","--color-background-accent-soft-alpha-hover":"var(--color-background-secondary-soft-alpha-hover)","--color-background-accent-soft-alpha-active":"var(--color-background-secondary-soft-alpha-active)","--color-background-accent-soft-alt":"var(--alpha-05)","--color-border-accent-soft-alt":"var(--alpha-06)","--color-text-accent-soft":"var(--color-text-emphasis)","--color-text-accent-soft-alt":"var(--color-text-emphasis)","--color-background-accent-outline-hover":"var(--color-background-secondary-outline-hover)","--color-background-accent-outline-active":"var(--color-background-secondary-outline-active)","--color-border-accent-outline":"var(--color-border-secondary-outline)","--color-border-accent-outline-hover":"var(--color-border-secondary-outline-hover)","--color-text-accent-outline":"var(--color-text-emphasis)","--color-text-accent-outline-hover":"var(--color-text-emphasis)","--color-background-accent-ghost-hover":"var(--color-background-secondary-ghost-hover)","--color-background-accent-ghost-active":"var(--color-background-secondary-ghost-active)","--color-text-accent-ghost":"var(--color-text)","--color-text-accent-ghost-hover":"var(--color-text)","--color-text-accent":"light-dark(var(--blue-500), var(--blue-300))","--color-text-accent-hover":"light-dark(var(--blue-800), var(--blue-400))","--color-ring-accent":"light-dark(var(--blue-500), var(--blue-400))","--checkbox-checked-background-color":"var(--gray-900)","--checkbox-checked-mark-color":"var(--gray-0)","--switch-track-color-checked":"var(--blue-400)","--switch-thumb-color-checked":"var(--switch-thumb-color)","--switch-track-color-checked-disabled":"color-mix(in srgb, var(--switch-track-color-checked) 50%, transparent)"}},f:y})}),F8bn:(function(e,t,r){function n(e){let t=(e.red/255)**2.4*.2126729+(e.green/255)**2.4*.7151522+(e.blue/255)**2.4*.072175;return t>=.022?t:t+(.022-t)**1.414}r.d(t,{},{a:function(e,t){let r=n(e),a=n(t);if(5e-4>Math.abs(a-r))return 0;let o=a>r?(a**.56-r**.57)*1.14:(a**.65-r**.62)*1.14;return .1>Math.abs(o)?0:(o>0?o-.027:o+.027)*100}})}),Vqhh:(function(e,t,r){r.d(t,{a:()=>x,b:()=>y,c:()=>k,d:()=>_,e:()=>v});var n=r("NEWv"),a=r("u91B");let o={light:{surface:"#f5f5f5",foreground:"#0d0d0d"},dark:{surface:"#0e0e0e",foreground:"#fcfcfc"}};function i(e){let t=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,r=t(Number.parseInt(e.slice(1,3),16)/255),n=t(Number.parseInt(e.slice(3,5),16)/255),a=t(Number.parseInt(e.slice(5,7),16)/255),o=Math.cbrt(.4122214708*r+.5363325363*n+.0514459929*a),i=Math.cbrt(.2119034982*r+.6806995451*n+.1073969566*a),s=Math.cbrt(.0883024619*r+.2817188376*n+.6299787005*a);return{l:.2104542553*o+.793617785*i-.0040720468*s,a:1.9779984951*o-2.428592205*i+.4505937099*s,b:.0259040371*o+.7827717662*i-.808675766*s}}let s=[["info","blue"],["danger","red"],["success","green"],["warning","orange"],["caution","yellow"],["discovery","purple"]];var l=r("UDOE");let c={blue:{25:"#f6fafe",50:"#e8f3fe",200:"#63a8f8",300:"#539af8",400:"#3a83f7",500:"#2c67c5",600:"#1f4e94",700:"#173e76",800:"#133463",900:"#0c274a"},green:{25:"#effaf3",50:"#def3e5",200:"#83d197",300:"#6bc67f",400:"#53b559",500:"#48a04c",600:"#3a843f",700:"#2c6732",800:"#1f4e25",900:"#14361a"},yellow:{25:"#fefbee",50:"#fdf6dc",200:"#f9dc78",300:"#f8d45d",400:"#f6c543",500:"#d9a337",600:"#b8802b",700:"#95611f",800:"#734615",900:"#51300c"},pink:{25:"#fef8fb",50:"#fdedf4",200:"#f8a6c8",300:"#f68ebc",400:"#f077af",500:"#cf6194",600:"#ab4f7a",700:"#873e60",800:"#663049",900:"#462132"},orange:{25:"#fdf5f1",50:"#fbe8db",200:"#f1a275",300:"#ef8b57",400:"#ee7c37",500:"#d25e28",600:"#ac4f23",700:"#87401d",800:"#653218",900:"#45240d"},purple:{25:"#f8f5fd",50:"#ede5fc",200:"#b897f4",300:"#a67df2",400:"#8952ee",500:"#7849d1",600:"#643cae",700:"#4e2f88",800:"#3b2366",900:"#291947"}},{blue:d,green:u,yellow:p,pink:f,orange:h,purple:g}=c,m={blue:[d[500],d[600],d[700],"#ffffff"],green:[u[600],u[700],u[800],"#ffffff"],yellow:[p[400],p[300],p[200],"#000000"],pink:[f[600],f[700],f[800],"#ffffff"],orange:[h[600],h[700],h[800],"#ffffff"],purple:[g[400],g[500],g[600],"#ffffff"]},b={...m,yellow:[p[500],p[400],p[300],"#000000"],purple:[g[500],g[600],g[700],"#ffffff"]};function v(e){return"default"===e||"black"===e}function y(e,t){let r=!(arguments.length>2)||void 0===arguments[2]||arguments[2],n="dark"===t,a=v(e),o=c[a?"blue":e],i=500;"yellow"===e?i=n?400:600:n&&("pink"===e||"orange"===e)&&(i=400);let s=`${o[300]}59`;n&&(s=a?`${o[200]}66`:`${o[400]}${"yellow"===e?"80":"99"}`);let l=o[n?700:50],d=o[n?25:900];(a||!r)&&(l=n?"rgb(50 50 50 / 85%)":"rgb(233 233 233 / 50%)",d=n?"#ffffff":"#0d0d0d");let u="blue"===e||n&&"pink"!==e?500:400;return{accent:o["purple"===e?300:400],text:o[i],soft:o[n?800:50],submitBackground:a?n?"#ffffff":"#000000":o[u],submitText:a&&n?"#000000":"#ffffff",userMessageBackground:l,userMessageText:d,selection:s,attributionHighlight:a?n?"#734615":"#fcefbe":s}}function x(e){let{theme:t,variant:r}=e,n=e.effectiveAccountAccent??_(t.accent,"blue"),d=null==n||v(n)?"blue":n,u=function(e){let{theme:t,preset:r,selected:n}=e,o="chatgpt"===t.accentSource,i=o&&null!=n&&!v(n)?n:void 0,s="custom"===r.accentSource,l=t.surface!==r.surface||t.ink!==r.ink||t.contrast!==r.contrast,d={accent:t.accent,surface:e.surface,foreground:t.ink};if(!o&&(t.accent.toLowerCase()!==r.accent.toLowerCase()||!s&&"custom"===t.accentSource))return{variables:a.b(d),personalized:!0,editedSurface:l};let u=null!=i||s&&!o,p=l||null!=i&&s,f={};return null!=i?f=function(e,t){let r=!(arguments.length>2)||void 0===arguments[2]||arguments[2];if(v(e))return{};let n="dark"===t,o=y(e,t),{accent:i}=o,s=c[e],l="purple"===e?500:"blue"===e?600:700,d="purple"===e?600:"blue"===e?700:800,u=s[n?200:l],[p,f,h,g]=(n?b:m)[e];return{"--color-accent":i,"--color-text-on-accent":"#000000","--color-background-accent-solid":p,"--color-background-accent-solid-hover":f,"--color-background-accent-solid-active":h,"--color-text-accent-solid":g,"--color-text-accent":u,"--color-text-accent-hover":s[n?50:d],"--color-text-accent-soft":n||"purple"!==e?u:s[600],"--color-ring-accent":n||"blue"===e?i:u,"--color-border-accent-outline":u,...a.f(i),...a.a,...r&&{"--link-primary-text-color":o.text,"--link-primary-text-color-hover":o.text}}}(i,e.variant,!p):u||(s&&(f=a.e()),null!=e.defaultAccent&&(f["--color-accent"]=e.defaultAccent)),p&&Object.assign(f,u?a.d(d):a.c(d)),{variables:f,personalized:u,editedSurface:l}}(e);return Object.assign(u.variables,function(e,t,r){let n=o[r];if(e.toLowerCase()===n.surface&&t.toLowerCase()===n.foreground)return{"--content-chromatic-channels":"l a b","--content-neutral-channels":"l a b"};let a=i(e),s=i(t),l=i(n.surface),c=i(n.foreground),d=`clamp(0, (l - ${l.l.toFixed(8)}) / ${(c.l-l.l).toFixed(8)}, 1)`,u=e=>{let t=a[e]-l[e],r=s[e]-c[e];return`${(.12*t).toFixed(8)} + ${d} * ${(.12*(r-t)).toFixed(8)}`},p=`clamp(0, l + clamp(-0.015, ${u("l")}, 0.015), 1)`,f=Math.min(1.03,Math.max(.97,1+.1*(Math.abs(s.l-a.l)-Math.abs(c.l-l.l)))).toFixed(8),h=u("a"),g=u("b"),m=`min(1, 0.01 / max(hypot((${h}), (${g})), 0.00000001))`;return{"--content-chromatic-channels":`${p} calc(a * ${f}) calc(b * ${f})`,"--content-neutral-channels":`${p} calc(a * ${f} + (${h}) * ${m}) calc(b * ${f} + (${g}) * ${m})`}}(e.contentSurface,t.ink,r),{"--color-chart-sequential-1":`var(--${d}-${"light"===r?75:800})`,"--color-chart-sequential-2":`var(--${d}-${"light"===r?200:600})`,"--color-chart-sequential-3":`var(--${d}-400)`,"--color-chart-sequential-4":`var(--${d}-${"light"===r?600:200})`}),u.editedSurface&&t.palette&&Object.assign(u.variables,function(e,t){let{appearance:r,surface:n,foreground:a,palette:o}=e,i={};if(null==o)return i;let c=l.d(n);if("custom-surface-text"===t&&l.f(r,c))return i;let d=l.d(a);for(let[e,n]of s){let a=o[n];if(null==a)continue;let s=l.d(a);"palette"===t&&Object.assign(i,l.c(e,n,s,r)),i[`--color-text-${e}`]=l.e(e,n,s,r,c,d)}return i}({appearance:r,surface:e.surface,foreground:t.ink,palette:t.palette},"custom-surface-text")),u}function k(e,t){return y(e,t).submitBackground}function _(e,t){let r=e.trim();if(!/^#[0-9a-fA-F]{6}$/.test(r))return null;let a=w(r),o=(a[0]+a[1]+a[2])/3,i=S(a,[o,o,o]),s=null,l=1/0;for(let e of n.b){let r="default"===e?t:e,n=v(r),o=i;if(!n){o=1/0;let e=null;for(let t of Object.values(c[r])){let r=w(t);null!=e&&(o=Math.min(o,function(e,t,r){let n=[r[0]-t[0],r[1]-t[1],r[2]-t[2]],a=Math.min(1,Math.max(0,((e[0]-t[0])*n[0]+(e[1]-t[1])*n[1]+(e[2]-t[2])*n[2])/(n[0]**2+n[1]**2+n[2]**2)));return S(e,[t[0]+a*n[0],t[1]+a*n[1],t[2]+a*n[2]])}(a,e,r))),e=r}}let d="default"===s&&"default"!==e;(o<l||o===l&&d)&&(s=e,l=o)}return s}function w(e){return[Number.parseInt(e.slice(1,3),16),Number.parseInt(e.slice(3,5),16),Number.parseInt(e.slice(5,7),16)]}function S(e,t){return(e[0]-t[0])**2+(e[1]-t[1])**2+(e[2]-t[2])**2}}),UDOE:(function(e,t,r){var n=r("F8bn");let a={red:0,green:0,blue:0},o={red:255,green:255,blue:255},i=[25,50,75,100,200,300,400,500,600,700,800,900,950,1e3],s={info:[500,200,600,300],danger:[700,500,600,400],success:[700,400,600,400],warning:[700,500,700,400],caution:[700,500,800,400],discovery:[700,500,600,200]},l={info:400,danger:500,warning:500,caution:600,discovery:400};function c(e,t){return t<400?h(e,o,(400-t)/400):h(e,a,(t-400)/625)}function d(e){let{red:t,green:r,blue:n}=e;return"#"+[t,r,n].map(e=>Math.round(e).toString(16).padStart(2,"0")).join("")}function u(e,t,r){return"number"==typeof e?`var(--${t}-${e})`:"ink"===e?d(r):`var(--${e})`}function p(e,t,r,s,l,d){let u=l?i.filter(e=>e<=r).reverse():i.filter(e=>e>=r),p=r,f=-1;for(let r of[...u,"ink","black","white"]){let i="number"==typeof r?c(e,r):({ink:t,black:a,white:o})[r],l=Math.min(...(d?[...s,h(c(e,75),i,.1168)]:s).map(e=>Math.abs(n.a(i,e))));if(l>=60)return r;l>f&&(p=r,f=l)}return p}let f={light:{red:239,green:241,blue:199},dark:{red:52,green:53,blue:65}};function h(e,t,r){return{red:e.red+(t.red-e.red)*r,green:e.green+(t.green-e.green)*r,blue:e.blue+(t.blue-e.blue)*r}}r.d(t,{},{a:h,b:d,c:function(e,t,r,f){let g={};for(let e of i)g[`--${t}-${e}`]=d(c(r,e));let m=e=>`var(--${t}-${e})`;function b(e){let t=c(r,e),i=Math.abs(n.a(a,t))>Math.abs(n.a(o,t)),s=i?Math.min(t.red,t.green,t.blue)>223:32>Math.max(t.red,t.green,t.blue),l=e+(i?-200:200),u=s?h(t,i?a:o,.12):c(r,l);return{text:i?"var(--black)":"var(--white)",active:s?d(u):m(l),hover:d(h(t,u,.5))}}let v=`--color-background-${e}`,y=`--color-text-${e}`,x=b("success"===e?500:l[e]),k="success"===e?b(600):x,_=e=>x[e]===k[e]?x[e]:`light-dark(${x[e]}, ${k[e]})`;g[`${y}-solid`]=_("text"),g[`${v}-solid-active`]=_("active"),g[`${v}-solid-hover`]=_("hover");let w=c(r,75),S=p(r,a,s[e]["dark"===f?3:2],[c(r,50),w],!1,!0),C="number"==typeof S?c(r,S):"white"===S?o:a,I=h(w,C,.04);for(let e of(g[`${y}-soft`]=u(S,t,a),g[`${v}-soft-hover`]=d(I),g[`${v}-soft-active`]=d(h(I,C,.08)),g[`${v}-soft-alpha-active`]=`color-mix(in srgb, ${m(400)} 25%, transparent)`,g[`${v}-soft-alpha-hover`]=`color-mix(in srgb, var(--${t}-a50), var(${v}-soft-alpha-active))`,["outline","ghost"]))g[`${v}-${e}-active`]=`var(${v}-soft-alpha-active)`,g[`${y}-${e}`]=`var(${y})`,g[`${y}-${e}-hover`]=`var(${y})`;return g[`${y}-soft-alpha`]=`var(${y})`,g[`${y}-surface`]=`var(${y})`,g},d:function(e){if(!/^#[\da-f]{6}$/i.test(e))throw TypeError("Semantic palette colors must be opaque #rrggbb values");return{red:Number.parseInt(e.slice(1,3),16),green:Number.parseInt(e.slice(3,5),16),blue:Number.parseInt(e.slice(5,7),16)}},e:function(e,t,r,n,a,o){let i="dark"===n;return u(p(r,o,s[e][+!!i],[a,h(a,r,.25)],i,!1),t,o)},f:function(e,t){let r=f[e];return"light"===e?t.red>=r.red&&t.green>=r.green&&t.blue>=r.blue:t.red<=r.red&&t.green<=r.green&&t.blue<=r.blue}})}),GNeG:(function(e,t,r){var n=r("iXf8");let a={blue:0,green:0,red:0},o={blue:255,green:255,red:255},i={dark:n.a.dark.contrast,light:n.a.light.contrast},s={dark:.16,light:.04},l={dark:.0015,light:.0012},c={dark:.03,light:.18},d={dark:.03,light:.008};function u(e){let t=e.slice(1);return{blue:Number.parseInt(t.slice(4,6),16),green:Number.parseInt(t.slice(2,4),16),red:Number.parseInt(t.slice(0,2),16)}}function p(e,t){return`rgba(${e.red}, ${e.green}, ${e.blue}, ${Math.min(1,Math.max(0,t)).toFixed(3).replace(/0+$/,"").replace(/\.$/,"")})`}function f(e,t,r){return y(h(e,t,r))}function h(e,t,r){let n=Math.min(1,Math.max(0,r));return{blue:g(e.blue,t.blue,n),green:g(e.green,t.green,n),red:g(e.red,t.red,n)}}function g(e,t,r){return Math.round(e+(t-e)*r)}function m(e){if(e.blue>e.red&&e.blue>e.green){let t=e.blue-Math.min(e.red,e.green),r=((e.red-e.green)/t+4)*60;if(t/e.blue>=.8&&r>=205&&r<=212||t/e.blue>=.6&&r>=218&&r<=233&&.21>=b(e))return o}return b(e)>.179?a:o}function b(e){return .2126*v(e.red)+.7152*v(e.green)+.0722*v(e.blue)}function v(e){let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4}function y(e){return`#${k(e.red)}${k(e.green)}${k(e.blue)}`}function x(e){return`rgb(${e.red}, ${e.green}, ${e.blue})`}function k(e){return e.toString(16).padStart(2,"0")}r.d(t,{},{a:function(e,t){var r,g,b,v,k,_,w,S,C,I,A,P,L;let j,E,R,M,N,O,D,T,B,U,$,F,q,z,H,V,G,W,K,Z,J,Y,X=(r=e,g=t,O=(b=r.contrast,E=(j=i[g])/100,R=b/100+(b-j)/60*.7,b<=j?R:E+(R-E)*2),D=u(r.surface),T=u(r.ink),B=u(r.accent),U="light"===g?h(D,o,.12):h(D,T,.07),$=(v=r,k=D,_=T,M=i[w=g],N=s[w]+(v.contrast-M)*l[w],"light"===w?f(k,_,N):f(k,a,N)),{accent:B,contrast:O,editorBackground:U,ink:T,surface:D,surfaceUnder:$,theme:r,variant:g}),Q="light"===t?(F=.04+.02*(S=X).contrast,q=h(S.surface,o,.09+.04*S.contrast),z=h(S.surface,o,.08+.08*S.contrast),H=h(S.surface,o,.16+.12*S.contrast),{accentBackground:f(S.surface,S.accent,.11+.04*S.contrast),accentBackgroundActive:f(S.surface,S.accent,.13+.05*S.contrast),accentBackgroundHover:f(S.surface,S.accent,.12+.045*S.contrast),border:p(S.ink,.06+.04*S.contrast),borderFocus:S.theme.accent,borderHeavy:p(S.ink,.09+.06*S.contrast),borderLight:p(S.ink,.04+.02*S.contrast),buttonPrimaryBackground:S.theme.ink,buttonPrimaryBackgroundActive:p(S.ink,.1+.12*S.contrast),buttonPrimaryBackgroundHover:p(S.ink,.05+.06*S.contrast),buttonPrimaryBackgroundInactive:p(S.ink,.18+.14*S.contrast),buttonSecondaryBackground:p(S.ink,F),buttonSecondaryBackgroundActive:p(S.ink,.03+.02*S.contrast),buttonSecondaryBackgroundHover:p(S.ink,.04+.03*S.contrast),buttonSecondaryBackgroundInactive:p(S.ink,.01+.02*S.contrast),buttonTertiaryBackground:p(S.ink,0),buttonTertiaryBackgroundActive:p(S.ink,.16+.08*S.contrast),buttonTertiaryBackgroundHover:p(S.ink,.08+.04*S.contrast),controlBackground:p(q,.96),controlBackgroundOpaque:x(q),elevatedPrimary:p(H,.96),elevatedPrimaryOpaque:x(H),elevatedSecondary:p(z,.96),elevatedSecondaryOpaque:x(z),elevatedTertiaryOpaque:f(z,S.ink,F),iconAccent:S.theme.accent,iconPrimary:S.theme.ink,iconSecondary:p(S.ink,.65+.1*S.contrast),iconTertiary:p(S.ink,.45+.1*S.contrast),simpleScrim:p(a,.08+.04*S.contrast),textAccent:S.theme.accent,textButtonPrimary:S.theme.surface,textButtonSecondary:S.theme.ink,textButtonTertiary:p(S.ink,.45+.1*S.contrast),textForeground:S.theme.ink,textForegroundSecondary:p(S.ink,.65+.1*S.contrast),textForegroundTertiary:p(S.ink,.45+.1*S.contrast)}):(G=h((C=X).surface,C.ink,.06+.05*C.contrast),W=h(C.accent,o,.3+.15*C.contrast),K=h(C.surface,a,.38+.12*C.contrast),Z=h(C.surface,C.ink,.08+.08*C.contrast),{accentBackground:f(a,C.accent,.2+.08*C.contrast),accentBackgroundActive:f(a,C.accent,.22+.12*C.contrast),accentBackgroundHover:f(a,C.accent,.21+.1*C.contrast),border:p(C.ink,.06+.04*C.contrast),borderFocus:p(W,.7+.1*C.contrast),borderHeavy:p(C.ink,.12+.06*C.contrast),borderLight:p(C.ink,.03+.02*C.contrast),buttonPrimaryBackground:x(K),buttonPrimaryBackgroundActive:p(C.ink,.07+.05*C.contrast),buttonPrimaryBackgroundHover:p(C.ink,.04+.03*C.contrast),buttonPrimaryBackgroundInactive:p(C.ink,.02+.02*C.contrast),buttonSecondaryBackground:p(C.ink,.04+.02*C.contrast),buttonSecondaryBackgroundActive:p(C.ink,.09+.05*C.contrast),buttonSecondaryBackgroundHover:p(C.ink,.06+.03*C.contrast),buttonSecondaryBackgroundInactive:p(C.ink,.02+.03*C.contrast),buttonTertiaryBackground:p(C.ink,.02+.015*C.contrast),buttonTertiaryBackgroundActive:p(C.ink,.07+.05*C.contrast),buttonTertiaryBackgroundHover:p(C.ink,.05+.03*C.contrast),controlBackground:p(G,.96),controlBackgroundOpaque:x(G),elevatedPrimary:p(Z,.96),elevatedPrimaryOpaque:x(Z),elevatedSecondary:p(C.ink,.02+.02*C.contrast),elevatedSecondaryOpaque:f(C.surface,C.ink,.04+.05*C.contrast),elevatedTertiaryOpaque:x(C.editorBackground),iconAccent:x(W),iconPrimary:p(C.ink,.82+.14*C.contrast),iconSecondary:p(C.ink,.65+.1*C.contrast),iconTertiary:p(C.ink,.45+.1*C.contrast),simpleScrim:p(C.ink,.08+.04*C.contrast),textAccent:x(W),textButtonPrimary:x(K),textButtonSecondary:f(C.ink,C.surface,.7+.1*C.contrast),textButtonTertiary:p(C.ink,.45+.1*C.contrast),textForeground:(I=C.theme,V=n.a.dark,I.accent===V.accent&&I.contrast===V.contrast&&I.fonts.code===V.fonts.code&&null==I.fonts.codeFace&&I.fonts.ui===V.fonts.ui&&null==I.fonts.uiFace&&null==I.fonts.content&&null==I.fonts.contentFace&&I.ink===V.ink&&I.opaqueWindows===V.opaqueWindows&&I.semanticColors.diffAdded===V.semanticColors.diffAdded&&I.semanticColors.diffRemoved===V.semanticColors.diffRemoved&&I.surface===V.surface)?"var(--gray-fixed-150)":C.theme.ink,textForegroundSecondary:p(C.ink,.65+.1*C.contrast),textForegroundTertiary:p(C.ink,.42+.13*C.contrast)});return{variables:(A=X,P=Q,J=h(A.surface,A.ink,.02+.02*A.contrast),{"--color-background-composer-primary":"var(--color-background-primary-solid)","--color-text-composer-primary":"var(--color-text-primary-solid)","--color-background-user-message":"color-mix(in oklab, var(--color-text) 5%, transparent)","--color-text-user-message":"var(--color-text)","--color-background-text-selection":"var(--app-color-background-accent-active)","--color-background-attribution-highlight":"var(--app-color-background-accent-active)","--codex-base-accent":A.theme.accent,"--codex-base-contrast":String(A.theme.contrast),"--codex-base-ink":A.theme.ink,"--codex-base-surface":A.theme.surface,"--app-color-background-accent":P.accentBackground,"--app-color-background-accent-active":P.accentBackgroundActive,"--app-color-background-accent-hover":P.accentBackgroundHover,"--app-color-background-application-menu":y(J),"--app-color-background-button-primary":P.buttonPrimaryBackground,"--app-color-background-button-primary-active":P.buttonPrimaryBackgroundActive,"--app-color-background-button-primary-hover":P.buttonPrimaryBackgroundHover,"--app-color-background-button-primary-inactive":P.buttonPrimaryBackgroundInactive,"--app-color-background-button-secondary":P.buttonSecondaryBackground,"--app-color-background-button-secondary-active":P.buttonSecondaryBackgroundActive,"--app-color-background-button-secondary-hover":P.buttonSecondaryBackgroundHover,"--app-color-background-button-secondary-inactive":P.buttonSecondaryBackgroundInactive,"--app-color-background-button-tertiary":P.buttonTertiaryBackground,"--app-color-background-button-tertiary-active":P.buttonTertiaryBackgroundActive,"--app-color-background-button-tertiary-hover":P.buttonTertiaryBackgroundHover,"--color-background-callout-surface":P.elevatedPrimary,"--app-color-background-control":P.controlBackground,"--color-background-control-opaque":P.controlBackgroundOpaque,"--color-background-composer-action-bar":"light"===A.variant?A.surfaceUnder:P.elevatedSecondaryOpaque,"--app-color-background-editor-opaque":x(A.editorBackground),"--app-color-background-elevated-primary":P.elevatedPrimary,"--app-color-background-elevated-primary-opaque":P.elevatedPrimaryOpaque,"--app-color-background-elevated-secondary":P.elevatedSecondary,"--app-color-background-elevated-secondary-opaque":P.elevatedSecondaryOpaque,"--app-color-background-elevated-tertiary-opaque":P.elevatedTertiaryOpaque,"--color-background-mode-toggle-track":"light"===A.variant?A.surfaceUnder:P.buttonTertiaryBackgroundHover,"--color-background-mode-toggle-selected":"dark"===A.variant?P.controlBackgroundOpaque:`color-mix(in oklab, ${P.controlBackground} 90%, transparent)`,"--color-background-panel":(Y="light"===(L=A).variant?o:L.ink,f(L.surface,Y,c[L.variant]+L.contrast*d[L.variant])),"--app-color-background-surface":A.theme.surface,"--app-color-background-surface-under":A.surfaceUnder,"--app-color-border":P.border,"--app-color-border-application-menu-separator":"dark"===A.variant?f(J,A.ink,.28):P.borderHeavy,"--app-color-border-focus":P.borderFocus,"--app-color-border-heavy":P.borderHeavy,"--app-color-border-light":P.borderLight,"--color-border-mode-toggle-selected":P.border,"--app-color-decoration-added":A.theme.semanticColors.diffAdded,"--app-color-decoration-deleted":A.theme.semanticColors.diffRemoved,"--app-color-editor-added":p(u(A.theme.semanticColors.diffAdded),"light"===A.variant?.15:.23),"--app-color-editor-deleted":p(u(A.theme.semanticColors.diffRemoved),"light"===A.variant?.15:.23),"--app-color-icon-accent":P.iconAccent,"--app-color-icon-primary":P.iconPrimary,"--app-color-icon-secondary":P.iconSecondary,"--app-color-icon-tertiary":P.iconTertiary,"--app-color-simple-scrim":P.simpleScrim,"--app-color-text-accent":P.textAccent,"--app-color-text-on-accent":x(m(A.accent)),"--app-color-text-button-primary":P.textButtonPrimary,"--app-color-text-button-secondary":P.textButtonSecondary,"--app-color-text-button-tertiary":P.textButtonTertiary,"--app-color-foreground-application-menu":"dark"===A.variant?f(J,A.ink,.875):P.textForeground,"--app-color-text-foreground":P.textForeground,"--app-color-text-foreground-secondary":P.textForegroundSecondary,"--app-color-text-foreground-tertiary":P.textForegroundTertiary,"--color-text-mode-toggle-inactive":`color-mix(in oklab, ${P.textForeground} 80%, transparent)`,"--shadow-mode-toggle-selected":"var(--shadow-md)"}),surfaceUnder:X.surfaceUnder,accentBackground:Q.accentBackground,accentBackgroundActive:Q.accentBackgroundActive,onAccentForeground:x(m(X.accent))}},b:b})}),NEWv:(function(e,t,r){r.d(t,{},{a:{blue:"var(--brand-blue-400)",green:"var(--brand-green-400)",yellow:"var(--brand-yellow-400)",pink:"var(--brand-pink-400)",orange:"var(--brand-orange-400)",purple:"var(--brand-purple-400)",black:"var(--black)"},b:["default","blue","green","yellow","pink","orange","purple","black"]})}),oHL4:(function(e,t,r){r.d(t,{},{a:[{id:"office/excel",editor:"excel"},{id:"office/powerpoint",editor:"powerpoint"},{id:"office/word",editor:"word"}]})}),FHPz:(function(e,t,r){let n=/(?:page|doc|slide|sheet|canvas)_[0-9a-f]{32}/u,a=RegExp(`^${n.source}$`,"u"),o=`(?:page_[A-Za-z0-9][A-Za-z0-9_-]{0,122}|${n.source})`;r.d(t,{},{a:a,b:o,c:function(e){return/^page_[A-Za-z0-9_-]+$/u.test(e)||a.test(e)}})}),lf1q:(function(e,t,r){var n=r("iXf8"),a=r("m8yg");let o=["code","content","ui"];function i(e,t){if(null==e)return t;let r=e.trim();return/^#[0-9a-fA-F]{6}$/.test(r)?r.toLowerCase():t}r.d(t,{a:()=>100,b:()=>0},{c:function(e,t,r,s){var l,c,d,u;let p="browser"===r?a.a[t]:n.a[t],f=e??{},h={accent:i(f.accent,p.accent),accentSource:f.accentSource??(("browser"===r||"electron"===r)&&(null==e||f.contrast===p.contrast&&f.ink===p.ink&&f.surface===p.surface&&f.accent===p.accent)?"chatgpt":void 0),contrast:(l=f.contrast,c=p.contrast,null==l||Number.isNaN(l)?c:Math.min(100,Math.max(0,Math.round(l)))),fonts:function(e){let t={code:null,ui:null};if(null==e)return t;for(let r of o){let n=e[r];if(null==n)continue;let a=n.trim()||null;t[r]=a;let o=`${r}Face`;null!=a&&null!=e[o]&&(t[o]=e[o])}return t}(f.fonts),ink:i(f.ink,p.ink),opaqueWindows:f.opaqueWindows??p.opaqueWindows,semanticColors:(d=f.semanticColors??{},u=p.semanticColors,{diffAdded:i(d.diffAdded,u.diffAdded),diffRemoved:i(d.diffRemoved,u.diffRemoved),skill:i(d.skill,u.skill)}),surface:i(f.surface,p.surface)};return"chatgpt"===h.accentSource&&("browser"===r||"electron"===r&&null!=s)?{...h,accent:s??a.a[t].accent}:h},d:function(e,t){let r=e.fonts;if(null!=t.fonts)for(let e of(r={...r,...t.fonts},o)){let n=`${e}Face`;void 0!==t.fonts[e]&&void 0===t.fonts[n]&&delete r[n]}return{...e,...t,accentSource:t.accentSource??(null==t.accent?e.accentSource:"custom"),fonts:r,semanticColors:{...e.semanticColors,...t.semanticColors}}}})}),ygB0:(function(e,t,r){r.d(t,{a:()=>i,b:()=>s,c:()=>l});var n=r("iXf8"),a=JSON.parse('{"absolutely":{"light":{"accent":"#cc7d5e","ink":"#2d2d2b","semanticColors":{"diffAdded":"#00c853","diffRemoved":"#ff5f38"},"surface":"#f9f9f7"},"dark":{"accent":"#cc7d5e","ink":"#f9f9f7","semanticColors":{"diffAdded":"#00c853","diffRemoved":"#ff5f38"},"surface":"#2d2d2b"}},"ayu":{"dark":{"accent":"#e6b450","ink":"#bfbdb6","semanticColors":{"diffAdded":"#70bf56","diffRemoved":"#f26d78"},"surface":"#10141c"}},"catppuccin":{"light":{"accent":"#8839ef","ink":"#4c4f69","semanticColors":{"diffAdded":"#40a02b","diffRemoved":"#d20f39"},"surface":"#eff1f5","palette":{"blue":"#1e66f5","green":"#40a02b","orange":"#fe640b","purple":"#8839ef","red":"#d20f39","yellow":"#df8e1d"}},"dark":{"accent":"#cba6f7","ink":"#cdd6f4","semanticColors":{"diffAdded":"#a6e3a1","diffRemoved":"#f38ba8"},"surface":"#1e1e2e","palette":{"blue":"#89b4fa","green":"#a6e3a1","orange":"#fab387","purple":"#cba6f7","red":"#f38ba8","yellow":"#f9e2af"}}},"codex":{},"dracula":{"dark":{"accent":"#ff79c6","ink":"#f8f8f2","semanticColors":{"diffAdded":"#50fa7b","diffRemoved":"#ff5555"},"surface":"#282a36"}},"everforest":{"light":{"accent":"#93b259","ink":"#5c6a72","semanticColors":{"diffAdded":"#8da101","diffRemoved":"#f85552"},"surface":"#fdf6e3","palette":{"blue":"#3a94c5","green":"#8da101","orange":"#f57d26","purple":"#df69ba","red":"#f85552","yellow":"#dfa000"}},"dark":{"accent":"#a7c080","ink":"#d3c6aa","semanticColors":{"diffAdded":"#a7c080","diffRemoved":"#e67e80"},"surface":"#2d353b","palette":{"blue":"#7fbbb3","green":"#a7c080","orange":"#e69875","purple":"#d699b6","red":"#e67e80","yellow":"#dbbc7f"}}},"github":{"light":{"accent":"#0969da","ink":"#1f2328","semanticColors":{"diffAdded":"#1a7f37","diffRemoved":"#cf222e"},"surface":"#ffffff"},"dark":{"accent":"#1f6feb","ink":"#e6edf3","semanticColors":{"diffAdded":"#3fb950","diffRemoved":"#f85149"},"surface":"#0d1117"}},"gruvbox":{"light":{"accent":"#458588","ink":"#3c3836","semanticColors":{"diffAdded":"#3c3836","diffRemoved":"#cc241d"},"surface":"#fbf1c7"},"dark":{"accent":"#458588","ink":"#ebdbb2","semanticColors":{"diffAdded":"#ebdbb2","diffRemoved":"#cc241d"},"surface":"#282828"}},"linear":{"light":{"accent":"#5e6ad2","ink":"#1b1b1b","semanticColors":{"diffAdded":"#52a450","diffRemoved":"#c94446"},"surface":"#fcfcfd","fonts":{"ui":"Inter"},"opaqueWindows":true},"dark":{"accent":"#606acc","ink":"#e3e4e6","semanticColors":{"diffAdded":"#69c967","diffRemoved":"#ff7e78"},"surface":"#0f0f11","fonts":{"ui":"Inter"},"opaqueWindows":true}},"lobster":{"dark":{"accent":"#ff5c5c","ink":"#e4e4e7","semanticColors":{"diffAdded":"#22c55e","diffRemoved":"#ff5c5c"},"surface":"#111827","fonts":{"ui":"Satoshi"}}},"material":{"dark":{"accent":"#80cbc4","ink":"#eeffff","semanticColors":{"diffAdded":"#c3e88d","diffRemoved":"#f07178"},"surface":"#212121"}},"matrix":{"dark":{"accent":"#1eff5a","ink":"#b8ffca","semanticColors":{"diffAdded":"#1eff5a"},"surface":"#040805","fonts":{"code":null,"ui":"ui-monospace, \\"SFMono-Regular\\", \\"SF Mono\\", Menlo, Consolas, \\"Liberation Mono\\", monospace"},"opaqueWindows":true}},"monokai":{"dark":{"accent":"#99947c","ink":"#f8f8f2","semanticColors":{"diffAdded":"#86b42b","diffRemoved":"#c4265e"},"surface":"#272822"}},"night-owl":{"dark":{"accent":"#44596b","ink":"#d6deeb","semanticColors":{"diffAdded":"#c5e478","diffRemoved":"#ef5350"},"surface":"#011627"}},"nord":{"dark":{"accent":"#88c0d0","ink":"#d8dee9","semanticColors":{"diffAdded":"#a3be8c","diffRemoved":"#bf616a"},"surface":"#2e3440","palette":{"blue":"#81a1c1","green":"#a3be8c","orange":"#d08770","purple":"#b48ead","red":"#bf616a","yellow":"#ebcb8b"}}},"notion":{"light":{"accent":"#3183d8","ink":"#37352f","semanticColors":{"diffAdded":"#008000","diffRemoved":"#a31515"},"surface":"#ffffff","fonts":{"code":null,"ui":null},"opaqueWindows":true},"dark":{"accent":"#3183d8","ink":"#d9d9d8","semanticColors":{"diffAdded":"#4ec9b0"},"surface":"#191919","fonts":{"code":null,"ui":null},"opaqueWindows":true}},"og":{"dark":{"accent":"#10a37f","ink":"#d1d5db","semanticColors":{"diffAdded":"#65c99a","diffRemoved":"#f28b82"},"surface":"#343541","fonts":{"code":null,"content":"Arial, sans-serif","ui":"Arial, sans-serif"},"opaqueWindows":true}},"one":{"light":{"accent":"#526fff","ink":"#383a42","semanticColors":{"diffAdded":"#3bba54","diffRemoved":"#e45649"},"surface":"#fafafa"},"dark":{"accent":"#4d78cc","ink":"#abb2bf","semanticColors":{"diffAdded":"#8cc265","diffRemoved":"#e05561"},"surface":"#282c34"}},"oscurange":{"dark":{"accent":"#f9b98c","ink":"#e6e6e6","surface":"#0b0b0f"}},"proof":{"light":{"accent":"#3d755d","ink":"#2f312d","semanticColors":{"diffAdded":"#3d755d"},"surface":"#f5f3ed","fonts":{"code":null,"ui":null},"opaqueWindows":false}},"raycast":{"light":{"accent":"#ff6363","ink":"#030303","semanticColors":{"diffAdded":"#006b4f","diffRemoved":"#b12424"},"surface":"#ffffff","fonts":{"code":"\\"Jetbrains Mono\\"","ui":"Inter"},"opaqueWindows":false},"dark":{"accent":"#ff6363","ink":"#fefefe","semanticColors":{"diffAdded":"#59d499","diffRemoved":"#ff6363"},"surface":"#101010","fonts":{"code":"\\"Jetbrains Mono\\"","ui":"Inter"},"opaqueWindows":false}},"rose-pine":{"light":{"accent":"#d7827e","ink":"#575279","semanticColors":{"diffAdded":"#56949f","diffRemoved":"#797593"},"surface":"#faf4ed","palette":{"blue":"#56949f","green":"#286983","orange":"#d7827e","purple":"#907aa9","red":"#b4637a","yellow":"#ea9d34"}},"dark":{"accent":"#ea9a97","ink":"#e0def4","semanticColors":{"diffAdded":"#9ccfd8","diffRemoved":"#908caa"},"surface":"#232136","palette":{"blue":"#9ccfd8","green":"#3e8fb0","orange":"#ea9a97","purple":"#c4a7e7","red":"#eb6f92","yellow":"#f6c177"}}},"sentry":{"dark":{"accent":"#7055f6","ink":"#e6dff9","semanticColors":{"diffAdded":"#8ee6d7"},"surface":"#2d2935","fonts":{"code":null,"ui":null}}},"solarized":{"light":{"accent":"#b58900","ink":"#657b83","semanticColors":{"diffAdded":"#859900","diffRemoved":"#dc322f"},"surface":"#fdf6e3"},"dark":{"accent":"#d30102","ink":"#839496","semanticColors":{"diffAdded":"#859900","diffRemoved":"#dc322f"},"surface":"#002b36"}},"temple":{"dark":{"accent":"#e4f222","ink":"#c7e6da","surface":"#02120c"}},"tokyo-night":{"dark":{"accent":"#3d59a1","ink":"#a9b1d6","semanticColors":{"diffAdded":"#449dab","diffRemoved":"#914c54"},"surface":"#1a1b26","palette":{"blue":"#7aa2f7","green":"#41a6b5","orange":"#ff9e64","purple":"#9d7cd8","red":"#f7768e","yellow":"#e0af68"}}},"vercel":{"light":{"accent":"#006aff","ink":"#171717","semanticColors":{"diffAdded":"#28A948","diffRemoved":"#EB001D"},"surface":"#ffffff","contrast":40,"fonts":{"code":"\\"Geist Mono\\", ui-monospace, \\"SFMono-Regular\\"","ui":"Geist, Inter"},"opaqueWindows":true},"dark":{"accent":"#006efe","ink":"#ededed","semanticColors":{"diffAdded":"#00AD3A","diffRemoved":"#F13342"},"surface":"#000000","contrast":50,"fonts":{"code":"\\"Geist Mono\\", ui-monospace, \\"SFMono-Regular\\"","ui":"Geist, Inter"},"opaqueWindows":true}},"vscode-plus":{"light":{"accent":"#007acc","ink":"#000000","semanticColors":{"diffAdded":"#008000","diffRemoved":"#ee0000"},"surface":"#ffffff"},"dark":{"accent":"#007acc","ink":"#d4d4d4","semanticColors":{"diffAdded":"#369432","diffRemoved":"#f44747"},"surface":"#1e1e1e"}},"xcode":{"light":{"accent":"#0e0eff","ink":"#000000","semanticColors":{"diffRemoved":"#c41a16"},"surface":"#ffffff","fonts":{"code":"\\"SFMono-Regular\\""}},"dark":{"accent":"#5482ff","ink":"#ffffff","semanticColors":{"diffAdded":"#67b7a4","diffRemoved":"#fc6a5d"},"surface":"#1f1f24","fonts":{"code":"\\"SFMono-Medium\\""}}}}'),o=r("lf1q");function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"codex",t=arguments.length>1?arguments[1]:void 0,r=arguments.length>2?arguments[2]:void 0,i=a[e]?.[t];if(null==i){let{accent:e,accentSource:n,ink:a,semanticColors:i,surface:s}=o.c(void 0,t,r);return{accent:e,accentSource:n,ink:a,semanticColors:i,surface:s}}let{palette:s,...l}=i;return{...l,accentSource:"custom",semanticColors:{...n.a[t].semanticColors,...l.semanticColors}}}function s(e,t,r){let n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"codex",i=arguments.length>4?arguments[4]:void 0,s=null==e?a[n]?.[t]:void 0;return o.c(e??(s&&{accent:s.accent,accentSource:"custom",contrast:s.contrast,ink:s.ink,semanticColors:s.semanticColors,surface:s.surface}),t,r,i)}function l(e,t,r){let n,o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"codex",i=arguments.length>4?arguments[4]:void 0;return{...s(e,t,r,o,i),presetId:o,palette:(n=a[o],(n?.[t]??n?.["light"===t?"dark":"light"])?.palette)}}}),m8yg:(function(e,t,r){var n=r("iXf8");let a={light:{accent:"#3a83f7",accentSource:"chatgpt",contrast:45,fonts:{code:null,ui:null},ink:"#0d0d0d",opaqueWindows:!0,semanticColors:n.a.light.semanticColors,surface:"#fcfcfc"},dark:{accent:"#3a83f7",accentSource:"chatgpt",contrast:60,fonts:{code:null,ui:null},ink:"#ededed",opaqueWindows:!0,semanticColors:n.a.dark.semanticColors,surface:"#000000"}};r.d(t,{},{a:a})}),pBZz:(function(e,t,r){let n;function a(e){try{n?.(e)}catch{}}r.d(t,{},{a:function(e,t){let r=r=>{/^\/spaces?(?:\/|$)/u.test(t()??"")&&(e.count("codex_pages","app_recovery_screen",{surface:r}),e.flush?.({keepalive:!0}))};return n=r,()=>{n===r&&(n=void 0)}},b:function(){a("shared_page_viewer")},c:function(){a("app")}})}),n9hK:(function(e,t,r){let n=`
(() => {
  const query = location.hash.slice(1);
  const resume = new URLSearchParams(location.search).get("resume");
  history.replaceState(history.state, "", location.pathname);
  if (query) {
    window.__dataExportQuery = query;
  } else if (resume && /^[0-9a-f-]{36}$/.test(resume)) {
    try {
      const key = "data-export:" + resume;
      const saved = sessionStorage.getItem(key);
      sessionStorage.removeItem(key);
      if (saved) window.__dataExportQuery = saved;
    } catch {
      // Ask the user to reopen the email when tab storage is unavailable.
    }
  }
})();
`;r.d(t,{},{a:n,b:function(e){let t="/data-export/download";try{let r=crypto.randomUUID();sessionStorage.setItem(`data-export:${r}`,e),t+=`?resume=${r}`}catch{}window.location.assign(`/auth/login_with?${new URLSearchParams({callback_path:t})}`)}})}),OCwh:(function(e,t,r){let n=`
(() => {
  const key = "finserv-email-setup";
  const token = location.hash.slice(1);
  history.replaceState(history.state, "", location.pathname + location.search);
  try {
    if (/^[A-Za-z0-9_-]{1,512}\\.[A-Za-z0-9_-]{43}$/.test(token)) {
      sessionStorage.setItem(key, JSON.stringify({token, expires: Date.now() + 1800000}));
    } else if (token) {
      sessionStorage.removeItem(key);
      return;
    }
    const saved = JSON.parse(sessionStorage.getItem(key) || "null");
    if (saved && saved.expires > Date.now() && typeof saved.token === "string") {
      window.__finservEmailSetupToken = saved.token;
      if (typeof saved.workspaceId === "string") {
        window.__finservEmailSetupWorkspace = saved.workspaceId;
      }
    } else {
      sessionStorage.removeItem(key);
    }
  } catch {
    if (/^[A-Za-z0-9_-]{1,512}\\.[A-Za-z0-9_-]{43}$/.test(token)) {
      window.__finservEmailSetupToken = token;
    }
  }
})();
`;r.d(t,{},{a:n,b:function(){delete window.__finservEmailSetupToken,delete window.__finservEmailSetupWorkspace;try{sessionStorage.removeItem("finserv-email-setup")}catch{}},c:function(e){let t="finserv-email-setup",r=JSON.parse(sessionStorage.getItem(t)??"null");r?.token===window.__finservEmailSetupToken&&r?.token&&sessionStorage.setItem(t,JSON.stringify({...r,workspaceId:e}))}})}),YK1a:(function(e,t,r){var n=r("Kkz8"),a=r("tB0X"),o=r("PsLZ"),i=r("vBkx"),s=r("yJ68"),l=r("H4Yu");r.d(t,{},{a:function(){let e,t,r,c=(0,a.c)(4),d=i.hb();return c[0]!==d?(e=()=>s.b(d),t=[d],c[0]=d,c[1]=e,c[2]=t):(e=c[1],t=c[2]),(0,o.useLayoutEffect)(e,t),c[3]===Symbol.for("react.memo_cache_sentinel")?(r=(0,n.jsx)(l.b,{}),c[3]=r):r=c[3],r}})}),LLCb:(function(e,t,r){var n=r("tB0X"),a=r("PsLZ"),o=r("vBkx");function i(e){let{route:t}=e;return t.id}r.d(t,{},{a:function(){let e,t,r=(0,n.c)(4),s=(0,a.useContext)(o.d),l=(0,a.useContext)(o.f);r[0]!==s?(e=()=>{if(null==s)return null;let{pathname:e,search:t,key:r}=s.location;return null!=window.document.querySelector("script[data-deferred-home-routes]")?r:null},r[0]=s,r[1]=e):e=r[1];let[c]=(0,a.useState)(e);return null==s||s.location.key!==c||null==l||"object"==typeof l.manifest.sri||s.matches.some(e=>{let{route:t}=e,r=l.manifest.routes[t.id];return null==r||!r.module.startsWith("/")||r.module.startsWith("//")||null!=r.clientActionModule||null!=r.clientLoaderModule||null!=r.clientMiddlewareModule||null!=r.hydrateFallbackModule})?null:(r[2]!==s.matches?(t=s.matches.map(i),r[2]=s.matches,r[3]=t):t=r[3],t)}})}),DNTV:(function(e,t,r){var n=r("FV4Q"),a=r("L4lx"),o=r("BpVu");let i={limited:"relative border-transparent text-tertiary browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover desktop:not-disabled:not-aria-disabled:active:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover",activity:"border-transparent bg-activity-control text-activity-control not-disabled:not-aria-disabled:hover:bg-activity-control-hover not-disabled:not-aria-disabled:hover:text-activity-control-active not-disabled:not-aria-disabled:data-[native-hovered=true]:bg-activity-control-hover not-disabled:not-aria-disabled:data-[native-hovered=true]:text-activity-control-active aria-pressed:bg-activity-control-hover aria-pressed:text-activity-control-active",activityStop:"border-transparent bg-activity-control text-activity-control not-disabled:not-aria-disabled:hover:bg-activity-stop-hover not-disabled:not-aria-disabled:hover:text-activity-control-active not-disabled:not-aria-disabled:data-[native-hovered=true]:bg-activity-stop-hover not-disabled:not-aria-disabled:data-[native-hovered=true]:text-activity-control-active",accent:n.b(o.a.accent,"border-transparent"),accentAction:n.b("border-transparent bg-(--color-background-accent-action) text-(color:--color-text-accent-action)","not-disabled:not-aria-disabled:hover:bg-(--color-background-accent-action-hover) data-[state=open]:bg-(--color-background-accent-action-hover)","not-disabled:not-aria-disabled:active:bg-(--color-background-accent-action-active)"),accentInverse:n.b(o.a.accent,"border-transparent"),accentSubtle:n.b(o.a.accentSubtle,"border-transparent"),conversationAccentSubtle:n.b(o.a.accentSubtle,o.a.conversationAccent,"border-transparent"),headerUpgrade:"border-transparent bg-transparent text-text-header-upgrade not-disabled:not-aria-disabled:hover:bg-background-header-upgrade-hover focus-visible:bg-background-header-upgrade-hover data-[state=open]:bg-background-header-upgrade-hover",upgrade:"border-transparent bg-[light-dark(var(--blue-a25),--alpha(var(--blue-100)/15%))] text-[color:light-dark(var(--blue-500),var(--blue-50))] not-disabled:not-aria-disabled:hover:bg-[light-dark(--alpha(var(--blue-400)/9%),--alpha(var(--blue-100)/20%))] data-[state=open]:bg-[light-dark(--alpha(var(--blue-400)/9%),--alpha(var(--blue-100)/20%))]",upgradeAccent:"border-transparent bg-[light-dark(--alpha(var(--blue-400)/9%),--alpha(var(--blue-100)/15%))] text-[color:light-dark(var(--chatgpt-blue-400),var(--chatgpt-blue-200))] not-disabled:not-aria-disabled:hover:bg-[light-dark(var(--blue-a50),--alpha(var(--blue-100)/20%))] data-[state=open]:bg-[light-dark(var(--blue-a50),--alpha(var(--blue-100)/20%))]",composerPrimary:"bg-composer-primary browser:not-disabled:not-aria-disabled:hover:bg-background-composer-primary/90 desktop:not-disabled:not-aria-disabled:active:bg-background-composer-primary/90 data-[state=open]:bg-background-composer-primary/90 text-composer-primary border-transparent",composerSecondary:"text-default bg-text/5 browser:not-disabled:not-aria-disabled:hover:bg-text/10 desktop:not-disabled:not-aria-disabled:active:bg-text/10 data-[state=open]:bg-text/10 border-transparent",composerSurface:"border-transparent bg-(--color-background-primary-soft)/90 text-default shadow-(--elevation-composer) dark:bg-surface-elevated dark:shadow-(--elevation-composer-dark) not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover light:[:where(:root[data-codex-os=win32].electron-opaque)_&]:bg-(--color-background-primary-soft) forced-colors:shadow-none forced-colors:outline forced-colors:outline-[CanvasText]",cardAction:"border-subtle bg-surface-card text-default not-disabled:not-aria-disabled:active:opacity-80",danger:"bg-danger-soft-alpha not-disabled:not-aria-disabled:hover:bg-danger-soft-alpha-hover text-danger-soft-alpha border-transparent",dangerSolid:"bg-danger-solid not-disabled:not-aria-disabled:hover:bg-danger-solid/90 text-danger-solid border-transparent",dangerOutline:"border-danger bg-transparent text-danger not-disabled:not-aria-disabled:bordered-feedback:bg-(--color-background-danger-solid)/10",ghost:"text-tertiary desktop-or-browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover border-transparent",disclosure:"border-transparent bg-transparent text-tertiary",blockAction:"text-tertiary desktop-or-browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover desktop-or-browser:not-disabled:not-aria-disabled:hover:text-default data-[state=open]:bg-secondary-ghost-hover border-transparent",ghostAccent:"text-accent desktop-or-browser:not-disabled:not-aria-disabled:hover:bg-background-accent-ghost-hover data-[state=open]:bg-background-accent-ghost-hover border-transparent",ghostSubtle:"text-default desktop-or-browser:not-disabled:not-aria-disabled:hover:bg-background-neutral-soft-alpha data-[state=open]:bg-background-neutral-soft-alpha border-0",ghostAccentSubtle:"text-accent desktop-or-browser:not-disabled:not-aria-disabled:hover:bg-background-accent-soft-alpha data-[state=open]:bg-background-accent-soft-alpha border-0",ghostOutline:"border-transparent text-tertiary not-disabled:not-aria-disabled:hover:border-default not-disabled:not-aria-disabled:hover:bg-surface not-disabled:not-aria-disabled:hover:text-default not-disabled:not-aria-disabled:hover:shadow-sm data-[state=open]:border-default data-[state=open]:bg-surface data-[state=open]:text-default data-[state=open]:shadow-sm",ghostSecondary:"text-secondary desktop-or-browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover border-transparent",ghostSecondaryPillBackground:o.a.ghostSecondaryPillBackground,ghostDanger:"border-transparent text-default desktop-or-browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover desktop-or-browser:not-disabled:not-aria-disabled:hover:text-danger focus-visible:bg-secondary-ghost-hover focus-visible:text-danger",outlineActive:"border-default bg-text/10 not-disabled:not-aria-disabled:bordered-feedback:bg-text/15 data-[state=open]:bg-text/15 border",ghostActive:"text-default desktop-or-browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover aria-pressed:bg-secondary-ghost-hover border-transparent",toolbar:"text-(--color-text-toolbar-action) desktop-or-browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover border-transparent",ghostMuted:"not-disabled:not-aria-disabled:hover:bg-transparent data-[state=open]:bg-transparent desktop-or-browser:not-disabled:not-aria-disabled:hover:text-default border-transparent",ghostUserMessage:"text-user-message not-disabled:not-aria-disabled:hover:bg-transparent data-[state=open]:bg-transparent border-transparent",ghostTertiary:"text-tertiary not-disabled:not-aria-disabled:hover:bg-transparent data-[state=open]:bg-transparent desktop-or-browser:not-disabled:not-aria-disabled:hover:text-default border-transparent",mediaSolid:"border-transparent bg-media-foreground text-media-background not-disabled:not-aria-disabled:hover:bg-media-foreground/90 data-[state=open]:bg-media-foreground/90",mediaSubtle:"border-media-foreground/20 bg-media-control-background text-media-foreground not-disabled:not-aria-disabled:bordered-feedback:bg-media-control-hover data-[state=open]:bg-media-control-hover",mediaOverlay:"border-transparent bg-media-control-background text-media-foreground not-disabled:not-aria-disabled:hover:bg-media-control-hover focus:bg-media-control-hover data-[state=open]:bg-media-control-hover",mediaTranslucent:"border-transparent bg-media-background/20 text-media-foreground backdrop-blur-md backdrop-brightness-75 not-disabled:not-aria-disabled:hover:bg-media-background/30 focus-visible:bg-media-background/30 data-[state=open]:bg-media-background/30",imageSurface:"border-transparent bg-surface text-default not-disabled:not-aria-disabled:hover:bg-surface focus-visible:bg-surface data-[state=open]:bg-surface",outline:"border-default bg-background-neutral-soft-alpha not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover border",field:"border-default bg-primary-soft text-default not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover",mapSurface:"relative isolate border-transparent bg-surface text-default ring-1 ring-border after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-[inherit] not-disabled:not-aria-disabled:bordered-feedback:after:bg-secondary-ghost-hover data-[state=open]:after:bg-secondary-ghost-hover not-disabled:not-aria-disabled:aria-pressed:bordered-feedback:after:bg-current/10 aria-pressed:bg-primary-solid aria-pressed:text-primary-solid",outlineSurface:"border-default bg-surface not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover border",outlineSurfaceRaised:n.b(o.a.surfaceTint,"border-default bg-surface text-default shadow-sm border-hairline"),outlineCard:"border-button-outline bg-surface-card text-button-outline not-disabled:not-aria-disabled:bordered-feedback:bg-button-outline-hover data-[state=open]:bg-button-outline-hover not-disabled:not-aria-disabled:active:opacity-80",conversationFollowup:"border-default bg-surface text-default shadow-sm not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover border",conversationPill:"border-subtle bg-surface-card text-default shadow-card not-disabled:not-aria-disabled:bordered-feedback:border-transparent not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-ghost-hover data-[state=open]:border-transparent data-[state=open]:bg-secondary-ghost-hover dark:border-default dark:shadow-none",selectTrigger:"border-default bg-surface not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-ghost-hover data-[state=open]:bg-surface-elevated-secondary data-[state=open]:rounded-t-2xl data-[state=open]:rounded-b-none data-[state=open]:border-b-transparent border",outlineGhost:"border-default bg-transparent text-default browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover desktop:not-disabled:not-aria-disabled:active:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover",outlineGhostInset:"border-transparent bg-transparent text-default inset-ring-1 inset-ring-(--color-border) browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover desktop:not-disabled:not-aria-disabled:active:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover",outlineGhostMuted:"border-default bg-transparent text-tertiary browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover desktop:not-disabled:not-aria-disabled:active:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover",outlineSubtle:"border-subtle bg-transparent text-secondary not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-soft data-[state=open]:bg-secondary-soft",surveyCard:"border-subtle bg-transparent text-default not-disabled:not-aria-disabled:not-aria-pressed:bordered-feedback:bg-secondary-soft aria-pressed:bg-secondary-ghost-hover",selectionTile:"relative border-default bg-surface text-default not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-ghost-hover after:pointer-events-none after:absolute after:-inset-px after:rounded-[inherit] after:[corner-shape:inherit] aria-pressed:border-text aria-pressed:after:inset-ring-2 aria-pressed:after:inset-ring-text",primary:"border-default bg-primary-solid not-disabled:not-aria-disabled:bordered-feedback:bg-primary-solid-hover data-[state=open]:bg-primary-solid-hover text-primary-solid",solidNeutral:"border-default bg-neutral-solid not-disabled:not-aria-disabled:bordered-feedback:bg-text/80 data-[state=open]:bg-text/80 text-neutral-solid",chatgptPrimary:"border-transparent bg-primary-solid bg-clip-padding text-primary-solid not-disabled:not-aria-disabled:hover:bg-primary-solid-hover focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-text",shareDestination:"border-transparent bg-transparent text-secondary not-disabled:not-aria-disabled:hover:bg-transparent [&>.share-destination-icon]:bg-text/5 [&>.share-destination-icon]:text-default not-disabled:not-aria-disabled:hover:[&>.share-destination-icon]:bg-text/10 not-disabled:not-aria-disabled:active:[&>.share-destination-icon]:bg-text/10",secondary:"text-default bg-text/5 not-disabled:not-aria-disabled:hover:bg-text/10 data-[state=open]:bg-text/10 border-transparent",secondarySurface:n.b(o.a.surfaceTint,"border-default bg-surface text-default"),elevatedSurface:n.b(o.a.surfaceTint,"border-default bg-surface-elevated text-default"),tertiarySurface:"border-transparent bg-surface-tertiary text-default not-disabled:not-aria-disabled:hover:bg-surface-elevated data-[state=open]:bg-surface-elevated",tinted:"bg-current/10 not-disabled:not-aria-disabled:hover:bg-current/15 data-[state=open]:bg-current/15 border-transparent",choiceSelected:"border-transparent bg-neutral-solid bg-clip-padding text-neutral-solid not-disabled:not-aria-disabled:hover:bg-neutral-solid-hover focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-text",segmentedSelected:"text-default bg-segmented-selected not-disabled:not-aria-disabled:hover:bg-segmented-selected-hover data-[state=open]:bg-segmented-selected-hover border-transparent",segmentedInsetSelected:"border-transparent bg-surface text-default shadow-sm not-disabled:not-aria-disabled:hover:bg-surface not-disabled:not-aria-disabled:active:bg-surface data-[state=open]:bg-surface",segmentedFormSelected:"border-transparent bg-transparent text-default forced-colors:z-20 forced-colors:outline forced-colors:outline-[Highlight]",segmentedFormUnselected:"border-transparent bg-transparent text-secondary not-disabled:not-aria-disabled:hover:text-default data-[state=open]:text-default",segmentedFieldSelected:"border-transparent bg-surface text-default inset-ring-1 inset-ring-(--color-border) not-disabled:not-aria-disabled:hover:bg-surface not-disabled:not-aria-disabled:active:bg-surface data-[state=open]:bg-surface dark:border-default dark:bg-surface-elevated-secondary dark:bg-clip-padding dark:inset-ring-0 dark:not-disabled:not-aria-disabled:hover:bg-surface-elevated-secondary dark:not-disabled:not-aria-disabled:active:bg-surface-elevated-secondary dark:data-[state=open]:bg-surface-elevated-secondary"},s={catalogAction:"h-9 shrink-0 px-3.75 py-0 text-sm leading-none font-medium",catalogBack:"h-7 shrink-0 gap-1.5 px-2.25 py-0 text-sm leading-none font-medium",onboardingAction:"h-11.5 justify-center px-4 py-2 text-onboarding-body leading-4 font-medium",activityOption:"px-4 py-2 text-[14px] leading-4 font-medium",auth:"min-h-13 justify-center gap-2 px-5 py-3 text-base leading-6 font-medium",authUpsell:"min-h-11 justify-center gap-1.5 px-4 py-2 text-form-body font-medium",giftCard:"h-12 justify-center px-6 text-base leading-[26px] font-medium",compact:"h-6 px-2 py-0 text-xs leading-4",cardAction:"h-7 min-h-7 shrink-0 justify-center px-3 py-0 text-sm leading-5 font-medium pointer-coarse:min-h-10",composer:"h-token-button-composer px-(--padding-button-composer-inline,calc(var(--spacing)*2)) py-0 text-(length:--text-button-composer,var(--text-sm)) leading-(--line-height-button-composer,18px)",composerDictation:"h-(--spacing-token-button-composer) shrink-0 gap-0 border-0 p-0",composerWithBadge:"h-token-button-composer ps-2 pe-[calc((var(--spacing-token-button-composer)-var(--spacing)*5)/2-1px)] py-0 text-sm leading-[18px]",composerAuxiliary:"h-token-button-composer px-2 py-0 text-sm leading-[18px]",composerPermissions:"h-token-button-composer min-w-token-button-composer justify-center px-1.5 py-0 text-sm leading-[18px]",composerSm:"h-token-button-composer-sm px-1.5 py-0 text-sm leading-[18px]",composerSmLabel:"h-token-button-composer-sm px-2.5 py-0 text-sm leading-[18px]",default:"px-2 py-0.5 text-sm leading-[18px]",secondaryAction:"min-h-8.5 shrink-0 justify-center px-3 py-0 text-control-label",actionSm:"min-h-7 shrink-0 justify-center px-2.5 py-0 text-xs leading-4 font-medium pointer-coarse:min-h-10",sidebarOffer:"min-h-9 shrink-0 justify-center px-4 py-0 text-xs leading-5 font-medium pointer-coarse:min-h-10",dialog:"min-h-9 px-3 text-sm font-medium",dialogAction:"min-h-9 shrink-0 px-4 text-sm font-medium",formAction:"min-h-10.5 shrink-0 justify-center px-4 py-2 text-sm leading-5 font-medium",entityAction:"min-h-9 shrink-0 justify-center px-5 text-sm font-medium",businessProfileAction:"min-h-9 shrink-0 justify-center px-5 py-0 text-entity-action",responsiveDialogAction:"min-h-12 w-full shrink-0 justify-center px-6 py-3 text-base leading-6 font-medium sm:min-h-9 sm:w-auto sm:px-4 sm:py-0 sm:text-sm sm:leading-normal",modalPrimary:"min-h-12 justify-center border-0 px-6 py-3 text-[17px] leading-6 font-medium tracking-[-0.44px]",pageAction:"h-8 shrink-0 px-4 py-0 text-sm font-medium browser:h-9",addAction:"h-9 shrink-0 justify-center gap-1.5 border-0 ps-2 pe-4 py-0 text-sm leading-5 font-normal tracking-[-0.15px]",formDisclosure:"min-h-12 justify-start gap-1 border-0 px-3.5 py-0 text-form-body font-normal motion-safe:transition-[min-height] motion-safe:duration-relaxed motion-safe:ease-enter-snappy aria-expanded:min-h-10.5",formValue:"min-h-10 gap-2 border-0 px-0 py-0 text-form-body font-normal",entityRowAction:"min-h-9 shrink-0 justify-center gap-1.5 px-3 py-0 text-onboarding-body font-medium",recoveryAction:"min-h-9 shrink-0 justify-center px-3 text-sm leading-5 font-medium",panelAction:"min-h-12 shrink-0 justify-center px-8 text-sm leading-5 font-medium",detailAction:"min-h-10 justify-center px-4 text-base font-medium",setupAction:"min-h-11 justify-center px-5 text-sm font-medium",beaconAction:"min-h-11 justify-center px-4 text-sm font-medium",responsiveBeaconAction:"min-h-14 justify-center px-5 text-base font-semibold sm:min-h-11 sm:px-4 sm:text-sm sm:font-medium",takeoverHeroAction:"min-h-11 justify-center px-4 text-document leading-5 font-medium",expressiveBeaconAction:"min-h-9 justify-center px-5 text-document leading-5 font-medium",promotionalAction:"min-h-11.5 justify-center border-0 px-4 py-3.25 text-onboarding-body font-medium",promotionalLink:"min-h-9 justify-center border-0 px-0 py-2 text-onboarding-body font-semibold tracking-announcement-body underline decoration-from-font [text-underline-position:from-font]",workNux:"min-h-11 min-w-29 justify-center px-6 text-sm font-medium",workPopover:"min-h-8 justify-center px-3 text-sm font-normal",beaconCarousel:"h-9 min-w-30 justify-center px-4 text-sm font-medium",conversationFollowup:"h-10 shrink-0 px-4 py-0 text-sm leading-5",conversationFollowupStacked:"min-h-10 w-fit max-w-full shrink-0 justify-start px-4 py-2 text-start text-sm leading-5 [overflow-wrap:anywhere]",suggestedQuestion:"min-h-11 max-w-full gap-2 px-4 py-2 text-onboarding-body font-normal",conversationPill:"min-h-12 gap-1.5 px-4 py-3 text-base leading-5.5 font-medium",conversationPillAction:"min-h-9 px-3 py-0 text-base leading-5.5 font-medium",actionChip:"min-h-9 gap-1.5 border-0 py-2 ps-4 pe-2.5 text-[14px] leading-5 font-normal tracking-[-0.14px]",actionChipWithIcon:"min-h-11 gap-2 border-0 py-2 ps-2 pe-7 text-[14px] leading-5 font-normal tracking-[-0.14px] has-[>svg:last-child]:pe-2",paginationDot:"h-6 w-3.5 shrink-0 justify-center border-0 p-0",paginationSegment:"h-6 w-6 min-w-0 max-w-6 shrink justify-center border-0 p-0",dialogGhost:"min-h-9 gap-1.5 px-3 text-sm leading-5",messageChip:"min-h-(--height-token-message) gap-1.5 px-3 text-sm leading-5",avatarGroup:"h-full border-0 px-1 text-sm leading-5",avatarGroupAction:"h-full border-0 ps-0 pe-3 text-sm leading-5",entityHeader:"size-9 shrink-0 justify-center border-0 p-0 pointer-coarse:min-h-10 pointer-coarse:min-w-10",dragHandle:"h-7 w-6 shrink-0 justify-center p-0",formatToolbar:"h-7 border-0 px-1.5 py-0 text-sm leading-5",formatToolbarIcon:"size-7 shrink-0 justify-center border-0 p-0",field:"h-8 min-w-0 px-2 py-0 text-sm leading-4.5",fieldControl:"h-full w-8 shrink-0 justify-center border-0 p-0",fieldSegment:"h-8 min-w-0 justify-center border-0 px-2 py-0 text-sm leading-4.5 dark:border",icon:"electron:p-1 button-icon flex items-center justify-center p-0.5",iconCircle:"flex size-8 items-center justify-center p-0",iconCircleLg:"flex size-9 items-center justify-center p-0",iconTouch:"flex size-11 shrink-0 items-center justify-center p-0",iconCircleSm:"flex size-5 items-center justify-center p-0",iconLarge:"flex size-16 items-center justify-center p-0",iconMd:"flex size-5 items-center justify-center p-0.5 [&>svg]:icon-2xs",iconSm:"flex h-4 w-4 items-center justify-center p-0.5 [&>svg]:icon-2xs",imageToolbar:"h-9 gap-1.5 border-0 px-2 py-0 text-sm leading-5",imageAction:"h-9 justify-center border-0 px-3 py-0 text-sm leading-4.5 font-medium",imageActionIcon:"size-7 justify-center border-0 p-1",floatingAction:"h-14 justify-center overflow-clip border-0 px-6 py-0 text-sm leading-5 font-medium shadow-widget-inline",inline:"border-0 p-0",inputIcon:"size-9 justify-center border-0 p-0",inputSegment:"h-full w-10 shrink-0 justify-center border-e-border p-0",inputSelect:"h-full min-w-28 shrink-0 gap-2 border-0 px-3 text-sm",inputControl:"h-10 shrink-0 px-4 py-0 text-sm leading-5",formField:"h-9.5 min-w-0 px-3 py-2 text-sm leading-5 font-normal aria-invalid:border-text-danger aria-invalid:ring-2 aria-invalid:ring-text-danger/20",large:"px-5 py-2 text-base leading-[18px]",medium:"px-4 py-1.5 text-base leading-[18px]",menuRow:"h-7 px-2 py-0 text-xs leading-4",settingsSelect:"h-9 px-2 py-1 text-sm leading-none",settingsOption:"min-h-9 gap-2 px-2 py-2 text-sm leading-5",settingsAction:"h-7 px-2 py-0 text-base leading-5",shareDestination:"min-w-20 flex-col gap-3 border-0 p-0 text-xs max-sm:min-w-0",surveyOption:"gap-3 border-0 p-4 text-base leading-6 font-normal",surveyCard:"gap-3 p-4 text-sm leading-5 font-normal",selectionTile:"h-16 min-w-0 flex-col justify-center px-2 py-2 text-xs leading-4 font-normal",imageTile:"relative h-16 min-w-0 w-full justify-center overflow-hidden p-0",tabStripAction:"h-[calc(var(--spacing-token-button-composer)+6px)] px-2 py-0 text-base leading-[18px]",toolbar:"button-toolbar py-0 text-sm leading-[18px]",toolbarLabel:"button-toolbar py-0 text-sm leading-[18px]",conversationTitle:"h-(--spacing-token-button-composer) gap-1.5 border-0 px-conversation-title-inline py-0 text-conversation-title leading-5 font-[510]",headerUpsell:"h-8.5 px-3 py-0 text-sm leading-5 font-medium pointer-coarse:h-10"},l=new Set(["auth","authUpsell","conversationFollowupStacked","selectionTile","settingsOption","surveyCard","surveyOption"]),c=new Set(["default","compact"]),d=new Set(["inputSegment","fieldControl"]),u=new Set(["chatgptPrimary","choiceSelected"]),p=new Set(["ghost","ghostActive","toolbar"]),f=new Set(["actionChip","actionChipWithIcon","addAction","authUpsell","composerDictation","conversationPill","entityRowAction","headerUpsell","settingsOption","suggestedQuestion","surveyCard"]),h={full:"rounded-full",messageBubble:"rounded-[var(--message-bubble-radius,var(--radius-full))]",extraLarge:"rounded-2xl",large:"rounded-lg",small:"rounded-md"};r.d(t,{},{a:function(e){let{uniform:t=!1,uniformAtMobile:r=!1,unstyled:o=!1,allowShrink:g=!1,color:m="primary",contentLayout:b="default",radius:v="default",size:y="default",focusRing:x,disabledAppearance:k="dimmed",className:_,sizingLabels:w}=e,S=c.has(y),C="surface"!==x&&"native"!==x,I=t?h.full:n.b(a.a[y],{"[[data-settings-panel]_&]:rounded-button-toolbar":S,"browser:max-md:rounded-full":r});return n.b("no-drag cursor-interaction items-center select-none disabled:cursor-default aria-disabled:cursor-default","surface"===x&&"focus:outline-none focus-visible:bg-secondary-ghost-hover forced-colors:focus-visible:bg-[Highlight] forced-colors:focus-visible:text-[HighlightText] forced-colors:focus-visible:forced-color-adjust-none",{"focus-visible:outline-auto":"native"===x,"focus:outline-hidden":C&&!u.has(m)},"dimmed"===k&&("cardAction"===m?"disabled:opacity-50 aria-disabled:opacity-50":"disabled:opacity-40 aria-disabled:opacity-40"),"none"!==x&&C&&"focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",l.has(y)?"whitespace-normal":"whitespace-nowrap","balanced"===b?"grid grid-cols-[1fr_auto_1fr]":"flex",!o&&[{border:"addAction"!==y,"gap-1":!f.has(y),"gap-0.75":"headerUpsell"===y},"default"===v?I:h[v],i["segmentedInsetSelected"===m&&"fieldSegment"===y?"segmentedFieldSelected":m],p.has(m)&&"[[data-control-group]_&]:not-disabled:not-aria-disabled:active:bg-secondary-ghost-active",s[y],S&&"[[data-settings-panel]_&]:button-toolbar [[data-settings-panel]_&]:py-0 [[data-settings-panel]_&]:text-sm [[data-settings-panel]_&]:leading-[18px]","entityHeader"===y&&"ghostActive"===m&&"desktop-or-browser:group-data-[transparent=true]/entity-header:not-disabled:not-aria-disabled:hover:bg-surface group-data-[transparent=true]/entity-header:focus-visible:bg-surface group-data-[transparent=true]/entity-header:data-[state=open]:bg-surface","dropdown"===b&&"pe-1"],{"focus-visible:ring-inset":"fieldSegment"===y||"inset"===x||null==x&&d.has(y),"min-w-0":g,"min-w-0 max-w-full":null!=w,"aspect-square shrink-0 items-center justify-center !px-0":t,"browser:max-md:aspect-square browser:max-md:shrink-0 browser:max-md:justify-center browser:max-md:!px-0":r},_)}})}),L4lx:(function(e,t,r){r.d(t,{},{a:{catalogAction:"rounded-full",catalogBack:"rounded-lg",onboardingAction:"rounded-full",activityOption:"rounded-full",auth:"rounded-full",authUpsell:"rounded-full",giftCard:"rounded-full",compact:"rounded-button-action",cardAction:"rounded-full",default:"rounded-full",secondaryAction:"rounded-full",actionSm:"rounded-full",sidebarOffer:"rounded-full",dialog:"rounded-full",dialogAction:"rounded-full",formAction:"rounded-full",entityAction:"rounded-full",businessProfileAction:"rounded-full",responsiveDialogAction:"rounded-full",modalPrimary:"rounded-full",pageAction:"rounded-full",addAction:"rounded-full",formDisclosure:"rounded-xl",formValue:"rounded-md",recoveryAction:"rounded-full",panelAction:"rounded-full",detailAction:"rounded-full",setupAction:"rounded-full",beaconAction:"rounded-full",responsiveBeaconAction:"rounded-full",expressiveBeaconAction:"rounded-full",takeoverHeroAction:"rounded-full",promotionalAction:"rounded-full",promotionalLink:"rounded-full",workNux:"rounded-full",workPopover:"rounded-full",beaconCarousel:"rounded-full",conversationFollowup:"rounded-full",conversationFollowupStacked:"rounded-full",suggestedQuestion:"rounded-full",conversationPill:"rounded-full",conversationPillAction:"rounded-full",actionChip:"rounded-full",actionChipWithIcon:"rounded-full",paginationDot:"rounded-full",paginationSegment:"rounded-full",dialogGhost:"rounded-button-action",messageChip:"rounded-button-action",avatarGroup:"rounded-full",avatarGroupAction:"rounded-full",entityHeader:"rounded-full",entityRowAction:"rounded-full",dragHandle:"rounded-lg",formatToolbar:"rounded-md",formatToolbarIcon:"rounded-full",field:"rounded-lg",fieldControl:"rounded-none",fieldSegment:"rounded-lg",icon:"rounded-full",iconCircle:"rounded-full",iconCircleLg:"rounded-full",iconTouch:"rounded-full",iconCircleSm:"rounded-full",iconLarge:"rounded-2xl",iconMd:"rounded-full",iconSm:"rounded-full",inputSegment:"rounded-none",inputSelect:"rounded-none",inputControl:"rounded-xl",formField:"rounded-lg",imageToolbar:"rounded-full",imageAction:"rounded-lg",imageActionIcon:"rounded-full",floatingAction:"rounded-full",inline:"rounded-none",inputIcon:"rounded-s-lg rounded-e-none",large:"rounded-full",medium:"rounded-button-action",menuRow:"rounded-lg",settingsSelect:"rounded-md",settingsOption:"rounded-lg",settingsAction:"rounded-button-action",composer:"rounded-full",composerDictation:"rounded-full",composerWithBadge:"rounded-full",composerAuxiliary:"rounded-full",composerPermissions:"rounded-full",composerSm:"rounded-full",composerSmLabel:"rounded-full",shareDestination:"rounded-full",surveyOption:"rounded-lg",surveyCard:"rounded-xl",selectionTile:"rounded-xl",imageTile:"rounded-xl",tabStripAction:"rounded-lg",toolbar:"rounded-button-toolbar",toolbarLabel:"rounded-lg",conversationTitle:"rounded-[8px]",headerUpsell:"rounded-lg"}})}),ygO2:(function(e,t,r){var n=r("Kkz8"),a=r("tB0X"),o=r("FV4Q"),i=r("PsLZ"),s=r("vBkx"),l=r("DNTV"),c=r("RFM5"),d=r("BpVu");function u(e){let t,r,s,u,p,f,h,g,m,b,v,y,x,k,_,w,S,C,I,A,P,L,j=(0,a.c)(67);j[0]!==e?({uniform:k,uniformAtMobile:_,unstyled:w,allowShrink:t,color:m,contentLayout:b,radius:h,size:v,focusRing:p,disabled:y,disabledAppearance:u,className:s,children:r,sizingLabels:g,loading:x,...f}=e,j[0]=e,j[1]=t,j[2]=r,j[3]=s,j[4]=u,j[5]=p,j[6]=f,j[7]=h,j[8]=g,j[9]=m,j[10]=b,j[11]=v,j[12]=y,j[13]=x,j[14]=k,j[15]=_,j[16]=w):(t=j[1],r=j[2],s=j[3],u=j[4],p=j[5],f=j[6],h=j[7],g=j[8],m=j[9],b=j[10],v=j[11],y=j[12],x=j[13],k=j[14],_=j[15],w=j[16]);let E=void 0===m?"primary":m,R=void 0===b?"default":b,M=void 0===v?"default":v,N=void 0!==y&&y,O=void 0!==x&&x;if(j[17]!==t||j[18]!==r||j[19]!==s||j[20]!==E||j[21]!==R||j[22]!==N||j[23]!==u||j[24]!==p||j[25]!==O||j[26]!==f||j[27]!==h||j[28]!==M||j[29]!==g||j[30]!==k||j[31]!==_||j[32]!==w){I=Symbol.for("react.early_return_sentinel");e:{let e,a,m,b;S=l.a({color:E,contentLayout:R,focusRing:p,radius:h,size:M,disabledAppearance:u,className:s,uniform:k,uniformAtMobile:_,unstyled:w,allowShrink:t,sizingLabels:g});let v="imageActionIcon"===M||"floatingAction"===M?"icon":"icon-xxs";j[36]!==v?(e=(0,n.jsx)(c.a,{className:v}),j[36]=v,j[37]=e):e=j[37];let y=e;j[38]!==E||j[39]!==w?(a=w||"limited"!==E?null:(0,n.jsx)("svg",{className:d.a.limitedOutline,"aria-hidden":!0,focusable:"false",children:(0,n.jsx)("rect",{x:"0.5",y:"0.5",width:"calc(100% - 1px)",height:"calc(100% - 1px)",rx:"calc(var(--spacing-token-button-composer) / 2 - 0.5px)",fill:"none",stroke:"currentColor",strokeWidth:"1",strokeDasharray:"2 2"})}),j[38]=E,j[39]=w,j[40]=a):a=j[40];let x=O&&y,A=O&&"icon"===M?null:r;j[41]!==x||j[42]!==A||j[43]!==a?(m=(0,n.jsxs)(n.Fragment,{children:[a,x,A]}),j[41]=x,j[42]=A,j[43]=a,j[44]=m):m=j[44];let P=m;if(j[45]!==g||j[46]!==y||j[47]!==P?(b=null==g?P:(0,n.jsxs)("span",{className:"grid min-w-0 text-center whitespace-normal",children:[i.Children.map(g,e=>(0,n.jsxs)("span",{className:"invisible col-start-1 row-start-1 flex min-w-0 items-center justify-center gap-1","aria-hidden":!0,children:[y,(0,n.jsx)("span",{className:"min-w-0 break-words",children:e})]})),(0,n.jsx)("span",{className:"col-start-1 row-start-1 flex min-w-0 items-center justify-center gap-1",children:P})]}),j[45]=g,j[46]=y,j[47]=P,j[48]=b):b=j[48],C=b,"a"===f.as){let e,t,r,{as:a,renderLink:i,href:s,onClick:l,onAuxClick:c,onKeyDown:d,tabIndex:u,...p}=f,h=N||O;j[49]!==h||j[50]!==l?(e=e=>{h?e.preventDefault():l?.(e)},j[49]=h,j[50]=l,j[51]=e):e=j[51],j[52]!==h||j[53]!==c?(t=e=>{h?e.preventDefault():c?.(e)},j[52]=h,j[53]=c,j[54]=t):t=j[54],j[55]!==h||j[56]!==d?(r=e=>{h?("Enter"===e.key||" "===e.key)&&e.preventDefault():d?.(e)},j[55]=h,j[56]=d,j[57]=r):r=j[57];let g={...p,className:o.b(S,"button-link"),href:h?void 0:s,role:h?"link":p.role,"aria-disabled":h||p["aria-disabled"],tabIndex:h?-1:u,children:C,onClick:e,onAuxClick:t,onKeyDown:r};I=null==i||h?(0,n.jsx)("a",{...g,children:C}):i(g);break e}}j[17]=t,j[18]=r,j[19]=s,j[20]=E,j[21]=R,j[22]=N,j[23]=u,j[24]=p,j[25]=O,j[26]=f,j[27]=h,j[28]=M,j[29]=g,j[30]=k,j[31]=_,j[32]=w,j[33]=S,j[34]=C,j[35]=I}else S=j[33],C=j[34],I=j[35];if(I!==Symbol.for("react.early_return_sentinel"))return I;if(j[58]!==f){let{as:e,type:t,...r}=f;P=t,A=r,j[58]=f,j[59]=A,j[60]=P}else A=j[59],P=j[60];let D=P??"button",T=N||O;return j[61]!==S||j[62]!==C||j[63]!==A||j[64]!==D||j[65]!==T?(L=(0,n.jsx)("button",{type:D,className:S,disabled:T,...A,children:C}),j[61]=S,j[62]=C,j[63]=A,j[64]=D,j[65]=T,j[66]=L):L=j[66],L}r("Lmfn"),r.d(t,{},{a:function(e){let t,r=(0,a.c)(2);return r[0]!==e?(t=(0,n.jsx)(u,{...e}),r[0]=e,r[1]=t):t=r[1],t},b:function(e){let t,r=(0,a.c)(26);if(null!=e.to){let t,a,o,i,l,c,d,p,f,h,g,m;return r[0]!==e?({to:f,state:p,replace:d,relative:l,reloadDocument:c,preventScrollReset:i,viewTransition:h,discover:a,prefetch:o,...t}=e,r[0]=e,r[1]=t,r[2]=a,r[3]=o,r[4]=i,r[5]=l,r[6]=c,r[7]=d,r[8]=p,r[9]=f,r[10]=h):(t=r[1],a=r[2],o=r[3],i=r[4],l=r[5],c=r[6],d=r[7],p=r[8],f=r[9],h=r[10]),r[11]!==a||r[12]!==o||r[13]!==i||r[14]!==l||r[15]!==c||r[16]!==d||r[17]!==p||r[18]!==f||r[19]!==h?(g=e=>(0,n.jsx)(s.g,{...e,to:f,state:p,replace:d,relative:l,reloadDocument:c,preventScrollReset:i,viewTransition:h,discover:a,prefetch:o}),r[11]=a,r[12]=o,r[13]=i,r[14]=l,r[15]=c,r[16]=d,r[17]=p,r[18]=f,r[19]=h,r[20]=g):g=r[20],r[21]!==t||r[22]!==g?(m=(0,n.jsx)(u,{...t,as:"a",renderLink:g}),r[21]=t,r[22]=g,r[23]=m):m=r[23],m}return r[24]!==e?(t=(0,n.jsx)(u,{...e,as:"a"}),r[24]=e,r[25]=t):t=r[25],t}})}),aqd9:(function(e,t,r){let n=new WeakMap,a="--decorative-animation-play-state";r.d(t,{},{a:function(e,t){let r;if(null==e)return;if("u"<typeof IntersectionObserver)return void t?.(!0);let o=e.ownerDocument,i=n.get(o);null==i&&(r=new Map,i={observer:new IntersectionObserver(e=>{for(let t of e)r.get(t.target)?.(t.isIntersecting)}),targets:r},n.set(o,i));let s=r=>{r?e.style.removeProperty(a):e.style.setProperty(a,"paused"),t?.(r)};return s(!1),i.targets.set(e,s),i.observer.observe(e),()=>{i.targets.delete(e),i.observer.unobserve(e),e.style.removeProperty(a),0===i.targets.size&&(i.observer.disconnect(),n.delete(o))}}})}),ZWS5:(function(e,t,r){r.d(t,{},{a:function(){return"u"<typeof document?"":document.documentElement?.dataset.iconSpriteUrl??""},b:function(e){return e},c:function(e){return"kind"in e&&"inline"===e.kind?e.preset:e}})}),Bbed:(function(e,t,r){var n=r("Kkz8"),a=r("tB0X"),o=r("jKGY"),i=r.n(o),s=r("PsLZ"),l=r("rBG6");r.d(t,{},{a:function(e){let t,r,o,{fallback:c=null,suspendToParent:d=!1,errorFallback:u=null,propagateLoadError:p=!1}=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};function f(){return null==t&&(t=Promise.resolve().then(e).then(e=>(r=e,e)).catch(e=>{throw t=void 0,e})),t}function h(){return null==r?f().then(()=>void 0):void 0}let g=(0,s.lazy)(async()=>{await o;try{return{default:await f()}}catch(e){if(p)throw e;return l.b(e instanceof Error?e:Error("Failed to load lazy component",{cause:e}),{tags:{operation:"lazy-component-load"}}),{default:function(t){return"function"==typeof u?u(t,e):u}}}});function m(){return r??g}return Object.assign(function(e){let t,r,o=(0,a.c)(6),[i]=(0,s.useState)(m);o[0]!==i||o[1]!==e?(t=(0,n.jsx)(i,{...e}),o[0]=i,o[1]=e,o[2]=t):t=o[2];let l=t;return o[3]!==l||o[4]!==e?(r=d?l:(0,n.jsx)(s.Suspense,{fallback:"function"==typeof c?c(e):c,children:l}),o[3]=l,o[4]=e,o[5]=r):r=o[5],r},{isLoaded:()=>null!=r,preload:h,prefetch:i()(()=>o=Promise.resolve(h()).catch(()=>void 0))})}})}),RFM5:(function(e,t,r){var n=r("Kkz8"),a=r("tB0X"),o=r("FV4Q"),i=r("y7gX"),s=r("aqd9");function l(e){return c(e,!0)}function c(e){let t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(null==e)return;let r=e.ownerDocument,n=!1,a=()=>n&&e.isConnected&&!r.hidden,o=()=>{t&&(e.style.animationPlayState=a()?"running":"paused"),a()&&queueMicrotask(()=>{if(!a())return;let t=e.getAnimations().find(e=>e instanceof CSSAnimation&&"spin"===e.animationName);t?.playState==="running"&&t.ready.then(()=>{a()&&!t.pending&&"running"===t.playState&&(t.startTime=0)},()=>{})})},i=t=>{t.target===e&&"spin"===t.animationName&&o()},l=s.a(e,e=>{n=e,o()});return r.addEventListener("visibilitychange",o),e.addEventListener("animationstart",i),()=>{n=!1,l?.(),t&&e.style.removeProperty("animation-play-state"),r.removeEventListener("visibilitychange",o),e.removeEventListener("animationstart",i)}}r.d(t,{},{a:function(e){let t,r,s,d=(0,a.c)(11),{as:u,Icon:p,iconAriaHidden:f,className:h,containerClassName:g,animateWhileUnfocused:m}=e,b=void 0===u?"div":u,v=p??i.a,y=void 0!==m&&m?l:c;return d[0]!==g?(t=o.b("inline-flex h-fit w-fit items-center justify-center leading-none contain-layout contain-paint contain-style motion-safe:animate-spin",g),d[0]=g,d[1]=t):t=d[1],d[2]!==v||d[3]!==h||d[4]!==f?(r=(0,n.jsx)(v,{className:h,"aria-hidden":f}),d[2]=v,d[3]=h,d[4]=f,d[5]=r):r=d[5],d[6]!==b||d[7]!==y||d[8]!==t||d[9]!==r?(s=(0,n.jsx)(b,{ref:y,"data-loading-indicator":"",className:t,children:r}),d[6]=b,d[7]=y,d[8]=t,d[9]=r,d[10]=s):s=d[10],s}})}),ZiSI:(function(e,t,r){var n=r("Kkz8"),a=r("FV4Q"),o=r("PsLZ"),i=r("Zvb5"),s=(r("IO5C"),r("F2qa"));r.d(t,{},{a:function(e){let{title:t=(0,n.jsx)(i.c,{id:"appServerCrash.recoveryTitle",defaultMessage:"ChatGPT hit a snag"}),description:r=(0,n.jsx)("p",{className:"text-base text-secondary",children:(0,n.jsx)(i.c,{id:"errorRecovery.retryDescription",defaultMessage:"Something went wrong. Try again to continue"})}),actions:l,compact:c=!1,embedded:d=!1,illustration:u=s,details:p,onRecoveryMount:f}=e;(0,o.useLayoutEffect)(()=>{f?.()},[f,!1]);let h=c?{heading:"h2",padding:"p-4",artwork:"size-20",gap:"gap-1",title:"text-base",action:"pt-2"}:{heading:"h1",padding:"p-6",artwork:"size-40 -translate-x-2",gap:"gap-3",title:"text-xl",action:"pt-4"},g=h.heading,m=d?{title:"text-balance",description:"text-center"}:{background:"bg-surface-recovery",height:"min-h-full",spacer:"flex-1 basis-0",description:"text-start"};return(0,n.jsx)("div",{className:a.b("flex size-full overflow-auto",m.background),children:(0,n.jsxs)("div",{className:a.b("m-auto flex w-full max-w-4xl flex-col items-center gap-2 text-center",m.height,h.padding),children:[(0,n.jsx)("div",{className:a.b("flex items-end",m.spacer),children:(0,n.jsx)("img",{className:a.b("object-contain select-none",h.artwork),src:u,alt:"",draggable:!1})}),(0,n.jsxs)("div",{className:a.b("flex max-w-md shrink-0 flex-col select-none",h.gap),role:"alert",children:[(0,n.jsx)(g,{className:a.b("font-semibold text-default",m.title,h.title),children:t}),(0,n.jsx)("div",{className:a.b("flex flex-col gap-3",m.description),children:r})]}),(0,n.jsxs)("div",{className:a.b("flex flex-col items-center gap-6",m.spacer),children:[(0,n.jsx)("div",{className:a.b("flex flex-wrap items-center justify-center gap-3",h.action),children:l}),p]})]})})}})}),H4Yu:(function(e,t,r){var n=r("Kkz8"),a=r("tB0X"),o=r("PsLZ"),i=r("Zvb5"),s=r("pBZz");r("icDB");var l=r("WFY2"),c=r("ygO2"),d=r("ZiSI"),u=r("tlEu");function p(){}function f(e){let t,r,s,d,p,f=(0,a.c)(10),{appHostDisconnected:h}=e,g=void 0!==h&&h,[m,b]=(0,o.useState)(!1);return f[0]!==g?(t=()=>{b(!0),l.a.info(g?"desktop_recovery.reload_requested":"root_error_boundary.retry");let e=new URL(u.b.getCurrentUrl());if(!g&&"https:"===e.protocol){e.searchParams.set(u.a,Date.now().toString()),u.b.replace(e.toString());return}u.b.reload()},r=g?(0,n.jsx)(i.c,{id:"errorRecovery.reloadWindow",defaultMessage:"Reload window"}):(0,n.jsx)(i.c,{id:"codex.errorBoundary.goHome",defaultMessage:"Try again"}),f[0]=g,f[1]=t,f[2]=r):(t=f[1],r=f[2]),f[3]!==m||f[4]!==t||f[5]!==r?(s=(0,n.jsx)(c.a,{size:"large",loading:m,onClick:t,children:r}),f[3]=m,f[4]=t,f[5]=r,f[6]=s):s=f[6],f[7]===Symbol.for("react.memo_cache_sentinel")?(d=!1,f[7]=d):d=f[7],f[8]!==s?(p=(0,n.jsxs)(n.Fragment,{children:[s,d]}),f[8]=s,f[9]=p):p=f[9],p}r.d(t,{},{a:f,b:function(e){let t,r,o,l=(0,a.c)(7),{appHostDisconnected:c}=e,u=void 0!==c&&c;return l[0]!==u?(t=u?(0,n.jsx)("p",{className:"text-base text-secondary",children:(0,n.jsx)(i.c,{id:"errorRecovery.appHostDisconnected",defaultMessage:"This window lost its connection to the desktop app. Reload the window to reconnect."})}):void 0,l[0]=u,l[1]=t):t=l[1],l[2]!==u?(r=(0,n.jsx)(f,{appHostDisconnected:u}),l[2]=u,l[3]=r):r=l[3],l[4]!==t||l[5]!==r?(o=(0,n.jsx)(i.h,{defaultLocale:"en-US",locale:"en-US",onError:p,children:(0,n.jsx)(d.a,{onRecoveryMount:s.c,description:t,actions:r})}),l[4]=t,l[5]=r,l[6]=o):o=l[6],o}})}),KAr1:(function(e,t,r){let n="enable_fast_owner_onboarding";r.d(t,{},{a:function(e){return e?.is_experiment_active===!0&&!0===e.is_user_in_experiment&&!!e.allocated_experiment_name?.trim()&&Array.isArray(e.explicit_parameters)&&e.explicit_parameters.includes(n)&&!0===e.value[n]},b:"1598823078",c:n})}),g5B3:(function(e,t,r){var n=r("vuOj"),a=r("X1mr"),o=r("hZax");let i="https://js.stripe.com/basil/stripe.js";r.d(t,{},{a:i,b:function(e){o.d(e,"1883649599",{disableExposureLog:!0}).get("checkout_loading_perf_enabled",!1)&&(0,n.preload)(i,{as:"script",nonce:a.c()})}})}),ibLK:(function(e,t,r){var n=r("tB0X"),a=r("PsLZ");function o(){return!1}r.d(t,{},{a:function(e){var t;let r,i,s=(0,n.c)(2);s[0]!==e?(r=null!=(t=e)&&"u">typeof window&&"function"==typeof window.matchMedia?window.matchMedia(t):null,i={getSnapshot:()=>r?.matches??!1,subscribe:e=>null==r?()=>{}:"function"==typeof r.addEventListener?(r.addEventListener("change",e),()=>r.removeEventListener("change",e)):(r.addListener(e),()=>r.removeListener(e))},s[0]=e,s[1]=i):i=s[1];let l=i;return(0,a.useSyncExternalStore)(l.subscribe,l.getSnapshot,o)}})}),yC2B:(function(e,t,r){r.d(t,{},{a:function(e){let t=new Intl.Locale(e);return"rtl"===(t.getTextInfo?.().direction??t.textInfo?.direction)?"rtl":"ltr"}})}),v4LA:(function(e,t,r){var n=r("Kkz8"),a=r("tB0X"),o=r("PsLZ"),i=r("z2i6");r.d(t,{},{a:function(e){return Object.assign(function(t){let r,o=(0,a.c)(2);return o[0]!==t?(r=(0,n.jsx)(i.a,{target:e,fallback:null,children:(0,n.jsx)(e,{...t})}),o[0]=t,o[1]=r):r=o[1],r},{isLoaded:e.isLoaded,preload:e.preload,prefetch:e.prefetch})},b:function(e){let t,r,i,s=()=>(null==t&&(t=Promise.resolve().then(e).then(e=>(r=e,{default:e})).catch(e=>{throw t=void 0,e})),t),l=(0,o.lazy)(s);function c(){return r??l}return Object.assign(function(e){let t,r=(0,a.c)(3),[i]=(0,o.useState)(c);return r[0]!==i||r[1]!==e?(t=(0,n.jsx)(i,{...e}),r[0]=i,r[1]=e,r[2]=t):t=r[2],t},{isLoaded:()=>null!=r,prefetch:()=>(null==i&&(i=s().then(()=>void 0).catch(e=>{throw i=void 0,e})),i)})}})}),z2i6:(function(e,t,r){var n=r("Kkz8"),a=r("tB0X"),o=r("PsLZ");r.d(t,{},{a:function(e){let t,r,i=(0,a.c)(7),{target:s,fallback:l,children:c}=e,d=s.isLoaded(),u=(0,o.useDeferredValue)(s,d?void 0:null),p=d||u===s,f=p?null:l,h=p?"visible":"hidden";return i[0]!==c||i[1]!==h?(t=(0,n.jsx)(o.Activity,{mode:h,children:c}),i[0]=c,i[1]=h,i[2]=t):t=i[2],i[3]!==l||i[4]!==f||i[5]!==t?(r=(0,n.jsxs)(o.Suspense,{fallback:l,children:[f,t]}),i[3]=l,i[4]=f,i[5]=t,i[6]=r):r=i[6],r}})}),Q9li:(function(e,t,r){let n=(r("Zvb5")).l({meetings:{id:"libraryNext.filters.meetings",defaultMessage:"Meetings"},pages:{id:"libraryNext.filters.pages",defaultMessage:"Pages"},uploaded:{id:"libraryNext.filters.uploaded",defaultMessage:"Uploaded"},generated:{id:"libraryNext.filters.generated",defaultMessage:"Generated"},images:{id:"libraryNext.filters.images",defaultMessage:"Images"},documents:{id:"libraryNext.filters.documents",defaultMessage:"Documents"},spreadsheets:{id:"libraryNext.filters.spreadsheets",defaultMessage:"Spreadsheets"},presentations:{id:"libraryNext.filters.presentations",defaultMessage:"Presentations"},pdfs:{id:"libraryNext.filters.pdfs",defaultMessage:"PDFs"}});r.d(t,{},{a:n})}),pCJ7:(function(e,t,r){r.d(t,{},{a:function(){let e=document.documentElement.dataset.codexCliVersion;if(null==e)throw Error("Missing Codex CLI version in browser document");return e}})}),LwKP:(function(e,t,r){let n="oai-epic-launch-changed",a=`
(() => {
  const key = "oai-epic-native-launch";
  let launch = null;
  try { launch = JSON.parse(sessionStorage.getItem(key) || "null"); } catch {}
  function save() {
    try {
      if (launch) sessionStorage.setItem(key, JSON.stringify(launch));
      else sessionStorage.removeItem(key);
    } catch { launch = null; }
  }
  function capture() {
    const fragment = window.location.hash;
    if (!fragment) return;
    window.history.replaceState(window.history.state, "", "/epic/launch");
    const params = new URLSearchParams(fragment.slice(1));
    const snapshot = params.get("snapshot");
    const workspace = params.get("workspace_id");
    launch = Array.from(params).length === (workspace ? 2 : 1) && (!workspace || /^[A-Za-z0-9_-]{1,128}$/.test(workspace)) && snapshot &&
      /^[A-Za-z0-9_-]{80,16384}={0,2}$/.test(snapshot)
      ? { snapshot, workspace, id: crypto.randomUUID(), messageId: null, draftId: null } : null;
    save();
  }
  if (window.location.pathname === "/epic/launch") capture();
  function pending() {
    return launch && !launch.draftId && new URLSearchParams(window.location.search).get("epic_launch") === launch.id
      ? launch.snapshot : null;
  }
  window.__oaiEpicNativeLaunch = {
    get: () => launch?.snapshot ?? null,
    workspace: () => launch?.workspace ?? null,
    destination: () => launch ? "/?surface=work&epic_launch=" + launch.id : "/epic/launch",
    pending,
    ownsMessage: (messageId) => launch?.messageId === messageId,
    metadata: (messageId, draftId) => {
      if (!launch) return;
      if (draftId != null) {
        if (launch.draftId ? launch.draftId !== draftId : !pending()) return;
        launch.draftId = draftId;
      } else if (launch.messageId !== messageId) return;
      const changed = launch.messageId !== messageId;
      launch.messageId = messageId;
      save();
      if (changed) window.dispatchEvent(new Event("${n}"));
      return launch ? { epic_launch_snapshot: launch.snapshot } : undefined;
    },
    claimAttachmentNotification: (expected) => {
      if (!launch || launch.snapshot !== expected || launch.attachmentNotified) return false;
      launch.attachmentNotified = true;
      save();
      return true;
    },
    clear: (expected) => {
      if (launch?.snapshot === expected || launch?.messageId === expected) {
        launch = null;
        save();
        window.dispatchEvent(new Event("${n}"));
      }
    }
  };
  window.addEventListener("hashchange", () => {
    if (window.location.pathname !== "/epic/launch" || !window.location.hash) return;
    capture();
    window.dispatchEvent(new Event("${n}"));
  });
})();
`;r.d(t,{},{a:a,b:n,c:"/epic/launch"})}),NYOq:(function(e,t,r){var n=r("PsLZ"),a=r("X1mr"),o=r("KAr1"),i=r("cX6x");let s=(0,n.createContext)(null);r.d(t,{},{a:s,b:function(){try{var e;let t=i.d(o.b);if(!t||"id_type"in t&&"userID"!==t.id_type||!o.a(t))return;let r=a.getClientBootstrap({optional:!0}),n=r?.session?.user?.id,s=r?.session?.account;if(n&&s?.id&&(e=s,"workspace"!==e.structure?["free","plus","pro","go"].includes(e.planType??""):"team"===e.planType&&!e.isFedrampCompliantWorkspace&&(e.computeResidency??"no_constraint")==="no_constraint"&&(e.residencyRegion??"no_constraint")==="no_constraint")&&r.statsigPayload.user.userID===n)return{userId:n,accountId:s.id,business:"workspace"===s.structure}}catch{return}}})}),W0bA:(function(e,t,r){var n=r("v4LA"),a=r("tr2K");let o=n.b(async()=>{a.d("editor_import_started");let{PageEditorContent:e}=await Promise.all([r.e(680612),r.e(878089),r.e(403331),r.e(577284),r.e(736201),r.e(593424),r.e(602065),r.e(344106),r.e(505159),r.e(412512),r.e(405789),r.e(264022),r.e(425075),r.e(569553),r.e(170313),r.e(528251),r.e(194218),r.e(10304),r.e(562061),r.e(922191),r.e(445347),r.e(886701),r.e(414749),r.e(929323),r.e(373265),r.e(502058),r.e(679827),r.e(208463),r.e(128956),r.e(133329),r.e(341408),r.e(150862),r.e(140987),r.e(943252),r.e(374470),r.e(298839),r.e(87605),r.e(428587),r.e(813452),r.e(704751),r.e(462367),r.e(145573),r.e(876223),r.e(869590),r.e(531161),r.e(111967),r.e(371653),r.e(195472),r.e(398752),r.e(633784),r.e(13232),r.e(481019),r.e(205593),r.e(650164),r.e(93229),r.e(926856),r.e(233836),r.e(90543),r.e(505302),r.e(849115),r.e(1382),r.e(947653),r.e(762290),r.e(671643),r.e(673492),r.e(875294),r.e(227311),r.e(944109)]).then(()=>r("Zgd0"));return a.d("editor_import_completed"),e}),i=n.b(async()=>(await Promise.all([r.e(680612),r.e(878089),r.e(403331),r.e(577284),r.e(736201),r.e(593424),r.e(602065),r.e(344106),r.e(505159),r.e(412512),r.e(405789),r.e(264022),r.e(425075),r.e(569553),r.e(170313),r.e(528251),r.e(194218),r.e(10304),r.e(562061),r.e(445347),r.e(886701),r.e(414749),r.e(929323),r.e(373265),r.e(502058),r.e(679827),r.e(208463),r.e(133329),r.e(341408),r.e(140987),r.e(943252),r.e(374470),r.e(298839),r.e(87605),r.e(428587),r.e(229876),r.e(462367),r.e(145573),r.e(876223),r.e(869590),r.e(531161),r.e(111967),r.e(371653),r.e(195472),r.e(633784),r.e(13232),r.e(481019),r.e(205593),r.e(650164),r.e(431822),r.e(6612)]).then(()=>r("Fmgq"))).SitePage);r.d(t,{},{a:o,b:i,c:function(){Promise.all([Promise.all([r.e(680612),r.e(878089),r.e(403331),r.e(577284),r.e(736201),r.e(593424),r.e(602065),r.e(344106),r.e(505159),r.e(412512),r.e(405789),r.e(264022),r.e(425075),r.e(569553),r.e(418851),r.e(109308),r.e(399565),r.e(170313),r.e(528251),r.e(194218),r.e(476710),r.e(10304),r.e(562061),r.e(119926),r.e(922191),r.e(445347),r.e(886701),r.e(414749),r.e(929323),r.e(373265),r.e(404092),r.e(445917),r.e(502058),r.e(679827),r.e(315214),r.e(689765),r.e(208463),r.e(176084),r.e(133329),r.e(341408),r.e(596806),r.e(140987),r.e(943252),r.e(443865),r.e(374470),r.e(298839),r.e(613532),r.e(279391),r.e(87605),r.e(428603),r.e(975566),r.e(109791),r.e(428587),r.e(493403),r.e(134866),r.e(462367),r.e(145573),r.e(876223),r.e(869590),r.e(531161),r.e(111967),r.e(371653),r.e(195472),r.e(633784),r.e(412992),r.e(13232),r.e(891706),r.e(481019),r.e(205593),r.e(650164),r.e(93229),r.e(431822),r.e(926856),r.e(233836),r.e(90543),r.e(1382),r.e(287653),r.e(490144),r.e(762290),r.e(671643),r.e(881304),r.e(673492),r.e(895811),r.e(451846)]).then(()=>r("SdbN")),Promise.all([r.e(680612),r.e(878089),r.e(403331),r.e(577284),r.e(736201),r.e(593424),r.e(602065),r.e(344106),r.e(505159),r.e(412512),r.e(405789),r.e(264022),r.e(425075),r.e(569553),r.e(170313),r.e(194218),r.e(10304),r.e(562061),r.e(445347),r.e(886701),r.e(414749),r.e(929323),r.e(373265),r.e(502058),r.e(679827),r.e(208463),r.e(133329),r.e(341408),r.e(140987),r.e(943252),r.e(374470),r.e(298839),r.e(87605),r.e(428587),r.e(668328),r.e(145573),r.e(876223),r.e(869590),r.e(531161),r.e(111967),r.e(371653),r.e(195472),r.e(633784),r.e(13232),r.e(481019),r.e(205593),r.e(650164),r.e(431822),r.e(181564)]).then(()=>r("urej")).then(e=>{let{LazyPageArtifactEditor:t}=e;return t.prefetch()}),Promise.all([r.e(680612),r.e(878089),r.e(403331),r.e(577284),r.e(736201),r.e(593424),r.e(602065),r.e(344106),r.e(505159),r.e(412512),r.e(405789),r.e(264022),r.e(425075),r.e(569553),r.e(922191),r.e(886701),r.e(128956),r.e(150862),r.e(93229),r.e(90543),r.e(505302),r.e(742549),r.e(729251)]).then(()=>r("gDwz")),Promise.all([r.e(878089),r.e(577284),r.e(593424),r.e(602065),r.e(344106),r.e(505159),r.e(412512),r.e(405789),r.e(264022),r.e(425075),r.e(886701)]).then(()=>r("e71N")).then(e=>{let{VisualizationDirectiveRenderer:t}=e;return t.prefetch()}),null!=window.electronBridge?Promise.all([Promise.all([r.e(680612),r.e(878089),r.e(403331),r.e(577284),r.e(736201),r.e(593424),r.e(602065),r.e(344106),r.e(505159),r.e(412512),r.e(405789),r.e(264022),r.e(425075),r.e(569553),r.e(922191),r.e(886701),r.e(128956),r.e(150862),r.e(93229),r.e(90543),r.e(505302),r.e(742549),r.e(117676)]).then(()=>r("JJcD")),Promise.all([r.e(878089),r.e(403331),r.e(577284),r.e(736201),r.e(593424),r.e(602065),r.e(344106),r.e(505159),r.e(412512),r.e(405789),r.e(264022),r.e(425075),r.e(418851),r.e(109308),r.e(399565),r.e(886701)]).then(()=>r("QTsd")).then(e=>{let{SharedVisualizationFramesGate:t}=e;return t.prefetch()})]):void 0]).catch(()=>void 0)},d:function(){o.prefetch().catch(()=>void 0)}})}),qPPq:(function(e,t,r){class n extends Error{reason;constructor(e,t){super(`page_generation_${e}`,t),this.reason=e,this.name="PageGenerationError"}}r.d(t,{},{a:class extends n{constructor(){super("changed")}},b:n,c:class extends Error{constructor(){super("page_generation_task_uncertain"),this.name="PageGenerationTaskUncertainError"}},d:class extends n{conversationId;constructor(e){super("not-sent"),this.conversationId=e}}})}),cGnG:(function(e,t,r){var n=r("Zvb5"),a=r("Q9li");let o=n.k({id:"space.list.title",defaultMessage:"Space"}),i=n.l({search:{id:"space.directory.search",defaultMessage:"Search spaces"},noMatches:{id:"space.directory.noMatches",defaultMessage:"No matching spaces"}}),s={...n.l({pages:{id:"space.list.pagesTab",defaultMessage:"Pages"},presentations:{id:"space.home.slidesTitle",defaultMessage:"Slides"},spreadsheets:{id:"space.home.artifactTabs.sheets",defaultMessage:"Sheets"},sites:{id:"codex.space.sites.title",defaultMessage:"Sites"}}),images:a.a.images};r.d(t,{},{a:"ChatGPT Space",b:o,c:i,d:s})}),ZunA:(function(e,t,r){r.d(t,{a:()=>c,b:()=>l,c:()=>f,d:()=>p,e:()=>u,f:()=>d});var n=r("FHPz"),a=r("qPPq"),o=r("rKAD");class i{pageId;hostSessionId;transport;preview=null;freshRootSelection=!0;canPreviewVisit(e){return this.freshRootSelection&&"connected"===this.snapshot.status&&this.snapshot.connection.navigation?.visitId===e}selectionHint=null;get pendingSelection(){return this.selectionHint}snapshot={status:"connecting"};listeners=new Set;messages=new Set;incoming=new Map;completed=new Set;viewedOperations=new Set;pending=new Map;unsubscribe;connection=null;authentication=null;auth=null;takeSettings;opening;generation=new AbortController;attachmentId;prewarmAttachments=null;navigation;pendingCommentTarget;commentSaveRecoveries=new Map;constructor(e,t,r,n=null){this.pageId=e,this.hostSessionId=t,this.transport=r,this.navigation={composerAvailable:!1,history:e===o.i?[]:[{pageId:e,blockId:n,key:crypto.randomUUID()}],visitId:crypto.randomUUID(),active:e!==o.i},this.unsubscribe=r.subscribe(this.receive)}getSnapshot=()=>this.snapshot;getNavigation=()=>this.navigation;clearCommentTarget(){null!=this.navigation.commentTarget&&(this.navigation={...this.navigation,commentTarget:void 0},this.notify())}applyCommentTarget(){let e=this.pendingCommentTarget,t="connected"===this.snapshot.status&&this.navigation.active;if(null==e||!t)return!1;this.pendingCommentTarget=void 0;let{attachmentId:r,visitId:n,...a}=e;return!!(this.supports("nativePageCommentTarget")&&r===this.attachmentId&&n===this.navigation.visitId&&!this.completed.has(a.requestId))&&(this.rememberRequest(a.requestId),this.navigation={...this.navigation,commentTarget:a},!0)}openCommentThread(e){let t=o.b.safeParse(e);t.success&&(this.pendingCommentTarget=t.data,this.applyCommentTarget()&&this.notify())}publishPrewarmReady(){this.pageId===o.i&&null==this.prewarmAttachments&&"connected"===this.snapshot.status&&null!=this.auth&&(this.prewarmAttachments=new Set,this.publish({type:"lifecycle",status:"prewarmReady"}))}getPageVisit(e){return this.navigation.active&&this.navigation.history.at(-1)?.pageId===e?this.navigation.visitId:void 0}getPageViewOperation(e){if(e===o.i||"ios"===this.transport.platform&&this.pageId!==o.i&&e!==this.pageId)return;let t=this.snapshot,r=this.getPageVisit(e);if("connected"!==t.status||null==r||null==this.auth)return"pending";if(("android"===this.transport.platform||this.pageId===o.i)&&(e!==(t.connection.navigation?.history[0]?.pageId??this.pageId)||1!==this.navigation.history.length))return;let n=t.connection.context.pageOpenOperationId;if(null==n)return;let a=this.generation;return{id:n,claim:()=>!(this.generation!==a||this.getPageVisit(e)!==r||this.viewedOperations.has(n))&&(this.viewedOperations.add(n),!0)}}openPage(e,t,r){if(!this.supports("pageNavigation"))return!1;if(!this.navigation.active||r!==this.navigation.visitId)return!0;let n=o.k.safeParse({pageId:e,blockId:t,key:crypto.randomUUID()});return!!n.success&&100!==this.navigation.history.length&&(this.changeNavigation([...this.navigation.history,n.data]),!0)}recoverComment(e,t,r){let n={type:"commentSaveUnconfirmed",submittedCommentBody:r};this.pageId!==e||e===o.i||"ios"!==this.transport.platform&&("connected"!==this.snapshot.status||this.supports("pageNavigation")||this.getPageVisit(e)!==t)?this.publishPage(e,t,n):this.publish(n)}publishPage(e,t,r,n){return null!=t&&this.getPageVisit(e)===t&&this.preview?.allowsLifecycle(e,t,r)!==!1&&this.publish({...r,visitId:t},n)}captureCommentSaveRecovery(e,t,r){let n=this.navigation.history[0]?.key;return()=>{"android"!==this.transport.platform?this.recoverComment(e,r,t):this.navigation.history[0]?.key===n&&this.recoverCommentSave(e,t)}}recoverCommentSave(e,t){if("closed"===this.snapshot.status)return;let r={type:"commentSaveUnconfirmed",submittedCommentBody:t};e===this.pageId&&("android"!==this.transport.platform||this.navigation.active)?this.publish(r):"android"!==this.transport.platform||this.publishPage(e,this.getPageVisit(e),r)||this.commentSaveRecoveries.set(e,[...this.commentSaveRecoveries.get(e)??[],t])}changeNavigation(e){for(let e of this.incoming.values())e.abort();for(let e of this.pending.values())null!=e.visitId&&e.abort();this.navigation={history:e,visitId:crypto.randomUUID(),active:!0,composerAvailable:!1},"connected"===this.snapshot.status&&(this.snapshot={status:"connected",connection:{...this.snapshot.connection,context:{...this.snapshot.connection.context,bottomOverlayInset:0}}}),this.publish({type:"navigation",history:e,visitId:this.navigation.visitId}),this.notify(),this.replay("navigation")}replay(e){for(let t of this.messages)t({protocolVersion:1,type:"resume",reason:e,pageId:this.pageId,hostSessionId:this.hostSessionId,visitId:this.navigation.visitId});let t=this.navigation.history.at(-1)?.pageId;if(null!=t){let e=this.commentSaveRecoveries.get(t)??[];for(let r of(this.commentSaveRecoveries.delete(t),e))this.recoverCommentSave(t,r)}}subscribe=e=>(this.listeners.add(e),()=>{this.listeners.delete(e)});subscribeMessages(e){return this.messages.add(e),()=>{this.messages.delete(e)}}rememberRequest(e){if(this.completed.add(e),this.completed.size>100){let e=this.completed.values().next().value;null!=e&&this.completed.delete(e)}}acceptCommands(e,t,r,n){let a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:this.pageId,o=!0,i=new Set,s=this.subscribeMessages(s=>{if(s.type!==e||null==s.requestId||s.sessionId!==t)return;let l=this.getPageVisit(a),c=s.requestId;if(this.completed.has(c)||this.incoming.has(c))return;let d=e=>{this.publishPage(a,l,{type:"result",requestId:c,sessionId:t,..."string"==typeof e?{outcome:e}:e})};if(null==l||this.supports("pageNavigation")&&s.visitId!==l||this.incoming.size>=16)return void d("cancelled");let u=r.safeParse(s);if(!u.success)return void d("unsupported");let p=new AbortController;this.incoming.set(c,p),this.rememberRequest(c);let f=!1,h=e=>{f||(f=!0,clearTimeout(g),this.incoming.delete(c),i.delete(c),d(e))},g=setTimeout(()=>p.abort(),6e4);p.signal.addEventListener("abort",()=>h("cancelled"),{once:!0});try{let e=n(u.data,p.signal);"string"==typeof e||"outcome"in e?h(e):(o?i.add(c):p.abort(),e.then(h,()=>h("error")))}catch{h("error")}});return()=>{for(let e of(o=!1,s(),i))this.incoming.get(e)?.abort()}}supports(e){return"connected"===this.snapshot.status&&this.snapshot.connection.capabilities.includes(e)}getAuth(){return this.auth}connect(){if(null!=this.connection)return this.connection;let e=this.generation,t=this.attachmentId,n="android"===this.transport.platform,a=e=>{switch(e){case"nativePageAndroidCommentSelectionMenu":case"nativePageSelectionQuote":case"nativePageAndroidCommentSheet":return n;case"flushLocalEdits":case"nativePageCommentSheet":case"nativePageCommentTarget":case"pagePeopleHistory":case"nativePageCommentPeople":case"nativePageCommentTasks":case"nativePageCommentReceipts":case"nativePageCommentActions":return!n;case"nativePageAndroidSelectionMenu":return!1;default:return!0}};return this.connection=this.request("connect",n?o.e:o.e.extend({context:o.f.extend({bottomOverlayInset:o.f.shape.bottomOverlayInset.catch(0)})}),{capabilities:[...o.d,"documentCollaborators",..."ios"===this.transport.platform&&this.pageId===o.i&&null==t?["selectionPrefetch"]:[]].filter(a)},5e3).then(async n=>{if(e!==this.generation||n.platform!==this.transport.platform||"closed"===this.snapshot.status)throw Error("Native host connection is unavailable");if(this.pageId===o.i&&(!n.capabilities.includes("pageNavigation")||n.attachmentId!==t||(null==t?null!=n.navigation:null==n.navigation)))throw Error("Native Page shell connection is unavailable");let i="connecting"===this.snapshot.status?this.snapshot.previousConnection:null;if(null!=i&&(i.context.accountId!==n.context.accountId||i.context.userId!==n.context.userId||i.context.accountUserId!==n.context.accountUserId))throw Error("Native host identity changed");if(this.pageId===o.i&&null!=n.navigation){let t=this.preview?.selectionPrefetch.beforeCookieCheck(n),{checkBrowserPagePrewarmSession:a}=await Promise.all([r.e(878089),r.e(403331)]).then(()=>r("lwgk")),o=await a(n.context,e.signal);if(e!==this.generation)throw Error("Native host attachment changed");if(!o)throw this.publish({type:"lifecycle",status:"failed",visitId:n.navigation.visitId}),Error("Prewarmed Page authentication changed");t?.()}return n.capabilities=n.capabilities.filter(a),this.freshRootSelection=this.freshRootSelection&&("ios"===n.platform||o.n(n))&&(null==i||n.attachmentId===t)&&n.navigation?.history.length===1&&n.navigation.history[0]?.key!==i?.navigation?.history[0]?.key,this.attachmentId=n.attachmentId,this.pageId!==o.i&&n.capabilities.includes("pageNavigation")&&null!=n.navigation&&(this.navigation.history[0]?.key!==n.navigation.history[0]?.key&&this.commentSaveRecoveries.clear(),this.navigation={...n.navigation,active:this.navigation.active,composerAvailable:!1}),this.snapshot={status:"connected",connection:n},this.applyCommentTarget(),this.notify(),n}).catch(t=>{throw e===this.generation&&this.close(),t}),this.connection}authenticate(){let e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(null!=this.authentication)return this.authentication;if(!e&&null!=this.auth)return Promise.resolve(this.auth);let t=this.generation;return this.authentication=this.connect().then(async r=>{let{context:n}=r;if(t!==this.generation)throw Error("Native host attachment changed");let a=await this.request("session",o.c,{force:e});if(t!==this.generation)throw Error("Native host attachment changed");if(a.accountId!==n.accountId||a.userId!==n.userId)throw this.close(),Error("Native host identity changed");return this.auth=a,this.notify(),a}).finally(()=>{t===this.generation&&(this.authentication=null)}),this.authentication}request(e,t){let r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:15e3,a=arguments.length>4?arguments[4]:void 0,o=arguments.length>5?arguments[5]:void 0;if("closed"===this.snapshot.status||!this.navigation.active&&"connect"!==e&&"session"!==e||o?.aborted||this.pending.size>=16)return Promise.reject(Error("Native host request is unavailable"));let i=crypto.randomUUID();return new Promise((s,l)=>{let c=()=>{null!=p&&clearTimeout(p),o?.removeEventListener("abort",u),this.pending.delete(i)},d=()=>{c(),l(Error("Native host request was cancelled"))},u=()=>{d();try{this.publish({type:"cancel",requestId:i})}catch{}},p=null==n?void 0:setTimeout(u,n);o?.addEventListener("abort",u,{once:!0}),this.pending.set(i,{visitId:a,abort:u,cancel:d,receive:e=>{let r=t.safeParse(e);if(!r.success){"result"===e.type&&d();return}c(),s(r.data)}});try{this.publish({...r,type:e,requestId:i,visitId:a})}catch{d()}})}publish(e,t){if("closed"===this.snapshot.status)return!1;let r=JSON.stringify({...e,protocolVersion:1,pageId:this.pageId,hostSessionId:this.hostSessionId,attachmentId:this.attachmentId});return(null==t||!(r.length>t))&&(this.transport.send(r),!0)}close(){if("closed"!==this.snapshot.status){for(let e of(this.invalidateAttachment(),this.incoming.values()))e.abort();for(let e of this.pending.values())e.abort();this.selectionHint=null,this.snapshot={status:"closed"},this.navigation={...this.navigation,active:!1,composerAvailable:!1},this.pending.clear(),this.commentSaveRecoveries.clear(),this.auth=null,this.unsubscribe(),this.messages.clear(),this.notify()}}invalidateAttachment(){this.pendingCommentTarget=void 0;let e=this.generation;this.generation=new AbortController,e.abort()}notify(){for(let e of this.listeners)e()}receive=e=>{let t;if("closed"===this.snapshot.status||e.length>1048576)return;try{t=JSON.parse(e)}catch{return}let r=o.g.safeParse(t);if(!r.success)return;let n=r.data;if(n.pageId!==this.pageId||n.hostSessionId!==this.hostSessionId)return;if("prepareSelection"===n.type){if("ios"!==this.transport.platform||this.pageId!==o.i||null!=n.attachmentId||null!=n.visitId)return;let e=o.j.safeParse(n.selection);if(!e.success)return;let{cancelled:t,...r}=e.data;t?o.m(this.selectionHint,r)&&(this.selectionHint=null,this.preview?.selectionPrefetch.clear()):"connected"===this.snapshot.status&&null==this.attachmentId&&this.supports("selectionPrefetch")&&!o.m(this.selectionHint,r)&&(this.selectionHint=r,this.preview?.selectionPrefetch.prepare(r,this.snapshot.connection.context));return}if("cancel"===n.type){null!=n.requestId&&this.incoming.get(n.requestId)?.abort();return}if("resume"===n.type){if(this.pageId===o.i){let e=n.attachmentId;if(null==this.prewarmAttachments||null==e||0===e.length||this.prewarmAttachments.has(e))return;this.prewarmAttachments.add(e),this.selectionHint?.attachmentId!==e&&(this.selectionHint=null,this.preview?.selectionPrefetch.clear())}let e="connected"===this.snapshot.status?this.snapshot.connection:this.snapshot.previousConnection,t=this.auth;for(let e of(this.invalidateAttachment(),this.auth=null,this.authentication=null,this.incoming.values()))e.abort();for(let e of this.pending.values())e.cancel();this.freshRootSelection=!0,this.attachmentId=n.attachmentId,this.navigation={...this.navigation,commentTarget:void 0,active:!1,composerAvailable:!1},this.connection=null,this.snapshot={status:"connecting",previousConnection:e},this.notify();let r=this.generation;this.connect().then(async e=>{if(r!==this.generation)throw Error("Native host attachment changed");if(null!=t?this.auth=t:await this.authenticate(),r!==this.generation)return;let n=this.pageId===o.i?e.navigation:this.navigation;null==n?this.close():(this.navigation={...n,active:!0,composerAvailable:this.navigation.composerAvailable},this.applyCommentTarget(),this.notify(),this.selectionHint=null,this.preview?.selectionPrefetch.clear(),this.replay("reattachment"))}).catch(()=>{});return}if(null!=this.attachmentId&&n.attachmentId!==this.attachmentId)return;if("openCommentThread"===n.type)return void this.openCommentThread(n);if("hostViewport"===n.type){if("connected"!==this.snapshot.status||!this.supports("pageBottomScrollInset")||this.supports("pageNavigation")&&n.visitId!==this.navigation.visitId)return;let e=o.f.shape.bottomOverlayInset.unwrap().safeParse(n.bottomOverlayInset);e.success&&e.data!==this.snapshot.connection.context.bottomOverlayInset&&(this.snapshot={status:"connected",connection:{...this.snapshot.connection,context:{...this.snapshot.connection.context,bottomOverlayInset:e.data}}},this.notify());return}if("composerAvailability"===n.type){let e=this.pageId!==o.i||this.navigation.active||"connected"!==this.snapshot.status?this.navigation.visitId:this.snapshot.connection.navigation?.visitId;this.supports("nativePageComposer")&&(!this.supports("pageNavigation")||n.visitId===e)&&"boolean"==typeof n.available&&n.available!==this.navigation.composerAvailable&&(this.navigation={...this.navigation,composerAvailable:n.available},this.notify());return}if("hostAppearance"===n.type&&"connected"===this.snapshot.status){let e=o.f.shape.theme.safeParse(n.theme);e.success&&e.data!==this.snapshot.connection.context.theme&&(this.snapshot={status:"connected",connection:{...this.snapshot.connection,context:{...this.snapshot.connection.context,theme:e.data}}},this.notify());return}"suspend"===n.type&&(this.freshRootSelection=!1);let a=this.pageId===o.i&&null!=this.attachmentId&&!this.navigation.active;if("suspend"===n.type&&(a||this.supports("pageNavigation"))){for(let e of(a&&this.invalidateAttachment(),this.selectionHint=null,this.preview?.selectionPrefetch.clear(),this.incoming.values()))e.abort();for(let e of this.pending.values())e.cancel();this.navigation={...this.navigation,active:!1,composerAvailable:!1},this.notify();return}if("back"===n.type&&this.supports("pageNavigation")&&null!=n.requestId){if(this.completed.has(n.requestId))return;this.rememberRequest(n.requestId);let e=this.navigation.active&&n.visitId===this.navigation.visitId&&this.navigation.history.length>1;e&&this.changeNavigation(this.navigation.history.slice(0,-1)),this.publish({type:"result",requestId:n.requestId,outcome:e?"handled":"cancelled"});return}if(null!=n.requestId&&this.pending.get(n.requestId)?.receive(n),"connected"===this.snapshot.status)for(let e of this.messages)e(n)}}let s=null;function l(){if("u"<typeof window)return null;let e=new URLSearchParams(window.location.search),t=e.get("native_session"),r=/^\/mobile-page\/([^/]+)$/.exec(window.location.pathname)?.[1];if("1"!==e.get("mobile_embed")||null==t||null==r||r!==o.i&&!n.a.test(r))return null;if(null!=s&&(s.pageId!==r||s.hostSessionId!==t)&&(s.close(),s=null),null==s){let e=function(e){let t=e.PageNative;if(null!=t)return{platform:"android",send:e=>t.postMessage(e),subscribe(e){let r=t=>e(t.data);return t.onmessage=r,()=>{t.onmessage===r&&(t.onmessage=null)}}};let r=e.webkit?.messageHandlers?.PageNative;return null==r?null:{platform:"ios",send:e=>r.postMessage(e),subscribe:t=>(e.receivePageNativeMessage=t,()=>{e.receivePageNativeMessage===t&&delete e.receivePageNativeMessage})}}(window);if(null==e)return null;let n=new i(r,t,e,r===o.i?null:window.location.hash.slice(1)||null);s=n,window.addEventListener("pagehide",()=>{n.close(),s===n&&(s=null)},{once:!0})}return"closed"===s.getSnapshot().status?null:s}function c(){let e=l(),t=e?.getSnapshot(),r=e?.getAuth();return null!=e&&t?.status==="connected"&&null!=r?{...t.connection.context,...r,pageId:e.pageId,hostSessionId:e.hostSessionId}:null}function d(e,t){return e.subscribeMessages(e=>{"resume"===e.type&&t()})}function u(e,t){let r,n=l();if(n?.getPageVisit(e)==null)return()=>{};let a=document.createElement("canvas");a.width=a.height=1;let o=a.getContext("2d"),i=()=>{if(null==o)return;o.clearRect(0,0,1,1),o.fillStyle=getComputedStyle(document.documentElement).backgroundColor,o.fillRect(0,0,1,1),o.fillStyle=getComputedStyle(document.body).backgroundColor,o.fillRect(0,0,1,1);let[a,i,s,l]=o.getImageData(0,0,1,1).data;if(255!==l)return;let c=65536*a+256*i+s;c!==r&&(r=c,n.publishPage(e,t,{type:"appearance",backgroundRgb:c}))},s=new MutationObserver(i),c={attributes:!0,attributeFilter:["class","style","data-theme","data-mobile-page-platform"]};s.observe(document.documentElement,c),s.observe(document.body,c);let u=d(n,()=>{r=void 0,i()});return i(),()=>{s.disconnect(),u()}}async function p(e,t,r,n){if(e.getPageVisit(t)!==r||!e.supports("nativePagePrompt")||!e.getNavigation().composerAvailable)throw new a.b("unavailable");let{outcome:i}=await e.request("startPrompt",o.l,{prompt:n},void 0,r);if("draftConflict"===i)throw new a.a;if("handled"!==i)throw new a.b("not-sent")}async function f(e,t,r){if(null!=e&&("connected"!==e.getSnapshot().status||null==r||!e.getNavigation().active||r!==e.getNavigation().visitId))return"cancelled";if(null==e||!e.supports("file"===t.kind?"files":"navigation"))return"unsupported";try{return(await e.request("open",o.h,{target:t},6e4,r)).outcome}catch{return"closed"===e.getSnapshot().status?"cancelled":"error"}}}),rKAD:(function(e,t,r){var n=r("FHPz"),a=r("ALXX");let o=a.object({accountId:a.string().min(1),accountUserId:a.string().min(1),userId:a.string().min(1),appVersion:a.string().min(1),openingStartedMs:a.number().positive().optional(),canPrepareEditor:a.boolean().optional(),hasSelectedPreview:a.boolean().optional(),pageOpenOperationId:a.uuid().optional().catch(void 0),theme:a.enum(["light","dark"]),locale:a.string().min(1),bottomOverlayInset:a.number().nonnegative().default(0)}),i=a.object({protocolVersion:a.literal(1),type:a.string(),pageId:a.string(),hostSessionId:a.string(),requestId:a.string().optional(),attachmentId:a.string().optional(),visitId:a.string().optional()}).loose(),s=a.object({attachmentId:a.string().optional(),visitId:a.string().min(1),requestId:a.string().min(1).max(256),threadId:a.string().min(1).max(256),messageId:a.string().min(1).max(256).optional()}),l=a.object({pageId:a.string().regex(n.a),blockId:a.string().nullable().default(null),key:a.string().min(1)}),c=a.object({pageId:l.shape.pageId,attachmentId:a.string().min(1).max(128),visitId:a.string().min(1).max(128)}).extend({cancelled:a.literal(!0).optional()}),d=a.object({history:a.array(l).min(1).max(100),visitId:a.string().min(1)}),u=a.object({type:a.literal("connected"),platform:a.enum(["android","ios"]),capabilities:a.array(a.string()),context:o,attachmentId:a.string().optional(),navigation:d.optional()}),p=a.object({type:a.literal("session"),accountId:a.string().min(1),userId:a.string().min(1)}),f=a.object({type:a.literal("result"),outcome:a.enum(["handled","unsupported","error","cancelled"])}),h=a.discriminatedUnion("outcome",[f.extend({outcome:a.literal("handled"),actionId:a.string().min(1)}),f.extend({outcome:a.enum(["cancelled","unsupported","error"])})]),g=f.extend({outcome:f.shape.outcome.or(a.literal("draftConflict"))});r.d(t,{},{a:h,b:s,c:p,d:["loading","readableContent","pageNavigation","spaceNavigation","navigation","files","pageControls","pageBottomScrollInset","flushLocalEdits","nativeDashboardData","composerContext","sheetsComposerContext","sheetsComposerSelectionEvents","nativePageComposer","nativePagePrompt","nativePageSelectionMenu","nativePageAndroidCommentSelectionMenu","nativePageAndroidCommentSheet","nativePageSelectionAskInChat","nativePageSelectionQuote","nativePageImageSelectionMenu","imagePreviewVisibility","nativePageTitleSymbolPicker","nativePageCommentSheet","nativePageCommentTarget","pagePeopleHistory","nativePageCommentPeople","nativePageCommentTasks","nativePageCommentReceipts","nativePageCommentActions","nativePageCommentMenu","commentLinkReferences","nativePageBlockMenu","nativePageInsertMenu","nativePageInsertMenuAllowlist","nativePageDictation","nativePageSketch","nativePageSketchRecovery","nativePageSketchUpload","appearance"],e:u,f:o,g:i,h:f,i:"prewarm",j:c,k:l,l:g,m:function(e,t){return e?.pageId===t.pageId&&e.visitId===t.visitId&&e.attachmentId===t.attachmentId},n:function(e){return"android"===e.platform&&e.capabilities.includes("readableContent")&&e.capabilities.includes("pageNavigation")&&!!e.attachmentId&&null!=e.navigation}})}),kErH:(function(e,t,r){var n=r("Kkz8"),a=r("tB0X"),o=r("fLln"),i=r("PsLZ"),s=r("vBkx"),l=r("H4jP"),c=(r("uRcn"),r("YUHX")),d=r("qE1u");let u=()=>null,p=(0,i.createContext)(null),f=i.Suspense,h=o.c;r.d(t,{},{a:function(e){let t,r,s,c=(0,a.c)(9),{children:d,primary:u}=e,f=(0,i.useContext)(p),h=u?f?.composerId:null,g=h?l.a?.tracer:void 0,m=u?f:null;return c[0]!==d?(t=(0,n.jsx)(o.a,{name:"composer",children:d}),c[0]=d,c[1]=t):t=c[1],c[2]!==m||c[3]!==t?(r=(0,n.jsx)(p.Provider,{value:m,children:t}),c[2]=m,c[3]=t,c[4]=r):r=c[4],c[5]!==h||c[6]!==g||c[7]!==r?(s=(0,n.jsx)(o.d,{tracer:g,interactionId:h,children:r}),c[5]=h,c[6]=g,c[7]=r,c[8]=s):s=c[8],s},b:function(e){let t,r,n=(0,a.c)(8),{element:s,editable:c}=e,d=o.f();return n[0]!==c||n[1]!==s||n[2]!==d?.interactionId?(t=()=>{let e=d?.interactionId;if(!e||!c||!l.a?.tracer.isActive(e))return;let t=!0,r=null,n=l.a.tracer.subscribe(t=>{let{kind:n,interaction:a}=t;"interaction-ended"===n&&a.id===e&&r?.disconnect()}),a=()=>!!t&&!!l.a?.tracer.isActive(e)&&!!s.isConnected&&"true"===s.getAttribute("contenteditable")&&null==s.closest("[inert], [hidden]")&&(r?.disconnect(),l.a.composerReady(e),!0);return queueMicrotask(()=>{if(!(!t||!l.a?.tracer.isActive(e)||a())){r=new MutationObserver(a);for(let e=s;null!=e;e=e.parentElement)r.observe(e,{attributes:!0,attributeFilter:["inert","hidden","contenteditable"]})}}),()=>{t=!1,r?.disconnect(),n()}},n[0]=c,n[1]=s,n[2]=d?.interactionId,n[3]=t):t=n[3],n[4]!==c||n[5]!==s||n[6]!==d?(r=[d,s,c],n[4]=c,n[5]=s,n[6]=d,n[7]=r):r=n[7],(0,i.useLayoutEffect)(t,r),null},c:function(e){let t,r,n=(0,a.c)(5),{ready:o,failed:s}=e,c=(0,i.useContext)(p)?.id;return n[0]!==s||n[1]!==c||n[2]!==o?(t=()=>{c&&(s?l.a?.end(c,"failed","route_error"):o&&l.a?.contentReady(c))},r=[c,o,s],n[0]=s,n[1]=c,n[2]=o,n[3]=t,n[4]=r):(t=n[3],r=n[4]),(0,i.useLayoutEffect)(t,r),null},d:h,e:function(e){let t,r,n=(0,a.c)(6),{region:o,ready:s,failed:c}=e,d=void 0!==c&&c,u=(0,i.useContext)(p)?.id;return n[0]!==d||n[1]!==u||n[2]!==s||n[3]!==o?(t=()=>{u&&s&&l.a?.regionReady(u,o,d)},r=[u,o,s,d],n[0]=d,n[1]=u,n[2]=s,n[3]=o,n[4]=t,n[5]=r):(t=n[4],r=n[5]),(0,i.useLayoutEffect)(t,r),null},f:f,g:function(e){let t,r,i=(0,a.c)(3);return i[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,n.jsx)(o.b,{name:"route redirect"}),i[0]=t):t=i[0],i[1]!==e?(r=(0,n.jsxs)(n.Fragment,{children:[t,(0,n.jsx)(s.l,{...e})]}),i[1]=e,i[2]=r):r=i[2],r},h:function(e){let t,r,s,l,p=(0,a.c)(9),{destinationKey:f,children:h}=e;p[0]!==f?(t=()=>d.b(f),p[0]=f,p[1]=t):t=p[1];let g=t,m=(0,i.useContext)(c.a),b=(0,i.useSyncExternalStore)(d.g,g,u),v=b?.locationKey==null||m?.id===b.id?b:null;p[2]!==v?(r=()=>v?.commit(),s=[v],p[2]=v,p[3]=r,p[4]=s):(r=p[3],s=p[4]),(0,i.useLayoutEffect)(r,s);let y=v?.tracer,x=null==f?null:v?.id;return p[5]!==h||p[6]!==y||p[7]!==x?(l=(0,n.jsx)(o.d,{tracer:y,interactionId:x,children:h}),p[5]=h,p[6]=y,p[7]=x,p[8]=l):l=p[8],l},i:function(e){let t,r,l,p,f,h=(0,a.c)(12),{children:g}=e,{pathname:m,key:b}=s._();h[0]!==m?(t=()=>d.c(m),h[0]=m,h[1]=t):t=h[1];let v=(0,i.useSyncExternalStore)(d.g,t,u),y=v?.locationKey==null||v.locationKey===b?v:null,x=(0,i.useContext)(c.a)?.id,k=y?.commitAtRoute&&y.id!==x?y:null;h[2]!==k?(r=()=>k?.commit(),l=[k],h[2]=k,h[3]=r,h[4]=l):(r=h[3],l=h[4]),(0,i.useLayoutEffect)(r,l);let _=k?.tracer,w=k?.id;return h[5]!==g||h[6]!==_||h[7]!==w?(p=(0,n.jsx)(o.d,{tracer:_,interactionId:w,children:g}),h[5]=g,h[6]=_,h[7]=w,h[8]=p):p=h[8],h[9]!==y||h[10]!==p?(f=(0,n.jsx)(c.a.Provider,{value:y,children:p}),h[9]=y,h[10]=p,h[11]=f):f=h[11],f}})}),YUHX:(function(e,t,r){r("fLln");var n=r("PsLZ");let a=(0,n.createContext)(null),o=(0,n.createContext)(!1);r.d(t,{},{a:a,b:o,c:()=>null})}),TpZC:(function(e,t,r){var n=r("WFY2");r.d(t,{},{a:function(e){null!=e&&Promise.resolve(e).catch(e=>{n.a.warning("Desktop action failed",{safe:{},sensitive:{error:e}})})}})}),pt8I:(function(e,t,r){var n=r("ymNn");let a=`window.__codexSidebarLayout=(${(function(e,t){let r=(e,t)=>{let r=t.querySelector("[data-initial-dot-name]");r&&"string"==typeof e&&e.trim()&&(r.textContent="dot"===e.trim()?"Dot":e),t.hidden=!1};return new Promise(n=>{let a=setTimeout(()=>n(void 0),250),o=o=>{let i,s,l;clearTimeout(a);let c=e=>{if(o&&Object.hasOwn(o,e))return o[e];try{return JSON.parse(localStorage.getItem("codex:persisted-atom:"+e)??"null")}catch{return}},d=(e,t)=>null!=e&&"object"==typeof e?Reflect.get(e,t):void 0,{themeAccountId:u,themeUserId:p}=document.documentElement.dataset;if(u&&p){let e=JSON.stringify([u,p]);i=d(c("sidebar-customization-snapshots-v2"),e),s=d(c("sidebar-shortcut-overflow-v2"),e),l=c("cloud-aeon-profiles-v1:"+e)}let f=null!=l&&"object"==typeof l?Object.values(l).find(e=>{let t=d(e,"profile");return"available"===d(e,"status")&&!0===d(t,"is_primary")&&"personal"===d(t,"scope")&&"active"===d(t,"status")}):void 0,h=d(i,"pinOverrides");if(null==i&&u){let e=c("inline-sidebar-customization-state-by-account-id-v2");2===d(e,"version")&&(h=d(d(e,"visibilityByAccountId"),u))}let g=d(c("sidebar-custom-sections-v3"),u??""),m=d(g,"sectionOrder"),b=["pinned","chats","threads"],v=e=>"boolean"==typeof e?e:void 0,y=v(c("projectless-sidebar-chats-first-v1")),x=c("sidebar-visible-recents-sections"),k=v(d(d(x,"projects"),"chatgpt")),_=v(d(d(x,"projects"),"codex")),w=c("sidebar-collapsed-sections-v1"),S=v(d(w,"pinned")),C=u?d(c("chatgpt-sidebar-state-v2"),u):void 0,I=e=>Array.isArray(e)?e.length:void 0,A=I(d(C,"pinnedConversations")),P=I(d(C,"pinnedProjects")),L=(A??0)+(P??0);n({showPrimaryDot:null==f?void 0:r.bind(null,d(d(f,"profile"),"display_name")),...e(h,s,t),order:Array.isArray(m)?m.filter(e=>"string"==typeof e&&b.includes(e)):[],recentsFirst:y,list:"list"===c("chatgpt-work-flat-project-sidebar-mode-v2"),pinned:!1!==d(x,"pinned"),pinnedCollapsed:S??0===L,pinnedRows:L>0||null!=A&&null!=P?L:void 0,projects:k,codexProjects:_??"list"!==d(c("flat-project-sidebar-preferences-v1"),"mode"),chatsCollapsed:!0===d(w,"chats"),projectsCollapsed:!0===d(w,"threads")})};try{let e=indexedDB.open("codex-browser-host");e.onupgradeneeded=()=>e.transaction?.abort(),e.onblocked=e.onerror=()=>o(),e.onsuccess=()=>{let t=e.result;try{let e=t.transaction("records").objectStore("records").get("codex.browser.persistedAtomState");e.onsuccess=()=>o(e.result),e.onerror=()=>o()}catch{o()}finally{t.close()}}}catch{o()}})}).toString()})(${n.a.toString()},8);`,o=`(${(async function(e,t){let r=await t;if(null!=r){if(r.hiddenShortcuts.includes("builtin:orbit")){e.hidden=!0;return}e.hasAttribute("data-reserve-dot")&&(e.hidden=!1),r.showPrimaryDot?.(e)}}).toString()})(document.currentScript.parentElement, window.__codexSidebarLayout);`,i=`(${(async function(e,t){if(!t)return;e.style.visibility="hidden";let r=await t;if(e.style.visibility="",!r)return;let n="true"===e.dataset.supportsSectionPreferences,a="codex"===e.dataset.sidebarMode?r.codexProjects:(n?r.projects:void 0)??!r.list;if(e.hasAttribute("data-saved-layout"))return void e.querySelector('[data-section="threads"]')?.toggleAttribute("hidden",!a);let o=r.recentsFirst??"true"===e.dataset.recentsFirst,i=[...r.order.includes("pinned")?[]:["pinned"],...r.order,...o?["chats","threads"]:["threads","chats"]];for(let t of e.querySelectorAll("[data-section]")){let o=t.dataset.section;if(o){if(t.style.order=String(i.indexOf(o)),"pinned"===o){let{pinnedRows:a}=r;if("codex"===e.dataset.sidebarMode||!a||n&&!1===r.pinned)continue;t.hidden=!1,t.toggleAttribute("open",!r.pinnedCollapsed),t.dataset.appActionSidebarSectionCollapsed=String(r.pinnedCollapsed),t.querySelector("summary")?.addEventListener("click",()=>{t.dataset.toggled="",t.dataset.appActionSidebarSectionCollapsed=String(t.hasAttribute("open"))}),t.querySelectorAll("[data-pin-row]").forEach((e,t)=>{e.hidden=t>=a});continue}t.hidden="threads"===o&&!a,t.toggleAttribute("data-collapsed","chats"===o&&r.chatsCollapsed||"threads"===o&&r.projectsCollapsed)}}}).toString()})(document.currentScript.parentElement, window.__codexSidebarLayout);`,s=`(${(async function(e,t){if(!e||!t)return;let r="[data-initial-shortcuts] ~ ";e.insertRule(r+"* { visibility: hidden }");let{hiddenShortcuts:n,explicitShortcuts:a}=await t??{hiddenShortcuts:[],explicitShortcuts:[]};for(let t of(e.deleteRule(0),a?["[data-sidebar-destination]"+a.map(e=>`:not([data-sidebar-destination="${e}"])`).join("")]:n.map(e=>`[data-sidebar-destination="${e}"]`)))e.insertRule(`${r}${t}, ${r}:has(> ${t}) { display: none }`)}).toString()})(document.currentScript.previousElementSibling.sheet, window.__codexSidebarLayout);`;r.d(t,{},{a:o,b:i,c:s,d:a})}),ymNn:(function(e,t,r){r.d(t,{},{a:function(e,t,r){let n=e=>null!=e&&"object"==typeof e,a=n(e)?e:{},o=Object.keys(a),i=/^builtin:[a-z0-9-]{1,40}$/,s=o.filter(e=>i.test(e)&&!1===Reflect.get(a,e));if(n(t)){let e=Reflect.get(t,"pinOverrides"),r=Reflect.get(t,"ids");if(n(e)&&Array.isArray(r)&&Object.keys(e).length===o.length&&o.every(t=>Reflect.get(e,t)===Reflect.get(a,t))){for(let e of r)"string"==typeof e&&i.test(e)&&null==Reflect.get(a,e)&&s.push(e);return{hiddenShortcuts:s}}}let l=o.filter(e=>"builtin:orbit"!==e&&!0===Reflect.get(a,e));return{hiddenShortcuts:s,explicitShortcuts:l.length>=r?l.filter(e=>i.test(e)):void 0}}})}),IO5C:(function(e,t,r){r("GaA7"),r("TpZC"),r.d(t,{},{a:function(){return!1},b:function(e){return e.state?.restoredDesktopRoute===!0&&e.pathname.startsWith("/c/")},c:function(){}})}),hZax:(function(e,t,r){var n=r("tB0X"),a=r("pPqP"),o=r("fo2r"),i=r("PsLZ"),s=r("OMIV"),l=r("jBHQ");let c=(0,i.createContext)(!1);function d(){return p(),(0,a.useStatsigClient)()}function u(e,t,r){return e.getLayer(t,r)}function p(e){(0,i.useContext)(c)}r.d(t,{},{a:c,b:function(e,t){return e.checkGate(t)},c:function(e,t,r){return e.getExperiment(t,r)},d:u,e:function(e,t){let r,a=(0,n.c)(4),{getDynamicConfig:o}=d();return a[0]!==e||a[1]!==o||a[2]!==t?(r=o(e,t),a[0]=e,a[1]=o,a[2]=t,a[3]=r):r=a[3],r},f:function(e,t){let r,a=(0,n.c)(3),i=t?.disableExposureLog?l.a:s.e;return p("string"==typeof e),a[0]!==e||a[1]!==i?(r="boolean"==typeof e?e:{cache:"signal",resolve:(t,r)=>i.resolve(t,r,e),scope:i.scope},a[0]=e,a[1]=i,a[2]=r):r=a[2],o.z(r)},g:function(e){return p(),o.x(s.h,e)},h:d,i:function(){return d().client},j:function(e,t){let r,a=(0,n.c)(8),{client:o,getLayer:i}=d();return a[4]!==o||a[5]!==e||a[6]!==t?(r=u(o,e,t),a[4]=o,a[5]=e,a[6]=t,a[7]=r):r=a[7],r},k:function(){return d().isLoading},l:function(){return p(),(0,a.useStatsigUser)().user}})}),t7G8:(function(e,t,r){function n(e){return`@layer theme {${["light","dark"].map(t=>{let r=Object.entries(e[t]).map(e=>{let[t,r]=e;return`${t}:${r};`}).join(`
`);return`${"light"===t?':root:not([data-theme]), [data-theme=""], [data-theme="light"]':'[data-theme="dark"]'} {${r}}`}).join(`
`)}}`}r.d(t,{},{a:function(e,t){let r=n(t),a=e.head.querySelector("style[data-codex-app-themes]");return null==a&&((a=e.createElement("style")).dataset.codexAppThemes="",e.head.append(a)),a.textContent!==r&&(a.textContent=r),r},b:n})}),ncZO:(function(e,t,r){r.d(t,{a:()=>p.a,b:()=>p.b,c:()=>b,d:()=>h,e:()=>m,f:()=>g});var n=r("u91B"),a=r("Vqhh"),o=r("GNeG"),i=r("ygB0"),s=r("t7G8"),l=r("YGYV"),c=r("X3Ue");let d={850:"#dcdcdc",950:"var(--gray-fixed-75)",975:"var(--gray-fixed-50)"};function u(e,t){return`color-mix(in oklab, ${e}, oklab(from var(--wallpaper-average-color, ${e}) none a b / none) ${t}%)`}var p=r("lf1q");let f={"--app-color-text-foreground-tertiary":"var(--color-text-secondary)","--app-color-text-button-tertiary":"var(--color-text-secondary)","--app-color-icon-tertiary":"var(--app-color-icon-secondary)","--color-border-button-outline":"var(--gray-fixed-400)","--app-color-border-focus":"var(--app-color-text-foreground)","--color-ring":"var(--app-color-text-foreground)"};function h(e,t,r,n){return i.b(e,t,"browser",n,null==r?void 0:a.b(r,t).accent)}function g(e,t){let r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"codex",n=arguments.length>3?arguments[3]:void 0;return i.c(e,t,"browser",r,null==n?void 0:a.b(n,t).accent)}function m(e,t,r){let i=!(arguments.length>3)||void 0===arguments[3]||arguments[3],s=arguments.length>4&&void 0!==arguments[4]?arguments[4]:r;arguments.length>5&&arguments[5];let l=void e.accentSource,d="chatgpt"===e.accentSource?a.b(r??"default",t,i):null,u=a.e(r??"default")||"blue"===r,p=null==d?e:{...e,accent:d.accent},f=o.a(p,t),g=v(e,t),m={...f.variables,"--sidebar-upgrade-glass-ink":null!=d&&u?"var(--color-text-chat-accent-blue)":"color-mix(in srgb, var(--codex-theme-accent-color) 46%, var(--white))","--app-color-text-secondary":"initial","--app-color-text-primary-solid":"initial","--app-color-background-card":"initial","--app-color-ads-background-secondary":"initial","--app-color-ads-background-secondary-press":"initial","--app-color-ads-border-medium":"initial","--app-color-ads-text-primary":"initial",...g?c.b(t):{},"--color-image-generation-accent":"var(--color-accent)","--color-image-generation-text":"var(--color-text-accent)","--color-image-generation-foreground":"var(--color-text-on-accent)"},b=m["--app-color-background-primary-inverse"]??e.surface,y=a.a({theme:p,preset:h(void 0,t,void 0,e.presetId),variant:t,surface:b,selected:s,effectiveAccountAccent:null==d?void 0:r??"default",contentSurface:g?e.surface:f.surfaceUnder,defaultAccent:void 0});if(Object.assign(m,y.variables),(null==d||y.personalized)&&(m["--color-unread"]="var(--color-accent)"),y.personalized||null!=l?(m["--color-button-accent"]="var(--color-background-accent-solid)",m["--color-button-accent-hover"]="var(--color-background-accent-solid-hover)",m["--color-button-accent-active"]="var(--color-background-accent-solid-active)",m["--color-token-on-accent"]="var(--color-text-accent-solid)",m["--legacy-accent-link"]="initial"):y.editedSurface&&(m["--legacy-accent-link"]="var(--color-text-accent)"),null!=l){var x,k;let e,t,r;return{...m,...(x=l,k=i,e=`var(--color-chat-accent-${x})`,t=`var(--color-text-chat-accent-${x})`,r=`var(--color-text-on-chat-accent-${x}, var(--color-text-on-chat-accent))`,{...n.a,...n.f(e),"--codex-base-accent":e,"--color-accent":e,"--color-text-on-accent":r,"--color-background-accent-solid":e,"--color-background-accent-solid-hover":"var(--mobile-accent-action-hover)","--color-background-accent-solid-active":"var(--mobile-accent-action-active)","--color-text-accent-solid":r,"--color-text-accent":t,"--color-text-accent-hover":"var(--mobile-accent-text-hover)","--color-text-accent-soft":t,"--color-ring-accent":t,"--color-border-accent-outline":t,"--link-primary-text-color":t,"--link-primary-text-color-hover":"var(--mobile-accent-text-hover)","--app-color-background-accent":"var(--color-background-accent-soft-alpha)","--app-color-background-accent-hover":"var(--color-background-accent-soft-alpha-hover)","--app-color-background-accent-active":"var(--color-background-accent-soft-alpha-active)","--app-color-border-focus":t,"--app-color-icon-accent":t,"--app-color-text-accent":t,"--color-background-composer-primary":e,"--color-text-composer-primary":r,"--color-background-text-selection":"var(--color-background-accent-soft-alpha-active)","--color-background-attribution-highlight":"var(--color-background-accent-soft-alpha-hover)","--sidebar-upgrade-glass-ink":t,"--upgrade-promotion-foreground":t,"--user-message-background-luminance":"initial",...k&&{"--color-background-user-message":"var(--color-background-accent-soft-alpha)","--color-text-user-message":t}})}}let _=d?.userMessageBackground??f.accentBackground;return m["--user-message-background-luminance"]=String(function(e,t){let r=e=>[Number.parseInt(e.slice(1,3),16),Number.parseInt(e.slice(3,5),16),Number.parseInt(e.slice(5,7),16)],n=/^rgb\((\d+) (\d+) (\d+) \/ (\d+)%\)$/.exec(e),[a,i,s]=n?[Number(n[1]),Number(n[2]),Number(n[3])]:r(e),l=Math.round((n?Number(n[4])/100:1)*255)/255;if(1===l)return o.b({red:a,green:i,blue:s});let[c,d,u]=r(t),p=(e,t)=>Math.round(t+l*(e-t));return o.b({red:p(a,c),green:p(i,d),blue:p(s,u)})}(_,e.surface)),{...m,"--color-background-composer-primary":d?.submitBackground??e.accent,"--color-text-composer-primary":d?.submitText??"var(--color-text-on-accent)","--color-background-user-message":_,"--color-text-user-message":d?.userMessageText??e.ink,"--color-background-text-selection":d?.selection??f.accentBackgroundActive,"--color-background-attribution-highlight":d?.attributionHighlight??f.accentBackgroundActive,...null==d?{}:{"--app-color-background-accent":d.soft,"--app-color-background-accent-active":d.soft,"--app-color-background-accent-hover":d.soft,"--app-color-border-focus":d.accent,"--app-color-icon-accent":d.text,"--app-color-text-accent":d.text,"--upgrade-promotion-foreground":"light"===t&&u?"var(--codex-theme-accent-color)":"var(--codex-theme-accent-text)"}}}function b(e,t,r,n){let a=!(arguments.length>4)||void 0===arguments[4]||arguments[4],{selectedChatGptAccent:o=n,mobileColor:i,cacheBrowserTheme:c=!0,wallpaperTint:p=!1,highContrast:h=!1}=arguments.length>5&&void 0!==arguments[5]?arguments[5]:{},b=e.documentElement;b.dataset.theme=r,b.dataset.accentSource=t[r].accentSource??"custom";let y=t[r].presetId??"codex";b.dataset.appearancePreset=y;let x=v(t[r],r);function k(e){function r(r){let s=t[r],l=m((s.presetId??"codex")===e?s:g(void 0,r,e,n),r,n,a,o,i);return p&&"codex"===e&&function(e,t){let r="dark"===t?2:1.25;e["--wallpaper-tint-enabled"]="true",e["--wallpaper-chrome-fill"]=u(e["light"===t?"--app-color-background-surface-under":"--app-color-background-editor-opaque"],2.5);let n=u(e["--app-color-background-surface"],2.5);for(let t of(e["--app-shell-sidebar-docked-background"]=`color-mix(in srgb, ${n} 50%, transparent)`,e["--wallpaper-sidebar-text"]=u("var(--app-color-text-foreground)",6.25),"initial"===e["--app-color-text-secondary"]&&(e["--app-color-text-secondary"]=`color-mix(in srgb, ${e["--app-color-text-foreground"]} 65%, transparent)`),["--app-color-text-secondary","--app-color-text-foreground-secondary","--app-color-text-foreground-tertiary"]))e[t]=u(e[t],6.25);for(let[n,a]of Object.entries(e))(/^--app-color-background-(editor|elevated|control|surface-under|button-tertiary)/.test(n)||"--color-background-composer-action-bar"===n||"--color-background-callout-surface"===n||"dark"===t&&("--app-color-background-surface"===n||"--color-background-panel"===n||"--color-background-control-opaque"===n))&&(e[n]=u(a,r));for(let n of[0,25,50,75,100,150,200,250,300,350,400,450,500,550,600,650,700,750,800,850,900,925,950,975,1e3]){let a=`var(--gray-fixed-${n})`;"dark"===t&&(a=d[n]??`var(--gray-fixed-${1e3-n})`),e[`--gray-${n}`]=u(a,r)}}(l,r),h&&Object.assign(l,f),l}return{light:r("light"),dark:r("dark")}}b.classList.toggle("chatgpt-theme",x);let _=k(y),w=s.a(e,_);if(c)try{let n=t["light"===r?"dark":"light"].presetId??"codex";e.defaultView?.localStorage.setItem(l.a,JSON.stringify({accountId:b.dataset.themeAccountId??null,userId:b.dataset.themeUserId??null,css:w,accountAccent:o??null,alternateCss:n===y?void 0:s.b(k(n)),variant:r,light:{preset:t.light.presetId??"codex",chatGpt:v(t.light,"light")},dark:{preset:t.dark.presetId??"codex",chatGpt:v(t.dark,"dark")}}))}catch{}return _}function v(e,t){let r=c.a[t];return e.contrast===r.contrast&&e.ink===r.ink&&e.surface===r.surface}new WeakMap}),YGYV:(function(e,t,r){var n=r("NEWv");let a="codex.browser.appThemes.v1";function o(e){let{dataset:t}=e.documentElement;try{let r=e.defaultView?.localStorage.getItem(a),n=null==r?null:JSON.parse(r);return n?.accountId===(t.themeAccountId??null)&&n.userId===(t.themeUserId??null)?n:null}catch{return null}}r.d(t,{},{a:a,b:function(e,t){let r=e.documentElement;if(r.dataset.theme===t)return;r.dataset.theme=t;let n=o(e),a=n?.[t],i=e.querySelector("style[data-codex-app-themes]");if(null==i||"string"!=typeof n?.css||"boolean"!=typeof a&&("string"!=typeof a?.preset||"boolean"!=typeof a.chatGpt))return;let s=n.variant!==t&&"string"==typeof n.alternateCss?n.alternateCss:n.css;i.textContent!==s&&(i.textContent=s),"boolean"!=typeof a&&(r.dataset.appearancePreset=a.preset),r.classList.toggle("chatgpt-theme","boolean"==typeof a?a:a.chatGpt)},c:function(e,t){if("u"<typeof document||null==t)return null;let{dataset:r}=document.documentElement;if(r.themeAccountId!==e||r.themeUserId!==t)return null;let a=o(document);if(null==a)return null;if(void 0!==a.accountAccent)return n.b.find(e=>e===a.accountAccent)??null;let i=document.querySelector("style[data-codex-app-themes]")?.textContent;return null!=i&&(i===a.css||i===a.alternateCss)?void 0:null}})}),X3Ue:(function(e,t,r){var n=r("m8yg");r.d(t,{a:()=>n.a},{b:function(e){let t=(t,r)=>"dark"===e?r:t,r=n.a[e],a=t("#5d5d5d","#cdcdcd"),o=t("#8f8f8f","#afafaf"),i=t(r.ink,"#ffffff"),s=t("#ffffff","#303030"),l=t("#ffffff","#1b1b1b"),c=t("#f3f3f3","#303030"),d=t("#0000000d","#ffffff1a"),u=t("#0000001a","#ffffff0d"),p=t("#0000001a","#ffffff26"),f=t("#00000026","#ffffff33"),h=t("rgb(0 0 0 / 15%)","rgb(255 255 255 / 15%)"),g=t("#0000000d","#ffffff0d"),m=t("#ffffff","#0d0d0d");return{"--app-color-text-secondary":a,"--app-color-text-primary-solid":m,"--app-color-background-application-menu":l,"--app-color-background-button-primary":r.ink,"--app-color-background-button-primary-active":t("#000000e5","#ffffffe5"),"--app-color-background-button-primary-hover":t("#000000cc","#ffffffcc"),"--app-color-background-button-primary-inactive":r.ink,"--app-color-background-button-secondary":c,"--app-color-background-button-secondary-active":u,"--app-color-background-button-secondary-hover":d,"--app-color-background-button-secondary-inactive":"transparent","--app-color-background-button-tertiary":"transparent","--app-color-background-button-tertiary-active":u,"--app-color-background-button-tertiary-hover":d,"--color-background-callout-surface":t("#f3f3f3","#414141"),"--color-background-security-recommendation":"#f6f6f6","--app-color-ads-background-secondary":t("#e8e8e8","#303030"),"--app-color-ads-background-secondary-press":t("rgb(0 0 0 / 5%)","rgb(255 255 255 / 5%)"),"--app-color-ads-border-medium":h,"--app-color-ads-text-primary":t("#0d0d0d","#ffffff"),"--app-color-background-control":s,"--color-background-control-opaque":s,"--color-background-composer-action-bar":c,"--app-color-background-editor-opaque":t("#f9f9f9","#212121"),"--app-color-background-elevated-primary":l,"--app-color-background-elevated-primary-opaque":l,"--app-color-background-elevated-secondary":c,"--app-color-background-elevated-secondary-opaque":c,"--app-color-background-elevated-tertiary-opaque":t(c,"#212121"),"--color-background-mode-toggle-track":t("rgb(13 13 13 / 3%)","#131313"),"--color-background-mode-toggle-selected":l,"--color-background-panel":r.surface,"--app-color-background-surface":r.surface,"--app-color-background-card":t("#ffffff","#212121"),"--app-color-background-surface-under":r.surface,"--app-color-border":p,"--app-color-border-application-menu-separator":p,"--app-color-border-heavy":f,"--app-color-border-light":g,"--color-border-button-outline":h,"--color-background-button-outline-hover":t("#f9f9f9","#2f2f2f"),"--color-text-button-outline":i,"--color-border-mode-toggle-selected":t(p,"transparent"),"--app-color-foreground-application-menu":r.ink,"--app-color-icon-primary":r.ink,"--app-color-icon-secondary":a,"--app-color-icon-tertiary":o,"--app-color-simple-scrim":"#00000080","--app-color-text-button-primary":m,"--app-color-text-button-secondary":r.ink,"--app-color-text-button-tertiary":o,"--app-color-text-foreground":r.ink,"--app-color-text-foreground-secondary":a,"--app-color-text-foreground-tertiary":o,"--color-text-mode-toggle-inactive":a,"--color-text-mode-toggle-primary":i,"--shadow-mode-toggle-selected":t("0 1px 6px 0 rgb(0 0 0 / 5%)","none")}}})}),YzYj:(function(e,t,r){let n=(0,r("PsLZ").createContext)(void 0);r.d(t,{},{a:n})}),jZDY:(function(e,t,r){var n=r("PsLZ");let a=()=>()=>{},o=()=>!0,i=()=>!1;r.d(t,{},{a:function(){return(0,n.useSyncExternalStore)(a,o,i)}})}),LY9y:(function(e,t,r){t._resolveDeltasResponse=void 0;let n=r("tmLm");function a(e,t){null==e||e.forEach(e=>{delete t[e]})}t._resolveDeltasResponse=function(e,t){var r,o,i;let s=(0,n._typedJsonParse)(t,"checksum","DeltasEvaluationResponse");if(!s)return{hadBadDeltaChecksum:!0};let l=(a((i=(r=e,o=s,Object.assign(Object.assign(Object.assign({},r),o),{feature_gates:Object.assign(Object.assign({},r.feature_gates),o.feature_gates),layer_configs:Object.assign(Object.assign({},r.layer_configs),o.layer_configs),dynamic_configs:Object.assign(Object.assign({},r.dynamic_configs),o.dynamic_configs)}))).deleted_gates,i.feature_gates),delete i.deleted_gates,a(i.deleted_configs,i.dynamic_configs),delete i.deleted_configs,a(i.deleted_layers,i.layer_configs),delete i.deleted_layers,i),c=(0,n._DJB2Object)({feature_gates:l.feature_gates,dynamic_configs:l.dynamic_configs,layer_configs:l.layer_configs},2);return c!==s.checksumV2?{hadBadDeltaChecksum:!0,badChecksum:c,badMergedConfigs:l,badFullResponse:s.deltas_full_response}:JSON.stringify(l)}}),CpkA:(function(e,t,r){let n=r("tmLm"),a=r("lOTL"),o=r("pSmm");function i(e){return{feature_gates:new Set(e.feature_gates),dynamic_configs:new Set([...e.dynamic_configs,...e.experiments]),layer_configs:new Set(e.layer_configs)}}function s(){return{feature_gates:new Map,dynamic_configs:new Map,layer_configs:new Map}}function l(e,t,r,n,a,o){let i=d(t);e.forEach(e=>{if(u(i,e))return;let t=n(e);r.set(e,{result:t,details:t?a:o})})}function c(e,t){let r=d(t);e.forEach((t,n)=>{u(r,n)&&e.delete(n)})}function d(e){let t=new Set(e);return e.forEach(e=>t.add((0,n._DJB2)(e))),t}function u(e,t){return e.has(t)||e.has((0,n._DJB2)(t))}t.default=class{constructor(e,t,r=!1){this._sdkKey=e,this._options=t,this._liveValuesEnabled=r,this._valuesForExternalUse=null,this._values=null,this._source="Uninitialized",this._lcut=0,this._receivedAt=0,this._bootstrapMetadata=null,this._warnings=new Set,this._liveState=null}reset(){this._values=null,this._valuesForExternalUse=null,this._source="Loading",this._lcut=0,this._receivedAt=0,this._loadedAt=void 0,this._bootstrapMetadata=null,this._warnings.clear(),this._resetLiveValues()}finalize(){this._values||(this._source="NoValues")}getValues(){return this._valuesForExternalUse}setValues(e,t,r){var i,s;if(!e)return!1;let l=(0,n._typedJsonParse)(e.data,"has_updates","EvaluationResponse");if(null==l)return!1;if(this._source=e.source,(null==l?void 0:l.has_updates)!==!0||(null!=(i=l.time)?i:0)<this._lcut)return!0;this._valuesForExternalUse=(0,n._typedJsonParse)(e.data,"has_updates","EvaluationResponse"),this._lcut=l.time,this._receivedAt=e.receivedAt;let c=null!=r?r:Date.now();if(this._loadedAt=c,"init-v2"===l.response_format)this._values=new o.V2InitializeContainer(l),this._resetLiveValues();else{this._values=new a.V1InitializeContainer(l);let r=this._liveState;((null==r?void 0:r.cursor)==null||l.time>=r.lcut)&&this._seedLiveValues(l,e,t,c)}return this._bootstrapMetadata=this._extractBootstrapMetadata(e.source,l),e.source&&l.user&&this._setWarningState(t,l),n.SDKFlags.setFlags(this._sdkKey,null!=(s=l.sdk_flags)?s:{}),!0}getWarnings(){if(0!==this._warnings.size)return Array.from(this._warnings)}getGate(e){let t=this._liveState;if(t&&this._isLiveName(t.entityNames.feature_gates,e)){let r=t.values.getGate(e);return this._getLiveDetailedStoreResult(r,t)}let r=t?this._getRetainedLiveValue(t.retainedValues.feature_gates,e):void 0;if(r)return this._getRetainedLiveDetailedStoreResult(r);let n=this._values?this._values.getGate(e):null;return this._getDetailedStoreResult(n)}getConfig(e){let t=this._liveState;if(t&&this._isLiveName(t.entityNames.dynamic_configs,e)){let r=t.values.getConfig(e);return this._getLiveDetailedStoreResult(r,t)}let r=t?this._getRetainedLiveValue(t.retainedValues.dynamic_configs,e):void 0;if(r)return this._getRetainedLiveDetailedStoreResult(r);let n=this._values?this._values.getConfig(e):null;return this._getDetailedStoreResult(n)}getConfigList(){var e,t,r,n;let a=this._liveState;if(!a)return null!=(t=null==(e=this._values)?void 0:e.getConfigList())?t:[];let o=a.entityNames.dynamic_configs,i=new Set(a.retainedValues.dynamic_configs.keys()),s=d(o),l=d(i),c=null!=(n=null==(r=this._values)?void 0:r.getConfigList().filter(e=>!u(s,e)&&!u(l,e)))?n:[],p=a.values.getConfigList().filter(e=>o.has(e));return[...new Set([...c,...p,...i])]}getLayer(e){let t=this._liveState;if(t&&this._isLiveName(t.entityNames.layer_configs,e)){let r=t.values.getLayer(e);return this._getLiveDetailedStoreResult(r,t)}let r=t?this._getRetainedLiveValue(t.retainedValues.layer_configs,e):void 0;if(r)return this._getRetainedLiveDetailedStoreResult(r);let n=this._values?this._values.getLayer(e):null;return this._getDetailedStoreResult(n)}getParamStore(e){let t=this._values?this._values.getParamStore(e):null;return this._getDetailedStoreResult(t)}getSource(){return this._source}getExposureMapping(){var e;return null==(e=this._values)?void 0:e.getExposureMapping()}getLiveCursor(){let e=this._liveState;return(null==e?void 0:e.cursor)==null?{}:Object.assign({sinceTime:e.lcut,previousDerivedFields:e.cursor.previousDerivedFields},null==e.cursor.fullChecksum?{}:{fullChecksum:e.cursor.fullChecksum})}advanceLiveCursor(e){let t=this._liveState;return(null==t?void 0:t.cursor)!=null&&!!Number.isFinite(e)&&!(e<t.lcut)&&(t.lcut=e,!0)}setLiveValues(e,t){var r,n;if(!this._liveValuesEnabled)return!1;let o=this._liveState;if((null==o?void 0:o.cursor)!=null&&e.time<o.lcut)return!1;let l=i(e.live_entity_names),d=(null==o?void 0:o.cursor)!=null?this._retainDroppedLiveValues(o,l):s();return r=d,n=l,c(r.feature_gates,n.feature_gates),c(r.dynamic_configs,n.dynamic_configs),c(r.layer_configs,n.layer_configs),this._liveState={values:new a.V1InitializeContainer(e),entityNames:l,retainedValues:d,source:"Network",lcut:e.time,receivedAt:t,loadedAt:t,cursor:{previousDerivedFields:e.derived_fields,fullChecksum:e.full_checksum}},!0}_extractBootstrapMetadata(e,t){if("Bootstrap"!==e)return null;let r={};return t.user&&(r.user=t.user),t.sdkInfo&&(r.generatorSDKInfo=t.sdkInfo),r.lcut=t.time,r}_getDetailedStoreResult(e){return{result:e,details:this._getDetails(null==e)}}_getLiveDetailedStoreResult(e,t){return{result:e,details:this._getLiveDetails(null==e,t)}}_getRetainedLiveDetailedStoreResult(e){let t=Object.assign({},e.details);return t.warnings&&(t.warnings=[...t.warnings]),{result:e.result,details:t}}_retainDroppedLiveValues(e,t){var r;let n={feature_gates:new Map((r=e.retainedValues).feature_gates),dynamic_configs:new Map(r.dynamic_configs),layer_configs:new Map(r.layer_configs)},a=this._getLiveDetails(!1,e),o=this._getLiveDetails(!0,e);return l(e.entityNames.feature_gates,t.feature_gates,n.feature_gates,t=>e.values.getGate(t),a,o),l(e.entityNames.dynamic_configs,t.dynamic_configs,n.dynamic_configs,t=>e.values.getConfig(t),a,o),l(e.entityNames.layer_configs,t.layer_configs,n.layer_configs,t=>e.values.getLayer(t),a,o),n}_getRetainedLiveValue(e,t){var r;return null!=(r=e.get(t))?r:e.get((0,n._DJB2)(t))}_seedLiveValues(e,t,r,o){if(!this._liveValuesEnabled||!0!==e.has_updates||!("live_entity_names"in e)||null==e.live_entity_names)return void this._resetLiveValues();let l=null!=t.fullUserHash&&t.fullUserHash===(0,n._getFullUserHash)(r);this._liveState={values:new a.V1InitializeContainer(e),entityNames:i(e.live_entity_names),retainedValues:s(),source:t.source,lcut:e.time,receivedAt:t.receivedAt,loadedAt:o,cursor:l?{previousDerivedFields:e.derived_fields}:null}}_resetLiveValues(){this._liveState=null}_isLiveName(e,t){return e.has(t)||e.has((0,n._DJB2)(t))}_setWarningState(e,t){var r,a,o;let i=n.StableID.get(this._sdkKey);if((null==(r=e.customIDs)?void 0:r.stableID)!==i&&((null==(a=e.customIDs)?void 0:a.stableID)||i))return void this._warnings.add("StableIDMismatch");if("user"in t){let r=t.user,a=Object.assign(Object.assign({},e),{analyticsOnlyMetadata:void 0,privateAttributes:void 0});(null==(o=this._options)?void 0:o.disableStableID)&&(a=Object.assign(Object.assign({},a),{customIDs:Object.assign(Object.assign({},a.customIDs),{stableID:void 0})}),r=Object.assign(Object.assign({},r),{customIDs:Object.assign(Object.assign({},r.customIDs),{stableID:void 0})})),(0,n._getFullUserHash)(a)!==(0,n._getFullUserHash)(r)&&this._warnings.add("PartialUserMatch")}}getCurrentSourceDetails(){if("Uninitialized"===this._source||"NoValues"===this._source)return{reason:this._source};let e={reason:this._source,lcut:this._lcut,receivedAt:this._receivedAt};return null!=this._loadedAt&&(e.loadedAt=this._loadedAt),this._warnings.size>0&&(e.warnings=Array.from(this._warnings)),e}_getDetails(e){var t,r;let n=this.getCurrentSourceDetails(),a=n.reason,o=null!=(t=n.warnings)?t:[];"Bootstrap"===this._source&&o.length>0&&(a+=o[0]),"Uninitialized"!==a&&"NoValues"!==a&&(a=`${a}:${e?"Unrecognized":"Recognized"}`);let i="Bootstrap"===this._source&&null!=(r=this._bootstrapMetadata)?r:void 0;return i&&(n.bootstrapMetadata=i),Object.assign(Object.assign({},n),{reason:a})}_getLiveDetails(e,t){if("Uninitialized"===t.source||"NoValues"===t.source)return{reason:t.source};let r={reason:t.source,lcut:t.lcut,receivedAt:t.receivedAt,loadedAt:t.loadedAt},n=Array.from(this._warnings);n.length>0&&(r.warnings=n);let a=r.reason;return"Bootstrap"===t.source&&n.length>0&&(a+=n[0]),r.reason=`${a}:${e?"Unrecognized":"Recognized"}`,"Bootstrap"===t.source&&this._bootstrapMetadata&&(r.bootstrapMetadata=this._bootstrapMetadata),r}}}),dRjU:(function(e,t,r){var n=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(a,o){function i(e){try{l(n.next(e))}catch(e){o(e)}}function s(e){try{l(n.throw(e))}catch(e){o(e)}}function l(e){var t;e.done?a(e.value):((t=e.value)instanceof r?t:new r(function(e){e(t)})).then(i,s)}l((n=n.apply(e,t||[])).next())})};Object.defineProperty(t,"__esModule",{value:!0});let a=r("tmLm"),o=r("LY9y");class i extends a.NetworkCore{constructor(e,t){super(e,t);let r=null==e?void 0:e.networkConfig;this._option=e,this._initializeUrlConfig=new a.UrlConfiguration(a.Endpoint._initialize,null==r?void 0:r.initializeUrl,null==r?void 0:r.api,null==r?void 0:r.initializeFallbackUrls)}fetchEvaluations(e,t,r,o,i,s){return n(this,void 0,void 0,function*(){var n,l,c,d,u,p;let f=t?(0,a._typedJsonParse)(t,"has_updates","InitializeResponse"):null,h={user:o,hash:null!=(c=null==(l=null==(n=this._option)?void 0:n.networkConfig)?void 0:l.initializeHashAlgorithm)?c:"djb2",deltasResponseRequested:!1,full_checksum:null};if(null==f?void 0:f.has_updates){let e=(null==f?void 0:f.hash_used)!==(null!=(p=null==(u=null==(d=this._option)?void 0:d.networkConfig)?void 0:u.initializeHashAlgorithm)?p:"djb2");h=Object.assign(Object.assign({},h),{sinceTime:i&&!e?f.time:0,previousDerivedFields:"derived_fields"in f&&i?f.derived_fields:{},deltasResponseRequested:!0,full_checksum:f.full_checksum,partialUserMatchSinceTime:e?0:f.time})}return this._fetchEvaluations(e,f,h,r,this._getInitializeDeadline(a.Endpoint._initialize),s)})}fetchLiveEvaluations(e,t,r,o,i,s){return n(this,void 0,void 0,function*(){var n,l,c,d;let u=Object.assign({responseMode:"live_overlay",user:t,hash:null!=(c=null==(l=null==(n=this._option)?void 0:n.networkConfig)?void 0:l.initializeHashAlgorithm)?c:"djb2",sinceTime:r,previousDerivedFields:o},null==s?{}:{full_checksum:s}),p=yield this.post({sdkKey:e,urlConfig:this._initializeUrlConfig,data:u,retries:2,isStatsigEncodable:!0,priority:i,skipInitTracking:!0});if((null==p?void 0:p.code)===204){let e=function(e){if(null==e||""===e.trim())return null;let t=Number(e);return Number.isFinite(t)&&t>=0?t:null}(null==(d=p.headers)?void 0:d.get("x-statsig-live-overlay-lcut"));return null==e?{hasUpdates:!1}:{hasUpdates:!1,lcut:e}}if((null==p?void 0:p.code)!==200||null==p.body)return null;let f=(0,a._typedJsonParse)(p.body,"response_mode","LiveOverlayResponse");return(null==f?void 0:f.response_mode)!=="live_overlay"?null:{hasUpdates:!0,values:f}})}_fetchEvaluations(e,t,r,a,i,s){return n(this,void 0,void 0,function*(){var n,l;let c=yield this._post({sdkKey:e,urlConfig:this._initializeUrlConfig,data:r,retries:2,isStatsigEncodable:!0,priority:a,_diagnosticsMarkers:s},i);if((null==c?void 0:c.code)===204)return'{"has_updates": false}';if((null==c?void 0:c.code)!==200)return null!=(n=null==c?void 0:c.body)?n:null;if((null==t?void 0:t.has_updates)!==!0||(null==(l=c.body)?void 0:l.includes('"is_delta":true'))!==!0||!0!==r.deltasResponseRequested)return c.body;let d=(0,o._resolveDeltasResponse)(t,c.body);return"string"==typeof d?d:this._fetchEvaluations(e,t,Object.assign(Object.assign(Object.assign({},r),d),{deltasResponseRequested:!1}),a,i,s)})}}t.default=i}),qvOI:(function(e,t,r){t._makeParamStoreGetter=void 0;let n=r("tmLm"),a={disableExposureLog:!0};function o(e){return null==e||!1===e.disableExposureLog}function i(e,t){return null!=t&&!(0,n._isTypeMatch)(e,t)}t._makeParamStoreGetter=function(e,t,r){return(s,l)=>{if(null==t)return l;let c=t[s];if(null==c||null!=l&&(0,n._typeOf)(l)!==c.param_type)return l;switch(c.ref_type){case"static":return c.value;case"gate":return e.getFeatureGate(c.gate_name,o(r)?void 0:a).value?c.pass_value:c.fail_value;case"dynamic_config":let d;return i(d=e.getDynamicConfig(c.config_name,o(r)?void 0:a).get(c.param_name),l)?l:d;case"experiment":let u;return i(u=e.getExperiment(c.experiment_name,o(r)?void 0:a).get(c.param_name),l)?l:u;case"layer":let p;return i(p=e.getLayer(c.layer_name,o(r)?void 0:a).get(c.param_name),l)?l:p;default:return l}}}}),moTL:(function(e,t,r){var n=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(a,o){function i(e){try{l(n.next(e))}catch(e){o(e)}}function s(e){try{l(n.throw(e))}catch(e){o(e)}}function l(e){var t;e.done?a(e.value):((t=e.value)instanceof r?t:new r(function(e){e(t)})).then(i,s)}l((n=n.apply(e,t||[])).next())})};Object.defineProperty(t,"__esModule",{value:!0});let a=r("tmLm"),o=r("CpkA"),i=r("dRjU"),s=r("qvOI"),l=r("yMEm");class c extends a.StatsigClientBase{static instance(e){let t=(0,a._getStatsigGlobal)().instance(e);return t instanceof c?t:(a.Log.warn((0,a._isServerEnv)()?"StatsigClient.instance is not supported in server environments":"Unable to find StatsigClient instance"),new c(null!=e?e:"",{}))}constructor(e,t,r=null){var n,s;a.SDKType._setClientType(e,"javascript-client");let c=new i.default(r,e=>{this.$emt(e)});for(let i of(super(e,null!=(n=null==r?void 0:r.dataAdapter)?n:new l.StatsigEvaluationsDataAdapter,c,r),this._possibleFirstTouchMetadata={},this._liveValuesAutoRefreshTimer=null,this.getFeatureGate=this._memoize(a.MemoPrefix._gate,this._getFeatureGateImpl.bind(this)),this.getDynamicConfig=this._memoize(a.MemoPrefix._dynamicConfig,this._getDynamicConfigImpl.bind(this)),this.getExperiment=this._memoize(a.MemoPrefix._experiment,this._getExperimentImpl.bind(this)),this.getConfigList=this._memoize(a.MemoPrefix._configList,this._getConfigListImpl.bind(this)),this.getLayer=this._memoize(a.MemoPrefix._layer,this._getLayerImpl.bind(this)),this.getParameterStore=this._memoize(a.MemoPrefix._paramStore,this._getParameterStoreImpl.bind(this)),this._liveValuesAutoRefreshIntervalMs=(null==r?void 0:r.enableLiveValuesAutoRefresh)===!0?6e5:void 0,this._store=new o.default(e,null!=r?r:null,null!=this._liveValuesAutoRefreshIntervalMs),this._network=c,this._usesDefaultDataAdapter=(null==r?void 0:r.dataAdapter)==null,this._user=this._configureUser(t,r),this._sdkInstanceID=(0,a.getUUID)(),this._contextHandle=new a.PrecomputedEvaluationsContextHandle(e,()=>this._options,()=>this._errorBoundary,()=>this._store.getValues(),()=>this._user,()=>this._sdkInstanceID),null!=(s=null==r?void 0:r.plugins)?s:[]))i.bind(this)}initializeSync(e){var t;if("Uninitialized"!==this.loadingStatus)return(0,a.createUpdateDetails)(!0,this._store.getSource(),-1,null,null,["MultipleInitializations",...null!=(t=this._store.getWarnings())?t:[]]);this._logger.start();let r=this.updateUserSync(this._user,e);return this._startLiveValuesAutoRefresh(),r}initializeAsync(e){return n(this,void 0,void 0,function*(){if(this._initializePromise)return this._initializePromise;let t=this._initializeAsyncImpl(e).then(e=>this._getInitializeResult(e,this._store.getSource()));this._initializePromise=t;let r=yield t;return this._initializePromise===t&&this._startLiveValuesAutoRefresh(),r})}updateUserSync(e,t){let r,n=performance.now();try{r=this._updateUserSyncImpl(e,t,n)}catch(t){let e=t instanceof Error?t:Error(String(t));r=this._createErrorUpdateDetails(e,n)}return this._getInitializeResult(r,this._store.getSource())}_updateUserSyncImpl(e,t,r){var n;let o=[...null!=(n=this._store.getWarnings())?n:[]];this._resetForUser(e);let i=this.dataAdapter.getDataSync(this._user);null==i&&o.push("NoCachedValues"),this._store.setValues(i,this._user),this._finalizeUpdate(i);let s=null==t?void 0:t.disableBackgroundCacheRefresh;return!0===s||null==s&&(null==i?void 0:i.source)==="Bootstrap"||this._runPostUpdate(null!=i?i:null,this._user),(0,a.createUpdateDetails)(!0,this._store.getSource(),performance.now()-r,this._errorBoundary.getLastSeenErrorAndReset(),this._network.getLastUsedInitUrlAndReset(),o)}updateUserAsync(e,t){return n(this,void 0,void 0,function*(){let r,n=performance.now();try{r=yield this._updateUserAsyncImpl(e,t,"update_user")}catch(t){let e=t instanceof Error?t:Error(String(t));r=this._createErrorUpdateDetails(e,n)}return this._getInitializeResult(r,this._store.getSource())})}refreshValuesAsync(e){return n(this,void 0,void 0,function*(){let t,r=performance.now();try{t=yield this._refreshValuesAsyncImpl(e)}catch(n){let e=n instanceof Error?n:Error(String(n));t=this._createErrorUpdateDetails(e,r)}return this._getInitializeResult(t,this._store.getSource())})}_updateUserAsyncImpl(e,t,r){return n(this,void 0,void 0,function*(){this._resetForUser(e);let n=this._user,o=[];a.Diagnostics._markInitOverallStart(o,r);let i=this.dataAdapter.getDataSync(n);return this._store.setValues(i,this._user),this._setStatus("Loading",i),i=yield this.dataAdapter.getDataAsync(i,n,this._getDataOptions(t,o)),this._completeNetworkUpdate(i,n,o,r)})}_refreshValuesAsyncImpl(e){return n(this,void 0,void 0,function*(){let t="refresh_values",r=this._user,n=[];a.Diagnostics._markInitOverallStart(n,t);let o=this.dataAdapter.getDataSync(r),i=yield this.dataAdapter.getDataAsync(o,r,this._getDataOptions(e,n));return this._completeNetworkUpdate(i,r,n,t)})}_completeNetworkUpdate(e,t,r,n){let o=!0===this._options.legacyInitializeResult;if(t!==this._user)return a.Diagnostics._enqueueInitOutcome(t,this._logger,n,{reason:"superseded",returnedSuccess:!o},r),(0,a.createUpdateDetails)(!1,this._store.getSource(),-1,o?Error("refresh_values"===n?"User changed during refresh":"User changed during update"):null,this._network.getLastUsedInitUrlAndReset(),o?void 0:["Superseded"]);let i=!1;null!=e&&(a.Diagnostics._markInitProcessStart(r,n),i=this._store.setValues(e,this._user,e.receivedAt),a.Diagnostics._markInitProcessEnd(r,{success:i},n)),this._finalizeUpdate(e),i||(this._errorBoundary.attachErrorIfNoneExists(a.UPDATE_DETAIL_ERROR_MESSAGES.NO_NETWORK_DATA),"refresh_values"!==n&&this.$emt({name:"initialization_failure"})),a.Diagnostics._markInitOverallEnd(r,i,this._store.getCurrentSourceDetails(),n,i||!o);let s=a.Diagnostics._enqueueDiagnosticsEvent(t,this._logger,r,this._options,n);return this._createNetworkUpdateDetails(i,s)}getContext(){let e=(0,a._cloneObject)("StatsigUser",this._user);return null==e&&(a.Log.error("Failed to clone user"),e={}),{sdkKey:this._sdkKey,options:this._options,values:this._store.getValues(),user:e,errorBoundary:this._errorBoundary,session:a.StatsigSession.get(this._sdkKey),stableID:a.StableID.get(this._sdkKey),sdkInstanceID:this._sdkInstanceID}}getContextHandle(){return this._contextHandle}checkGate(e,t){return this.getFeatureGate(e,t).value}logEvent(e,t,r){let n="string"==typeof e?{eventName:e,value:t,metadata:r}:e;this.$emt({name:"log_event_called",event:n}),this._logger.enqueue(Object.assign(Object.assign({},n),{user:this._user,time:Date.now()}))}logEventForUser(e,t){this.$emt({name:"log_event_called",event:e}),this._logger.enqueue(Object.assign(Object.assign({},e),{user:(0,a._normalizeUser)(t,this._options),time:Date.now()}))}updateUserWithAnalyticsOnlyMetadata(e){this._user=this._configureUser(Object.assign(Object.assign({},this._user),{analyticsOnlyMetadata:e}),this._options)}_primeReadyRipcord(){this.$on("error",()=>{"Loading"===this.loadingStatus&&this._finalizeUpdate(null)})}_initializeAsyncImpl(e){return n(this,void 0,void 0,function*(){let t=performance.now();a.Storage.isReady()||(yield a.Storage.isReadyResolver()),this._logger.start();try{return yield this._updateUserAsyncImpl(this._user,e,"initialize")}catch(r){let e=r instanceof Error?r:Error(String(r));return this._createErrorUpdateDetails(e,t)}})}_createNetworkUpdateDetails(e,t){let r=!e&&!0!==this._options.legacyInitializeResult,n=this._store.getWarnings(),o=this._errorBoundary.getLastSeenErrorAndReset();return(0,a.createUpdateDetails)(e,this._store.getSource(),t,r?null:o,this._network.getLastUsedInitUrlAndReset(),r?[...null!=n?n:[],"NoNetworkValues"]:n)}_createErrorUpdateDetails(e,t){var r;return(0,a.createUpdateDetails)(!1,this._store.getSource(),performance.now()-t,e,null,[...null!=(r=this._store.getWarnings())?r:[]])}_finalizeUpdate(e){this._store.finalize(),this._setStatus("Ready",e)}_getDataOptions(e,t){return this._usesDefaultDataAdapter?Object.assign(Object.assign({},e),{_diagnosticsMarkers:t}):e}_runPostUpdate(e,t){this.dataAdapter.getDataAsync(e,t,{priority:"low"}).catch(e=>{a.Log.error("An error occurred after update.",e)})}_refreshLiveValuesAsyncImpl(){return n(this,void 0,void 0,function*(){let e=this._user,t=this._store.getValues(),r=this._store.getLiveCursor(),n=yield this._network.fetchLiveEvaluations(this._sdkKey,e,r.sinceTime,r.previousDerivedFields,"low",r.fullChecksum);if(e===this._user&&t===this._store.getValues()&&"Ready"===this.loadingStatus&&null!=n){if(!0!==n.hasUpdates){null!=n.lcut&&this._store.advanceLiveCursor(n.lcut);return}this._store.setLiveValues(n.values,Date.now())&&this._setStatus("Ready",null)}})}_startLiveValuesAutoRefresh(){let e=this._getLiveValuesAutoRefreshIntervalMs();if(null==e||"Uninitialized"===this.loadingStatus||null!=this._liveValuesAutoRefreshTimer)return;let t=!1;this._liveValuesAutoRefreshTimer=setInterval(()=>{var e;let r=null==(e=(0,a._getStatsigGlobal)().instances)?void 0:e[this._sdkKey];!(0,a._isServerEnv)()&&r instanceof c&&r!==this&&"Ready"===r.loadingStatus?this._stopLiveValuesAutoRefresh():"Ready"!==this.loadingStatus||t||(t=!0,this._refreshLiveValuesAsyncImpl().catch(e=>{a.Log.error("An error occurred during live values refresh.",e)}).finally(()=>{t=!1}))},e)}_getLiveValuesAutoRefreshIntervalMs(){var e;if(null==this._liveValuesAutoRefreshIntervalMs)return;let t=this._store.getValues(),r=null==(e=null==t?void 0:t.sdk_configs)?void 0:e.live_values_auto_refresh_interval_seconds;return"number"!=typeof r||!Number.isFinite(r)||r<=0?6e5:1e3*r}_stopLiveValuesAutoRefresh(){null!=this._liveValuesAutoRefreshTimer&&(clearInterval(this._liveValuesAutoRefreshTimer),this._liveValuesAutoRefreshTimer=null)}_resetForUser(e){this._logger.reset(),this._store.reset(),this._user=this._configureUser(e,this._options)}shutdown(){let e=Object.create(null,{shutdown:{get:()=>super.shutdown}});return n(this,void 0,void 0,function*(){this._stopLiveValuesAutoRefresh(),yield e.shutdown.call(this)})}_configureUser(e,t){var r,n,o;let i=(0,a._normalizeUser)(e,t),s=null==(r=i.customIDs)?void 0:r.stableID;if(s){let e=null==(o=(n=this.storageProvider).isReadyResolver)?void 0:o.call(n);e?e.then(()=>a.StableID.setOverride(s,this._sdkKey),()=>a.StableID.setOverride(s,this._sdkKey)):a.StableID.setOverride(s,this._sdkKey)}return Object.keys(this._possibleFirstTouchMetadata).length>0&&(i.analyticsOnlyMetadata=Object.assign(Object.assign({},i.analyticsOnlyMetadata),this._possibleFirstTouchMetadata)),i}_getFeatureGateImpl(e,t){var r,n;let{result:o,details:i}=this._store.getGate(e);this._checkUserHasIdForEvaluation(null==o?void 0:o.id_type,e,"Gate"),this._checkInitializationStatus(i.reason);let s=(0,a._makeFeatureGate)(e,i,o),l=null==(n=null==(r=this.overrideAdapter)?void 0:r.getGateOverride)?void 0:n.call(r,s,this._user,t),c=null!=l?l:s;return this._enqueueExposure(e,(0,a._createGateExposure)(this._user,c,this._store.getExposureMapping()),t),this.$emt({name:"gate_evaluation",gate:c}),c}_getDynamicConfigImpl(e,t){var r,n;let{result:o,details:i}=this._store.getConfig(e);this._checkUserHasIdForEvaluation(null==o?void 0:o.id_type,e,"Dynamic config"),this._checkInitializationStatus(i.reason);let s=(0,a._makeDynamicConfig)(e,i,o),l=null==(n=null==(r=this.overrideAdapter)?void 0:r.getDynamicConfigOverride)?void 0:n.call(r,s,this._user,t),c=null!=l?l:s;return this._enqueueExposure(e,(0,a._createConfigExposure)(this._user,c,this._store.getExposureMapping()),t),this.$emt({name:"dynamic_config_evaluation",dynamicConfig:c}),c}_getExperimentImpl(e,t){var r,n,o,i;let{result:s,details:l}=this._store.getConfig(e);this._checkUserHasIdForEvaluation(null==s?void 0:s.id_type,e,"Experiment"),this._checkInitializationStatus(l.reason);let c=(0,a._makeExperiment)(e,l,s);null!=c.__evaluation&&(c.__evaluation.secondary_exposures=(0,a._mapExposures)(null!=(n=null==(r=c.__evaluation)?void 0:r.secondary_exposures)?n:[],this._store.getExposureMapping()));let d=null==(i=null==(o=this.overrideAdapter)?void 0:o.getExperimentOverride)?void 0:i.call(o,c,this._user,t),u=null!=d?d:c;return this._enqueueExposure(e,(0,a._createConfigExposure)(this._user,u,this._store.getExposureMapping()),t),this.$emt({name:"experiment_evaluation",experiment:u}),u}_getConfigListImpl(){return this._store.getConfigList()}_getLayerImpl(e,t){var r,n,o;let{result:i,details:s}=this._store.getLayer(e),l=(0,a._makeLayer)(e,s,i),c=null==(n=null==(r=this.overrideAdapter)?void 0:r.getLayerOverride)?void 0:n.call(r,l,this._user,t);(null==t?void 0:t.disableExposureLog)&&this._logger.incrementNonExposureCount(e);let d=(0,a._mergeOverride)(l,c,null!=(o=null==c?void 0:c.__value)?o:l.__value,r=>{null!=t&&t.disableExposureLog||this._enqueueExposure(e,(0,a._createLayerParameterExposure)(this._user,d,r,this._store.getExposureMapping()),t)});return this.$emt({name:"layer_evaluation",layer:d}),d}_getParameterStoreImpl(e,t){var r,n;let{result:a,details:o}=this._store.getParamStore(e);this._logger.incrementNonExposureCount(e);let i={name:e,details:o,__configuration:a,get:(0,s._makeParamStoreGetter)(this,a,t)},l=null==(n=null==(r=this.overrideAdapter)?void 0:r.getParamStoreOverride)?void 0:n.call(r,i,t);return null!=l&&(i.__configuration=l.config,i.details=l.details,i.get=(0,s._makeParamStoreGetter)(this,l.config,t)),i}_checkUserHasIdForEvaluation(e,t,r){e&&((0,a._getUnitIDFromUser)(this._user,e)||a.Log.warn(`The user does not have the required id_type "${e}" for ${r} "${t}"`))}_checkInitializationStatus(e){("Uninitialized"===e||e.startsWith("Loading"))&&a.Log.warn(`SDK initialization has not completed. Reason: ${e}`)}}t.default=c}),yMEm:(function(e,t,r){var n=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(a,o){function i(e){try{l(n.next(e))}catch(e){o(e)}}function s(e){try{l(n.throw(e))}catch(e){o(e)}}function l(e){var t;e.done?a(e.value):((t=e.value)instanceof r?t:new r(function(e){e(t)})).then(i,s)}l((n=n.apply(e,t||[])).next())})};Object.defineProperty(t,"__esModule",{value:!0}),t.StatsigEvaluationsDataAdapter=void 0;let a=r("tmLm"),o=r("dRjU");class i extends a.DataAdapterCore{constructor(){super("EvaluationsDataAdapter","evaluations"),this._network=null,this._options=null}attach(e,t,r){super.attach(e,t,r),null!==r&&r instanceof o.default?this._network=r:this._network=new o.default(null!=t?t:{})}getDataAsync(e,t,r){return this._getDataAsyncImpl(e,(0,a._normalizeUser)(t,this._options),r)}prefetchData(e,t){return this._prefetchDataImpl(e,t)}setData(e){let t=(0,a._typedJsonParse)(e,"has_updates","data");t&&"user"in t?super.setData(e,t.user):a.Log.error("StatsigUser not found. You may be using an older server SDK version. Please upgrade your SDK or use setDataLegacy.")}setDataLegacy(e,t){super.setData(e,t)}_fetchFromNetwork(e,t,r,a){return n(this,void 0,void 0,function*(){var n;let o=yield null==(n=this._network)?void 0:n.fetchEvaluations(this._getSdkKey(),e,null==r?void 0:r.priority,t,a,null==r?void 0:r._diagnosticsMarkers);return null!=o?o:null})}_getCacheKey(e){var t;let r=(0,a._getStorageKey)(this._getSdkKey(),e,null==(t=this._options)?void 0:t.customUserCacheKeyFunc);return`${a.DataAdapterCachePrefix}.${this._cacheSuffix}.${r}`}_isCachedResultValidFor204(e,t){return null!=e.fullUserHash&&e.fullUserHash===(0,a._getFullUserHash)(t)}}t.StatsigEvaluationsDataAdapter=i}),lOTL:(function(e,t,r){t.V1InitializeContainer=void 0;let n=r("tmLm");t.V1InitializeContainer=class{constructor(e){this._values=e}getGate(e){return this._getResultFromLookup(this._values.feature_gates,e)}getConfig(e){return this._getResultFromLookup(this._values.dynamic_configs,e)}getLayer(e){return this._getResultFromLookup(this._values.layer_configs,e)}getParamStore(e){return this._getResultFromLookup(this._values.param_stores,e)}getConfigList(){return Object.keys(this._values.dynamic_configs)}getExposureMapping(){return this._values.exposures}_getResultFromLookup(e,t){var r,a;return e&&null!=(a=null!=(r=e[t])?r:e[(0,n._DJB2)(t)])?a:null}}}),pSmm:(function(e,t,r){t.V2InitializeContainer=void 0;let n=r("tmLm");function a(e){return null==e?void 0:String(e)}t.V2InitializeContainer=class{constructor(e){this._values=e}getGate(e){var t,r,n;let o=this._getResultFromLookup(this._values.feature_gates,e);return o?{name:e,value:!0===o.v,rule_id:null!=(t=o.r)?t:"default",secondary_exposures:null!=(r=o.s)?r:[],id_type:null!=(n=o.i)?n:"",version:a(o.version)}:null}getConfig(e){var t,r,n,o;let i=this._getResultFromLookup(this._values.dynamic_configs,e);return i?{name:e,value:null!=(t=this._values.values[i.v])?t:{},rule_id:i.r,secondary_exposures:null!=(r=i.s)?r:[],id_type:null!=(n=i.i)?n:"",is_user_in_experiment:!0===i.ue,passed:!0===i.p,group_name:null!=(o=i.gn)?o:void 0,is_experiment_active:!0===i.ea,group:i.r,is_device_based:"stableID"===i.i,version:a(i.version)}:null}getLayer(e){var t,r,n,o,i,s;let l=this._getResultFromLookup(this._values.layer_configs,e);return l?{name:e,value:null!=(t=this._values.values[l.v])?t:{},rule_id:l.r,secondary_exposures:null!=(r=l.s)?r:[],is_user_in_experiment:!0===l.ue,group_name:null!=(n=l.gn)?n:void 0,is_experiment_active:!0===l.ea,group:l.r,is_device_based:"stableID"===l.i,allocated_experiment_name:null!=(o=l.ae)?o:"",explicit_parameters:null!=(i=l.ep)?i:[],undelegated_secondary_exposures:null!=(s=l.us)?s:[],parameter_rule_ids:l.pr,version:a(l.version)}:null}getParamStore(e){return this._getResultFromLookup(this._values.param_stores,e)}getConfigList(){return Object.keys(this._values.dynamic_configs)}getExposureMapping(){return this._values.exposures}_getResultFromLookup(e,t){var r,a;return e&&null!=(a=null!=(r=e[t])?r:e[(0,n._DJB2)(t)])?a:null}}}),aqLD:(function(e,t,r){var n=this&&this.__createBinding||(Object.create?function(e,t,r,n){void 0===n&&(n=r);var a=Object.getOwnPropertyDescriptor(t,r);(!a||("get"in a?!t.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return t[r]}}),Object.defineProperty(e,n,a)}:function(e,t,r,n){void 0===n&&(n=r),e[n]=t[r]}),a=this&&this.__exportStar||function(e,t){for(var r in e)"default"===r||Object.prototype.hasOwnProperty.call(t,r)||n(t,e,r)};Object.defineProperty(t,"__esModule",{value:!0}),t.StatsigClient=void 0;let o=r("tmLm"),i=r("moTL");t.StatsigClient=i.default,a(r("tmLm"),t),t.default=Object.assign((0,o._getStatsigGlobal)(),{StatsigClient:i.default})}),wZqY:(function(e,t,r){t.isNoopClient=t.NoopEvaluationsClient=void 0;let n=r("tmLm"),a={success:!0,error:null,warnings:["NoClient"],duration:0,source:"Uninitialized",sourceUrl:null},o=()=>{},i=()=>a,s=()=>Promise.resolve(),l=()=>Promise.resolve(a),c={reason:"Error:NoClient"},d=e=>(...t)=>{let r="string"==typeof t[0]?t[0]:t[1];switch(e){case"gate":return(0,n._makeFeatureGate)(r,c,null);case"config":return(0,n._makeDynamicConfig)(r,c,null);case"layer":return(0,n._makeLayer)(r,c,null);case"param_store":return{name:r}}},u={sdkKey:"",options:{},values:null,user:{userID:""},errorBoundary:{},session:{data:{sessionID:"",startTime:0,lastUpdate:0},sdkKey:"",lastPersistedAt:0,storageKey:""},stableID:"",storageProvider:n.Storage,sdkInstanceID:""},p=new n.PrecomputedEvaluationsContextHandle("",()=>({}),()=>({}),()=>null,()=>({userID:""}),()=>"");t.NoopEvaluationsClient={isNoop:!0,loadingStatus:"Uninitialized",initializeSync:i,initializeAsync:l,shutdown:s,flush:s,updateRuntimeOptions:o,updateUserSync:i,updateUserAsync:l,refreshValuesAsync:l,getContext:()=>Object.assign({},u),getContextHandle:()=>p,checkGate:()=>!1,getFeatureGate:d("gate"),getDynamicConfig:d("config"),getExperiment:d("config"),getLayer:d("layer"),getParameterStore:d("param_store"),logEvent:o,logEventForUser:o,on:o,off:o,$on:o,$emt:o,dataAdapter:{attach:o,getDataSync:()=>null,getDataAsync:()=>Promise.resolve(null),setData:o,setDataLegacy:o,prefetchData:s}},t.isNoopClient=function(e){return"isNoop"in e}}),tzIp:(function(e,t,r){let n=r("PsLZ"),a=r("wZqY");t.default=(0,n.createContext)({renderVersion:0,client:a.NoopEvaluationsClient,isLoading:!0})}),aoyR:(function(e,t,r){t.StatsigProvider=void 0;let n=r("Kkz8"),a=r("tmLm"),o=r("PsLZ"),i=r("tzIp"),s=r("Xdy9");function l(e){let[t,r]=(0,o.useState)(0),a=(0,s.useClientAsyncInit)(e.sdkKey,e.user,e.options).client,[l,c]=(0,o.useState)(!u(a));d(a,r,c);let p=(0,o.useMemo)(()=>({renderVersion:t,client:a,isLoading:l}),[t,a,l]);return(0,n.jsx)(i.default.Provider,{value:p,children:null!=e.loadingComponent&&p.isLoading?e.loadingComponent:e.children})}function c(e){let[t,r]=(0,o.useState)(0),a=e.client,[s,l]=(0,o.useState)(!u(a));d(a,r,l);let c=(0,o.useMemo)(()=>({renderVersion:t,client:a,isLoading:s}),[t,a,s]);return(0,n.jsx)(i.default.Provider,{value:c,children:null!=e.loadingComponent&&c.isLoading?e.loadingComponent:e.children})}function d(e,t,r){(0,o.useEffect)(()=>{let n=()=>{t(e=>e+1),r(!u(e))};return a.SDKType._setBindingType("react"),e.$on("values_updated",n),()=>{e.flush().catch(e=>a.Log.error("An error occurred during flush",e)),e.off("values_updated",n)}},[e,t])}function u(e){return"isNoop"in e||"Ready"===e.loadingStatus}t.StatsigProvider=function(e){return"client"in e?(("sdkKey"in e||"user"in e)&&a.Log.warn("Both client and configuration props (sdkKey, user) were provided to StatsigProvider. The client prop will be used and the configuration props will be ignored."),(0,n.jsx)(c,Object.assign({},e))):(0,n.jsx)(l,Object.assign({},e))}}),pPqP:(function(e,t,r){var n=this&&this.__createBinding||(Object.create?function(e,t,r,n){void 0===n&&(n=r);var a=Object.getOwnPropertyDescriptor(t,r);(!a||("get"in a?!t.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return t[r]}}),Object.defineProperty(e,n,a)}:function(e,t,r,n){void 0===n&&(n=r),e[n]=t[r]}),a=this&&this.__exportStar||function(e,t){for(var r in e)"default"===r||Object.prototype.hasOwnProperty.call(t,r)||n(t,e,r)};Object.defineProperty(t,"__esModule",{value:!0}),t.useStatsigUser=t.useStatsigInternalClientFactoryBootstrap=t.useStatsigInternalClientFactoryAsync=t.useStatsigClient=t.useParameterStore=t.useLayer=t.useGateValue=t.useFeatureGate=t.useExperiment=t.useDynamicConfig=t.useClientBootstrapInit=t.useClientAsyncInit=t.StatsigProvider=t.StatsigContext=void 0;let o=r("tmLm"),i=r("tzIp");t.StatsigContext=i.default;let s=r("aoyR");Object.defineProperty(t,"StatsigProvider",{enumerable:!0,get:function(){return s.StatsigProvider}});let l=r("Xdy9");Object.defineProperty(t,"useClientAsyncInit",{enumerable:!0,get:function(){return l.useClientAsyncInit}});let c=r("Dd56");Object.defineProperty(t,"useClientBootstrapInit",{enumerable:!0,get:function(){return c.useClientBootstrapInit}});let d=r("Fqmt");t.useDynamicConfig=d.default;let u=r("Qx7Y");t.useExperiment=u.default;let p=r("i4po");t.useFeatureGate=p.default;let f=r("IYW1");t.useGateValue=f.default;let h=r("hPIg");t.useLayer=h.default;let g=r("Lfzl");t.useParameterStore=g.default;let m=r("chAo");Object.defineProperty(t,"useStatsigClient",{enumerable:!0,get:function(){return m.useStatsigClient}});let b=r("tl73");Object.defineProperty(t,"useStatsigInternalClientFactoryAsync",{enumerable:!0,get:function(){return b.useStatsigInternalClientFactoryAsync}});let v=r("bspc");Object.defineProperty(t,"useStatsigInternalClientFactoryBootstrap",{enumerable:!0,get:function(){return v.useStatsigInternalClientFactoryBootstrap}});let y=r("dkbF");Object.defineProperty(t,"useStatsigUser",{enumerable:!0,get:function(){return y.useStatsigUser}}),a(r("aqLD"),t),Object.assign((0,o._getStatsigGlobal)(),{StatsigContext:i.default,StatsigProvider:s.StatsigProvider,useClientAsyncInit:l.useClientAsyncInit,useClientBootstrapInit:c.useClientBootstrapInit,useDynamicConfig:d.default,useExperiment:u.default,useFeatureGate:p.default,useGateValue:f.default,useLayer:h.default,useParameterStore:g.default,useStatsigClient:m.useStatsigClient,useStatsigInternalClientFactoryAsync:b.useStatsigInternalClientFactoryAsync,useStatsigInternalClientFactoryBootstrap:v.useStatsigInternalClientFactoryBootstrap,useStatsigUser:y.useStatsigUser})}),Xdy9:(function(e,t,r){t.useClientAsyncInit=void 0;let n=r("aqLD"),a=r("tl73");t.useClientAsyncInit=function(e,t,r=null){return(0,a.useStatsigInternalClientFactoryAsync)(e=>new n.StatsigClient(e.sdkKey,e.initialUser,e.statsigOptions),{sdkKey:e,initialUser:t,statsigOptions:r})}}),Dd56:(function(e,t,r){t.useClientBootstrapInit=void 0;let n=r("aqLD"),a=r("bspc");t.useClientBootstrapInit=function(e,t,r,o=null,i){return(0,a.useStatsigInternalClientFactoryBootstrap)(e=>new n.StatsigClient(e.sdkKey,e.initialUser,e.statsigOptions),{sdkKey:e,initialUser:t,initialValues:r,statsigOptions:o,useLegacyFormat:i})}}),Fqmt:(function(e,t,r){let n=r("tmLm"),a=r("PsLZ"),o=r("wZqY"),i=r("tzIp");t.default=function(e,t){let{client:r,renderVersion:s}=(0,a.useContext)(i.default);return(0,a.useMemo)(()=>(0,o.isNoopClient)(r)?(n.Log.warn(`useDynamicConfig hook failed to find a valid StatsigClient for dynamic config '${e}'.`),o.NoopEvaluationsClient.getDynamicConfig(e,t)):r.getDynamicConfig(e,t),[e,r,s,...t?Object.values(t):[]])}}),Qx7Y:(function(e,t,r){let n=r("tmLm"),a=r("PsLZ"),o=r("wZqY"),i=r("tzIp");t.default=function(e,t){let{client:r,renderVersion:s}=(0,a.useContext)(i.default);return(0,a.useMemo)(()=>(0,o.isNoopClient)(r)?(n.Log.warn(`useExperiment hook failed to find a valid Statsig client for experiment '${e}'.`),o.NoopEvaluationsClient.getExperiment(e,t)):r.getExperiment(e,t),[e,r,s,...t?Object.values(t):[]])}}),i4po:(function(e,t,r){let n=r("tmLm"),a=r("PsLZ"),o=r("wZqY"),i=r("tzIp");t.default=function(e,t){let{client:r,renderVersion:s}=(0,a.useContext)(i.default);return(0,a.useMemo)(()=>(0,o.isNoopClient)(r)?(n.Log.warn(`useFeatureGate hook failed to find a valid StatsigClient for gate '${e}'.`),o.NoopEvaluationsClient.getFeatureGate(e,t)):r.getFeatureGate(e,t),[e,r,s,...t?Object.values(t):[]])}}),IYW1:(function(e,t,r){let n=r("tmLm"),a=r("PsLZ"),o=r("wZqY"),i=r("tzIp");t.default=function(e,t){let{client:r,renderVersion:s}=(0,a.useContext)(i.default);return(0,a.useMemo)(()=>(0,o.isNoopClient)(r)?(n.Log.warn(`useGateValue hook failed to find a valid StatsigClient for gate '${e}'.`),o.NoopEvaluationsClient.checkGate(e,t)):r.checkGate(e,t),[e,r,s,...t?Object.values(t):[]])}}),hPIg:(function(e,t,r){let n=r("tmLm"),a=r("PsLZ"),o=r("wZqY"),i=r("tzIp");t.default=function(e,t){let{client:r,renderVersion:s}=(0,a.useContext)(i.default);return(0,a.useMemo)(()=>(0,o.isNoopClient)(r)?(n.Log.warn(`useLayer hook failed to find a valid Statsig client for layer '${e}'.`),o.NoopEvaluationsClient.getLayer(e,t)):r.getLayer(e,t),[e,r,s,...t?Object.values(t):[]])}}),Lfzl:(function(e,t,r){let n=r("tmLm"),a=r("PsLZ"),o=r("wZqY"),i=r("tzIp");t.default=function(e,t){let{client:r,renderVersion:s}=(0,a.useContext)(i.default);return(0,a.useMemo)(()=>(0,o.isNoopClient)(r)?(n.Log.warn(`useParameterStore hook failed to find a valid StatsigClient for parameter store '${e}'.`),o.NoopEvaluationsClient.getParameterStore(e,t)):r.getParameterStore(e,t),[e,r,s,...t?Object.values(t):[]])}}),chAo:(function(e,t,r){t.useStatsigClient=void 0;let n=r("tmLm"),a=r("PsLZ"),o=r("wZqY"),i=r("tzIp");t.useStatsigClient=function(){let{client:e,renderVersion:t,isLoading:r}=(0,a.useContext)(i.default),s=(0,a.useMemo)(()=>(0,o.isNoopClient)(e)?(n.Log.warn("Attempting to retrieve a StatsigClient but none was set."),o.NoopEvaluationsClient):e,[e,t]),l=[s,t],c=(0,a.useCallback)((e,t)=>s.checkGate(e,t),l),d=(0,a.useCallback)((e,t)=>s.getFeatureGate(e,t),l),u=(0,a.useCallback)((e,t)=>s.getDynamicConfig(e,t),l),p=(0,a.useCallback)((e,t)=>s.getExperiment(e,t),l),f=(0,a.useCallback)((e,t)=>s.getLayer(e,t),l),h=(0,a.useCallback)((e,t)=>s.getParameterStore(e,t),l),g=(0,a.useCallback)((e,t,r)=>"string"==typeof e?s.logEvent(e,t,r):s.logEvent(e),l),m=(0,a.useCallback)((e,t)=>{s.logEventForUser(e,t)},l);return(0,a.useMemo)(()=>({client:s,checkGate:c,getFeatureGate:d,getDynamicConfig:u,getExperiment:p,getLayer:f,getParameterStore:h,logEvent:g,logEventForUser:m,isLoading:r}),[s,c,d,u,p,f,h,g,m,r])}}),tl73:(function(e,t,r){t.useStatsigInternalClientFactoryAsync=void 0;let n=r("tmLm"),a=r("PsLZ");t.useStatsigInternalClientFactoryAsync=function(e,t){let r=(0,a.useMemo)(()=>{var r;return null!=(r=(0,n._getInstance)(t.sdkKey))?r:e(t)},[]),[o,i]=(0,a.useState)("Ready"!==r.loadingStatus);return(0,a.useMemo)(()=>{"Ready"!==r.loadingStatus&&r.initializeAsync().catch(n.Log.error).finally(()=>i(!1))},[]),{client:r,isLoading:o}}}),bspc:(function(e,t,r){t.useStatsigInternalClientFactoryBootstrap=void 0;let n=r("tmLm"),a=r("PsLZ");t.useStatsigInternalClientFactoryBootstrap=function(e,t){let r=(0,a.useRef)((0,n._getInstance)(t.sdkKey));return(0,a.useMemo)(()=>{if(r.current)return r.current;let n=e(t);return r.current=n,t.useLegacyFormat?n.dataAdapter.setDataLegacy(t.initialValues,t.initialUser):n.dataAdapter.setData(t.initialValues),n.initializeSync(),n},[])}}),dkbF:(function(e,t,r){t.useStatsigUser=void 0;let n=r("PsLZ"),a=r("tzIp"),o=r("chAo");function i(e){return e.getContextHandle().user}t.useStatsigUser=function(){let{client:e}=(0,o.useStatsigClient)(),{renderVersion:t}=(0,n.useContext)(a.default);return{user:(0,n.useMemo)(()=>i(e),[e,t]),updateUserSync:(0,n.useCallback)(t=>("function"==typeof t&&(t=t(i(e))),e.updateUserSync(t)),[e]),updateUserAsync:(0,n.useCallback)(t=>("function"==typeof t&&(t=t(i(e))),e.updateUserAsync(t)),[e])}}})};