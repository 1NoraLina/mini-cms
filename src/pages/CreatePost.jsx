import { useNavigate } from 'react-router-dom';
import { postsAPI } from '../services/api';
import PostForm from '../components/PostForm';
import { useEffect } from 'react';

const CreatePost = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  const handleSubmit = async (formData) => {
    try {
      await postsAPI.create(formData);
      alert('Post created successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Error creating post:', error);
      alert('Failed to create post');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Create New Post ✍️</h1>
        <PostForm onSubmit={handleSubmit} submitLabel="Publish Post" />
      </div>
    </div>
  );
};

export default CreatePost;