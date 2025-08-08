
  "use client"
import RelatedBlogs from "../components/RelatedBlogs"
export default function () {
  return (
    <div className="bg-gray-100 min-h-screen p-4">
       <p className="bg-amber-200 font-bold ">This is the blog page content.</p>
      <h1>Here you can find related blogs to my blog</h1>
  
      <RelatedBlogs />
    </div>
  );
}