"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { BlogPost } from "@/types";
import GlassCard from "./GlassCard";
import Badge from "./Badge";

interface BlogCardProps {
  post: BlogPost;
  index: number;
}

function parseTags(tags: string): string[] {
  try {
    return JSON.parse(tags);
  } catch {
    return [];
  }
}

export default function BlogCard({ post, index }: BlogCardProps) {
  const tagList = parseTags(post.tags);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/blog/${post.slug}`}>
        <GlassCard className="h-full">
          <div className="space-y-3">
            <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-white group-hover:text-indigo-500 transition-colors">
              {post.title}
            </h3>
            {post.publishedAt && (
              <p className="text-xs text-slate-500">
                {new Date(post.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
              </p>
            )}
            <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3">
              {post.excerpt}
            </p>
            {tagList.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {tagList.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            )}
          </div>
        </GlassCard>
      </Link>
    </motion.div>
  );
}
