import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import { posts } from '../posts';

export default function Blog() {
  return (
    <div className="page blog">
      <h1>Blog<span>.</span></h1>
      {posts.map(post => (
        <Link className="post-link" key={post.slug} to={`/blog/${post.slug}`}>
          <div>
            <h2>{post.title}</h2>
            <p>{post.summary}</p>
          </div>
          <FiArrowUpRight />
        </Link>
      ))}
    </div>
  );
}
