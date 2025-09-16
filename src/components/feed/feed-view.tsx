import { mockFeed } from "@/lib/mock-data";
import { PostCard } from "./post-card";

export function FeedView() {
  return (
    <div className="p-4 md:p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {mockFeed.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
