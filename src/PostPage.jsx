import { PostIndex } from "./PostIndex";
import { PostNew } from "./PostNew";

export function PostPage() {

  let posts = [
    {
      id: 1,
      title: "Sunset View",
      body: "Therapy on the beach",
      image_url: "https://tse2.mm.bing.net/th/id/OIP.LWRkQpOtblxyhT_-8RXQygHaEo?rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      id: 2,
      title: "Moony Night",
      body: "Lost in the stars",
      image_url: "https://tse3.mm.bing.net/th/id/OIP.sDOwetUDhQ5QUdDesvddCwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
    },


  ];

  return (
    <div>
      <PostNew />
      <PostIndex posts_prop={posts} />
    </div>
  );
}
