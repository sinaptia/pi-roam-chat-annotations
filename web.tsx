import { Composer } from "@earendil-works/elanor-react";
import { defineFacet } from "@earendil-works/pi-roam/v1";
import { createPortal } from "@earendil-works/pi-roam/v1/web";
import { composerPart, type ComposerButtonProps } from "@earendil-works/pi-roam/v1/web/transcript";
import { useEffect, useRef, useState } from "react";
import { quote } from "./quote.ts";

const answerSelector = 'article[data-transcript-answer="final"]';

function selected(conversation: string, marker: HTMLElement) {
  const selection = document.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount !== 1) return;
  const range = selection.getRangeAt(0);
  const root = range.commonAncestorContainer;
  const answer = (root instanceof Element ? root : root.parentElement)?.closest(answerSelector);
  const transcript = answer?.closest<HTMLElement>("[data-transcript]");
  if (!answer || !transcript || transcript.dataset.transcript !== conversation) return;
  for (const control of answer.querySelectorAll("[data-transcript-answer-foot],button,input,textarea")) {
    if (range.intersectsNode(control) && control.textContent?.trim()) return;
  }
  // A conversation may be open in more than one pane. Only its local composer owns the selection.
  let pane: Element | null = transcript;
  while (pane && !pane.querySelector('[data-annotation-for="' + CSS.escape(conversation) + '"]')) {
    pane = pane.parentElement;
  }
  if (!pane?.contains(marker) || pane.querySelectorAll('[data-annotation-for="' + CSS.escape(conversation) + '"]').length !== 1) return;
  const text = selection.toString();
  if (!text.trim()) return;
  const rects = range.getClientRects();
  const rect = rects[selection.focusNode === range.startContainer && selection.focusOffset === range.startOffset ? 0 : rects.length - 1];
  if (!rect || rect.bottom < 0 || rect.top > window.innerHeight) return;
  return { text, left: Math.max(8, Math.min(window.innerWidth - 110, rect.right - 50)),
    top: rect.bottom + 46 < window.innerHeight ? rect.bottom + 7 : Math.max(8, rect.top - 41) };
}

function Annotate({ where: { conversation }, focus }: ComposerButtonProps) {
  const composer = Composer.useActions<ReturnType<typeof quote>>();
  const marker = useRef<HTMLSpanElement>(null);
  const [pick, setPick] = useState<ReturnType<typeof selected>>();
  useEffect(() => {
    if (!conversation) return;
    let frame = 0;
    const refresh = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setPick(marker.current ? selected(conversation, marker.current) : undefined));
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") { cancelAnimationFrame(frame); setPick(undefined); }
    };
    document.addEventListener("selectionchange", refresh);
    document.addEventListener("keydown", escape);
    window.addEventListener("scroll", refresh, true);
    window.addEventListener("resize", refresh);
    refresh();
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("selectionchange", refresh);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("scroll", refresh, true);
      window.removeEventListener("resize", refresh);
    };
  }, [conversation]);
  if (!conversation) return null;
  return <>
    <span hidden ref={marker} data-annotation-for={conversation} />
    {pick && createPortal(
      <button type="button" title="Quote this selection in your draft"
        style={{position: "fixed", zIndex: 10000, top: pick.top, left: pick.left, width: 102, height: 34,
          background: "#27272a", color: "white", border: "1px solid #55555b", borderRadius: 10,
          boxShadow: "0 3px 12px #0003", cursor: "pointer", font: "600 13px system-ui"}}
        onPointerDown={e => e.preventDefault()} onMouseDown={e => e.preventDefault()}
        onClick={() => {
          if (!marker.current || selected(conversation, marker.current)?.text !== pick.text) return;
          document.getSelection()?.removeAllRanges();
          setPick(undefined);
          composer.insert([quote(pick.text), "\n"], { startLine: true });
          focus();
        }}>Annotate</button>, document.body)}
  </>;
}

export default defineFacet((_host, self) => {
  composerPart(self, { slot: "footer", part: "patricio.chat-annotations.selection", component: Annotate });
});
