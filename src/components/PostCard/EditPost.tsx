import { ImageIcon, Send, Smile, X } from "lucide-react";
import { useState } from "react";
import { updatePost } from "../../services/Post.services";
import { updateComment } from "../../services/comments.service";
import toast from "react-hot-toast";
import { Spinner } from "@heroui/react";

export default function EditPost({
  type,
  postId,
  commentId,
  initialContent,
  setshowEditPost,
  getPosts,
}: {
  type: "post" | "comment";
  postId: string;
  commentId?: string;
  initialContent: string;
  setshowEditPost: (arg0: boolean) => void;
  getPosts: () => void;
}) {
  // content api
  const [content, setContent] = useState<string>(initialContent);
  // image api
  const [image, setImage] = useState<File | null>(null);

  // display image
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.currentTarget.files?.[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  }

  function handleRemoveImage() {
    setImage(null);
    setImagePreview(null);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!content.trim()) return;

    setIsLoading(true);
    try {
      const formData = new FormData();

      if (type === "post") {
        formData.append("body", content);
      } else {
        formData.append("content", content);
      }

      if (image) {
        formData.append("image", image);
      }

      const { data } =
        type === "post"
          ? await updatePost(postId, formData)
          : await updateComment(postId, commentId as string, formData);

      toast.success(data.message);
      setContent("");
      setImage(null);
      setImagePreview(null);
      setshowEditPost(false);
      getPosts();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-2">
      <textarea
        className="w-full resize-none rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-gray-500"
        rows={3}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      {imagePreview && (
        <div className="relative">
          <img
            src={imagePreview}
            alt="Preview"
            className="max-h-60 w-full rounded-lg object-cover"
          />

          <button
            type="button"
            aria-label="Remove image"
            onClick={handleRemoveImage}
            className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-gray-500">
          <label
            htmlFor={`edit-image-${commentId ?? postId}`}
            className="flex size-9 cursor-pointer items-center justify-center rounded-full hover:bg-gray-100"
          >
            <ImageIcon size={20} />
          </label>
          <input
            id={`edit-image-${commentId ?? postId}`}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImage}
          />

          <button
            type="button"
            aria-label="Emoji"
            className="flex size-9 items-center justify-center rounded-full hover:bg-gray-100"
          >
            <Smile size={20} />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setshowEditPost(false)}
            disabled={isLoading}
            className="rounded-lg px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-200"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isLoading || !content.trim()}
            className="flex items-center gap-1.5 rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-gray-700 disabled:opacity-50"
          >
            {isLoading ? <Spinner size="sm" color="current" /> : <Send size={14} />}
            Save
          </button>
        </div>
      </div>
    </form>
  );
}