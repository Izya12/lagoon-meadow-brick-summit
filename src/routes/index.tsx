import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import gameHtml from "../game/telling-time.html?raw";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const focusGame = () => frame.contentWindow?.focus();
    frame.addEventListener("load", focusGame);
    focusGame();
    return () => frame.removeEventListener("load", focusGame);
  }, []);

  return (
    <main className="game-frame">
      <h1 className="sr-only">Clockbridge — tell the time in English, with lessons in Russian</h1>
      <iframe
        ref={frameRef}
        title="Clockbridge — telling the time"
        srcDoc={gameHtml}
        className="game-iframe"
      />
    </main>
  );
}
