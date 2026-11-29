import axios from "axios";

const baseUrl = import.meta.env.VITE_BASE_URL;

export async function getPostComments(postId: string) {
  const response = await axios.get(
    `${baseUrl}/posts/${postId}/comments`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    }
  );

  return response;
}

export async function createPostComment(
  postId: string,
  formData: FormData
) {
  const response = await axios.post(
    `${baseUrl}/posts/${postId}/comments`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    }
  );

  return response;
}

export async function updateComment(
  postId: string,
  commentId: string,
  formData: FormData
) {
  const response = await axios.put(
    `${baseUrl}/posts/${postId}/comments/${commentId}`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    }
  );

  return response;
}

export async function deleteComment(postId: string, commentId: string) {
  const response = await axios.delete(
    `${baseUrl}/posts/${postId}/comments/${commentId}`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    }
  );

  return response;
}