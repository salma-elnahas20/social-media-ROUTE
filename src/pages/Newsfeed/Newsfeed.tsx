
import { useEffect, useState, useCallback } from "react";
import axios from "axios";

import Sidebar from "../../components/Sidebar/Sidebar";
import SuggestedFriends from "../../components/SuggestedFriends/SuggestedFriends";
import PostCard from "../../components/PostCard/PostCard";

import { getUserFeed } from "../../services/feed.services";
import type { PostCardI } from "../../types/PostCard.types";
import PostSkeleton from "../../components/PostCard/PostSceletone";
import CreatePost from "../../components/PostCard/CreatePost";

export default function Newsfeed() {
  const [posts, setPosts] = useState<PostCardI[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Get All Posts
  const getAllPost = useCallback(async () => {
    try {
      setIsLoading(true);

      const { data } = await getUserFeed();

      console.log(data);

      setPosts(data.data.posts);

    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(error.response?.data.message);
      } else {
        console.log(error);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Call getAllPost when component mounts
  useEffect(() => {
    getAllPost();
  }, [getAllPost]);

  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-12 gap-4">

        <div className="col-span-2">
          <Sidebar />
        </div>

        <div className="col-span-7">

          <CreatePost getAllPost={getAllPost} />

          {isLoading ? (
            <PostSkeleton />
          ) : (
            posts.map((post) => {
              return (
           <PostCard key={post._id} post={post} getPosts={getAllPost} />
              );
            })
          )}

        </div>

        <div className="col-span-3">
          <SuggestedFriends />
        </div>

      </div>
    </div>
  );
}
