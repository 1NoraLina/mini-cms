import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { postsAPI } from '../services/api';
import { Edit, Trash2, Plus } from 'lucide-react';

const Dashboard = () => {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchMyPosts();
  }, [navigate]);

  const fetchMyPosts = async () => {
    try {
      const response = await postsAPI.getAll();
      const username = localStorage.getItem('username');
      const myPosts = response.data.filter(post => post.author === username);
      setPosts(myPosts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await postsAPI.delete(id);
        setPosts(posts.filter(post => post._id !== id));
      } catch (error) {
        console.error('Error deleting post:', error);
        alert('Failed to delete post');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">My Posts Dashboard</h1>
          <Link
            to="/create"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition flex items-center gap-2"
          >
            <Plus size={20} />
            New Post
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <p className="text-xl text-gray-600 mb-4">
              You haven't created any posts yet.
            </p>
            <Link
              to="/create"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Create Your First Post
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {posts.map((post) => (
              <div key={post._id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {post.content}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>📅 {new Date(post.createdAt).toLocaleDateString()}</span>
                      <span>📁 {post.category}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/edit/${post._id}`}
                      className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
                    >
                      <Edit size={20} />
                    </Link>
                    <button
                      onClick={() => handleDelete(post._id)}
                      className="bg-red-500 text-white p-3 rounded-lg hover:bg-red-600 transition"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;