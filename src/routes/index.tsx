import { createFileRoute } from "@tanstack/react-router";
import { PlayApp } from "@/components/play/PlayApp";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <PlayApp />;
}
