export function PostNew() {
  return (
    <div id="post-new">
      <h1>New Post</h1>
      <form>
        <p>Title: <input type="text" /></p>
        <p>Body: <textarea></textarea></p>
        <p>Image URL: <input type="text" /></p>
        <button type="submit">Create Post</button>                  
      </form>
    </div>
  );
}
