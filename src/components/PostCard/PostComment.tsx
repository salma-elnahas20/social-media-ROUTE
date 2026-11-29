
import { ImagePlus, Send, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { createPostComment } from "../../services/comments.service";
import toast from "react-hot-toast";
import axios from "axios";

function PostComment({
  postId,
  getComments,
}: {
  postId: string;
  getComments: (postId: string) => Promise<void>;
}) {
  // Body of comment
  const [content, setContent] = useState<string>("");

  // Image file
  const [image, setImage] = useState<File | null>(null);

  // Image preview URL
  const [imagePreiew, setImagePreiew] = useState<string | null>(null);

  // Loading state
  const [loading, setLoading] = useState(false);

  // Handle image upload
  function handleImage(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (file) {
      setImage(file);
      setImagePreiew(URL.createObjectURL(file));
    }
  }

  // Clear image preview
  function clearPreview() {
    setImage(null);
    setImagePreiew(null);
  }

  // Clean up preview URL
  useEffect(() => {
    return () => {
      if (imagePreiew) {
        URL.revokeObjectURL(imagePreiew);
      }
    };
  }, [imagePreiew]);

  // Submit comment
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!content.trim() && !image) {
      toast.error("Please write a comment or select an image");
      return;
    }

    const formData = new FormData();

    // Add content only if it is not empty
    if (content.trim()) {
      formData.append("content", content.trim());
    }

    // Add image if selected
    if (image) {
      formData.append("image", image);
    }

    try {
      setLoading(true);

      const { data } = await createPostComment(postId, formData);

      toast.success(data.message || "Comment added successfully");

      // Clear inputs
      setContent("");
      setImage(null);
      setImagePreiew(null);

      // Refresh comments
      await getComments(postId);

    } catch (error) {
      console.log("Comment Error:", error);

      if (axios.isAxiosError(error)) {
        console.log("API Error:", error.response?.data);
        toast.error(
          error.response?.data?.message || "Something went wrong"
        );
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form
        className="mt-4 flex flex-col gap-2 pb-5"
        onSubmit={handleSubmit}
      >
        <div className="flex items-center gap-2.5">
          <img
            alt="Your profile"
            className="size-8 shrink-0 rounded-full object-cover"
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=96&h=96&q=80"
          />

          <div className="flex min-w-0 flex-1 items-center rounded-full bg-gray-100 pr-1.5 focus-within:ring-2 focus-within:ring-blue-200">

            <span className="sr-only">Write a comment</span>

            <input
              className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-gray-900 outline-none placeholder:text-gray-500"
              id="post-comment"
              placeholder="Write a comment..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            <label className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-blue-700 transition hover:bg-blue-100">
              <span className="sr-only">Add an image</span>

              <input
                accept="image/*"
                className="sr-only"
                type="file"
                onChange={handleImage}
              />

              <ImagePlus size={16} />
            </label>

            <button
              aria-label="Post comment"
              className="flex size-8 shrink-0 items-center justify-center rounded-full text-blue-700 transition hover:bg-blue-100 disabled:text-gray-400"
              type="submit"
              disabled={loading || (!content.trim() && !image)}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </form>

      {imagePreiew && (
        <div className="relative mb-4 h-50 w-50">
          <button
            type="button"
            onClick={clearPreview}
            className="absolute right-1 top-1 z-10 rounded-full bg-white p-1 shadow"
          >
            <X size={18} />
          </button>

          <img
            src={imagePreiew}
            alt="Comment preview"
            className="h-50 w-50 rounded-lg object-cover"
          />
        </div>
      )}
    </>
  );
}

export default PostComment;
