import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { marked } from 'marked';
import { posts } from '../posts';

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find(entry => entry.slug === slug);

  return (
    <div className="page article-page">
      <Link className="text-link" to="/blog"><FiArrowLeft /> All posts</Link>
      {post ? (
        <article className="prose prose-lg dark:prose-invert" dangerouslySetInnerHTML={{ __html: marked.parse(post.body) }} />
      ) : <h1>Post not found.</h1>}
    </div>
  );
}
