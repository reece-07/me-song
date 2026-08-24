import type { Metadata } from "next";
import MeSongCustomApp from "@/app/components/MeSongCustomApp";

export const metadata: Metadata = {
  title: "自定义模式",
};

export default function CustomPage() {
  return <MeSongCustomApp />;
}
