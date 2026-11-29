import {
  ChevronDown,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Share2,
} from "lucide-react";

import { AlertDialog, Button, Dropdown, Label } from "@heroui/react";
import toast from "react-hot-toast";

import type {
  PostCardI,
  TopComment,
} from "../../types/PostCard.types";

import { Link } from "react-router";
import { useContext, useEffect, useState } from "react";

import { deleteComment, getPostComments } from "../../services/comments.service";
import { deletePost } from "../../services/post.services";
import PostComment from "./PostComment";
import EditPost from "./EditPost";

import  {UserContext, UserContextType } from "../context/UserContext";


export default function PostCard({
  post,
  getPosts,
}: {
  post: PostCardI;
  getPosts: () => void;
}) {
  const [allComments, setAllComments] = useState<TopComment[]>([]);
  const [visibleComments, setVisibleComments] = useState(2);
  const [showEditPost, setshowEditPost] = useState(false);
  const [showDeleteDialouge, setshowDeleteDialouge] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [deleteCommentId, setDeleteCommentId] = useState<string | null>(null);
const {userDetails} :UserContextType= useContext(UserContext)
  async function getComments(postId: string) {
    try {
      const { data } = await getPostComments(postId);
      console.log(data.data.comments, "comments");
      setAllComments(data.data.comments || []);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getComments(post._id);
    setVisibleComments(2);
  }, [post._id]);

  function handleMoreComments() {
    setVisibleComments((prev) => prev + 2);
  }

  async function deleteMyPost(postId: string) {
    try {
      const { data } = await deletePost(postId);
      console.log(data);
      toast.success(data.message);
      setshowDeleteDialouge(false);

      getPosts();
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteMyComment(commentId: string) {
    try {
      const { data } = await deleteComment(post._id, commentId);
      console.log(data);
      toast.success(data.message);
      setDeleteCommentId(null);

      await getComments(post._id);
      getPosts();
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <article className="mx-auto my-3 w-full max-w-2xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

      {/* Post creator */}
      <header className="flex items-start justify-between gap-3 px-4 pt-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <img
            className="size-11 shrink-0 rounded-full object-cover ring-2 ring-white"
            src={post.user?.photo}
            alt={post.user?.name || "User"}
          />

          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-1.5">
              <span className="truncate text-sm font-semibold text-gray-900">
                {post.user?.name}
              </span>

              <span className="truncate text-xs text-gray-500">
                {post.user?.username}
              </span>
            </div>

            <div className="mt-0.5 flex items-center gap-1.5 text-xs text-gray-500">
              <span>
                {new Date(post.createdAt).toLocaleString("en-us", {
                  timeStyle: "short",
                  dateStyle: "full",
                })}
              </span>

              <span>·</span>
              <span>{post.privacy}</span>
            </div>
          </div>
        </div>

              
        {post.user._id === userDetails?._id ? <>

        <Dropdown>
          <Button aria-label="Menu" variant="ghost">
            <MoreHorizontal size={20} />
          </Button>
          <Dropdown.Popover>
            <Dropdown.Menu
              onAction={(key) => console.log(`Selected: ${key}`)}
            >
              <Dropdown.Item id="copy-Post" textValue="Copy Post">
                <Label>Save Post</Label>
              </Dropdown.Item>
              <Dropdown.Item
                onClick={() => setshowEditPost(true)}
                id="edit-Post"
                textValue="Edit Post"
              >
                <Label>Edit Post</Label>
              </Dropdown.Item>
              <Dropdown.Item
                onClick={() => setshowDeleteDialouge(true)}
                id="delete-Post"
                textValue="Delete Post"
                variant="danger"
              >
                <Label>Delete Post</Label>
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
        </> : <>

        <Dropdown>
          <Button aria-label="Menu" variant="ghost">
            <MoreHorizontal size={20} />
          </Button>
          <Dropdown.Popover>
            <Dropdown.Menu
              onAction={(key) => console.log(`Selected: ${key}`)}
            >
              <Dropdown.Item
                onClick={() => setshowDeleteDialouge(true)}
                id="delete-Post"
                textValue="Delete Post"
                variant="danger"
              >
                <Label>Delete Post</Label>
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
        </>}
      </header>

     
      <div className="px-4 pb-3 pt-3 text-sm leading-6 text-gray-800 sm:px-5">
        {showEditPost ? (
          <EditPost
            type="post"
            postId={post._id}
            initialContent={post.body}
            setshowEditPost={setshowEditPost}
            getPosts={getPosts}
          />
        ) : (
          <p>{post.body}</p>
        )}
      </div>

     
      {post.image && (
        <img
          className="block max-h-[520px] w-full bg-gray-100 object-cover"
          src={post.image}
          alt={post.body}
        />
      )}

     
      <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs text-gray-500 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="flex size-[18px] items-center justify-center rounded-full bg-rose-500 text-white">
            <Heart fill="currentColor" size={11} />
          </span>

          <span>{post.likesCount} likes</span>
        </div>

        <div className="flex gap-3">
          <span>{post.commentsCount} comments</span>
          <span>{post.sharesCount} shares</span>
        </div>
      </div>

      
      <div className="mx-4 flex items-center border-y border-gray-200 sm:mx-5">
        <button
          className="flex min-h-11 flex-1 items-center justify-center gap-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
          type="button"
        >
          <Heart size={18} />
          Like
        </button>

        <button
          className="flex min-h-11 flex-1 items-center justify-center gap-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
          onClick={() => document.getElementById("post-comment")?.focus()}
          type="button"
        >
          <MessageCircle size={18} />
          Comment
        </button>

        <button
          className="flex min-h-11 flex-1 items-center justify-center gap-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
          type="button"
        >
          <Share2 size={18} />
          Share
        </button>

        <Link to={`/postDetails/${post._id}`}>
          View Details
        </Link>
      </div>

      
      <section
        aria-label="Comments"
        className="px-4 pb-4 pt-3 sm:px-5"
      >
        {allComments.length > 0 ? (
          <>
            {allComments.slice(0, visibleComments).map((comment) => (
              <div className="my-3 space-y-3" key={comment._id}>
                <div className="flex items-start gap-2.5">
                  <img
                    alt={comment.commentCreator?.name || "User"}
                    className="mt-0.5 size-8 shrink-0 rounded-full object-cover"
                    src={comment.commentCreator?.photo}
                  />

                  <div className="flex justify-between w-full">
                    <div className="rounded-2xl bg-gray-100 px-3 py-2">
                      <div className="text-xs font-semibold text-gray-900">
                        <p>{comment.commentCreator.name}</p>
                      </div>
                      {editingCommentId === comment._id ? (
                        <EditPost
                          type="comment"
                          postId={post._id}
                          commentId={comment._id}
                          initialContent={comment.content}
                          setshowEditPost={() => setEditingCommentId(null)}
                          getPosts={() => getComments(post._id)}
                        />
                      ) : (
                        <p className="text-sm text-gray-700">
                          {comment.content}
                        </p>
                      )}
                      {comment.image && (
                        <div>
                          <img
                            src={comment.image}
                            alt=""
                            className="w-full h-40 object-cover"
                          />
                        </div>
                      )}
                    </div>

                    
                    {comment.commentCreator._id === userDetails?._id ? <>

                    <Dropdown>
                      <Button aria-label="Menu" variant="ghost">
                        <MoreHorizontal size={20} />
                      </Button>
                      <Dropdown.Popover>
                        <Dropdown.Menu
                          onAction={(key) => console.log(`Selected: ${key}`)}
                        >
                          <Dropdown.Item id="copy-Commnet" textValue="Copy Commnet">
                            <Label>Save Commnet</Label>
                          </Dropdown.Item>
                          <Dropdown.Item
                            onClick={() => setEditingCommentId(comment._id)}
                            id="edit-Commnet"
                            textValue="Edit Commnet"
                          >
                            <Label>Edit Commnet</Label>
                          </Dropdown.Item>
                          <Dropdown.Item
                            onClick={() => setDeleteCommentId(comment._id)}
                            id="delete-Commnet"
                            textValue="Delete Commnet"
                            variant="danger"
                          >
                            <Label>Delete Commnet</Label>
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown.Popover>
                    </Dropdown>
                    </> : <>

                    <Dropdown>
                      <Button aria-label="Menu" variant="ghost">
                        <MoreHorizontal size={20} />
                      </Button>
                      <Dropdown.Popover>
                        <Dropdown.Menu
                          onAction={(key) => console.log(`Selected: ${key}`)}
                        >
                          <Dropdown.Item
                            onClick={() => setDeleteCommentId(comment._id)}
                            id="delete-Commnet"
                            textValue="Delete Commnet"
                            variant="danger"
                          >
                            <Label>Delete Commnet</Label>
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown.Popover>
                    </Dropdown>
                    </>}
                  </div>
                </div>
              </div>
            ))}

            {allComments.length > visibleComments && (
              <button
                className="mb-3 flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-gray-900"
                type="button"
                onClick={handleMoreComments}
              >
                Show more comments
                <ChevronDown size={16} />
              </button>
            )}
          </>
        ) : (
          post.topComment && (
            <div className="my-3 space-y-3">
              <div className="flex items-start gap-2.5">
                <img
                  alt={post.topComment.commentCreator?.name || "User"}
                  className="mt-0.5 size-8 shrink-0 rounded-full object-cover"
                  src={post.topComment.commentCreator?.photo}
                />

                <div className="flex justify-between w-full">
                  <div className="rounded-2xl bg-gray-100 px-3 py-2">
                    <div className="text-xs flex flex-col gap-1 font-semibold text-gray-900">
                      <h2 className="text-green-400 text-sm font-black">
                        Top Comment
                      </h2>
                      <p>{post.topComment.commentCreator.name}</p>
                    </div>
                    {editingCommentId === post.topComment._id ? (
                      <EditPost
                        type="comment"
                        postId={post._id}
                        commentId={post.topComment._id}
                        initialContent={post.topComment.content}
                        setshowEditPost={() => setEditingCommentId(null)}
                        getPosts={() => getComments(post._id)}
                      />
                    ) : (
                      <p className="text-sm text-gray-700">
                        {post.topComment.content}
                      </p>
                    )}
                  </div>

                  {/* Top Comment Dropdown */}
                  {post.topComment.commentCreator._id === userDetails?._id ? <>

                  <Dropdown>
                    <Button aria-label="Menu" variant="ghost">
                      <MoreHorizontal size={20} />
                    </Button>
                    <Dropdown.Popover>
                      <Dropdown.Menu
                        onAction={(key) => console.log(`Selected: ${key}`)}
                      >
                        <Dropdown.Item id="copy-Commnet" textValue="Copy Commnet">
                          <Label>Save Commnet</Label>
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() => setEditingCommentId(post.topComment!._id)}
                          id="edit-Commnet"
                          textValue="Edit Commnet"
                        >
                          <Label>Edit Commnet</Label>
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() => setDeleteCommentId(post.topComment!._id)}
                          id="delete-Commnet"
                          textValue="Delete Commnet"
                          variant="danger"
                        >
                          <Label>Delete Commnet</Label>
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown.Popover>
                  </Dropdown>
                  </> : <>

                  <Dropdown>
                    <Button aria-label="Menu" variant="ghost">
                      <MoreHorizontal size={20} />
                    </Button>
                    <Dropdown.Popover>
                      <Dropdown.Menu
                        onAction={(key) => console.log(`Selected: ${key}`)}
                      >
                        <Dropdown.Item
                          onClick={() => setDeleteCommentId(post.topComment!._id)}
                          id="delete-Commnet"
                          textValue="Delete Commnet"
                          variant="danger"
                        >
                          <Label>Delete Commnet</Label>
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown.Popover>
                  </Dropdown>
                  </>}
                </div>
              </div>
            </div>
          )
        )}

        
        <PostComment
          postId={post._id}
          getComments={getComments}
        />

      </section>

      {/* delete post dialouge */}
      <AlertDialog
        isOpen={showDeleteDialouge}
        onOpenChange={setshowDeleteDialouge}
      >
        <AlertDialog.Backdrop>
          <AlertDialog.Container>
            <AlertDialog.Dialog className="sm:max-w-[400px]">
              <AlertDialog.CloseTrigger />
              <AlertDialog.Header>
                <AlertDialog.Icon status="danger" />
                <AlertDialog.Heading>Delete post permanently?</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <p>
                  This will permanently delete this post and all of its
                  data. This action cannot be undone.
                </p>
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <Button onClick={() => setshowDeleteDialouge(false)} slot="close" variant="tertiary">
                  Cancel
                </Button>
                <Button onClick={() => deleteMyPost(post._id)} variant="danger">
                  Delete Post
                </Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>

      {/* delete comment dialouge */}
      <AlertDialog
        isOpen={deleteCommentId !== null}
        onOpenChange={(isOpen) => !isOpen && setDeleteCommentId(null)}
      >
        <AlertDialog.Backdrop>
          <AlertDialog.Container>
            <AlertDialog.Dialog className="sm:max-w-[400px]">
              <AlertDialog.CloseTrigger />
              <AlertDialog.Header>
                <AlertDialog.Icon status="danger" />
                <AlertDialog.Heading>Delete comment permanently?</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <p>
                  This will permanently delete this comment.
                  This action cannot be undone.
                </p>
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <Button onClick={() => setDeleteCommentId(null)} slot="close" variant="tertiary">
                  Cancel
                </Button>
                <Button
                  onClick={() => deleteMyComment(deleteCommentId as string)}
                  variant="danger"
                >
                  Delete Comment
                </Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </article>
  );
}