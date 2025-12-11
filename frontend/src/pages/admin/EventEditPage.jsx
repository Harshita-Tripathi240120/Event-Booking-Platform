import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios';

const EventEditPage = () => {
  const { id: eventId } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState(''); 
  // New state to hold the local preview URL
  const [previewImage, setPreviewImage] = useState('');
  const [venue, setVenue] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [price, setPrice] = useState(0);
  const [totalSeats, setTotalSeats] = useState(0);
  
  const [loadingUpload, setLoadingUpload] = useState(false);
  const [errorUpload, setErrorUpload] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [loadingUpdate, setLoadingUpdate] = useState(false);
  const [errorUpdate, setErrorUpdate] = useState('');

  // Base URL for images
  const BASE_URL = 'http://localhost:5001';

  useEffect(() => {
    if (eventId) {
      const fetchEvent = async () => {
        try {
          setLoading(true);
          const { data } = await api.get(`/api/events/${eventId}`);
          setTitle(data.title);
          setDescription(data.description);
          setCategory(data.category);
          setImage(data.image || '');
          
          // Logic to determine what to show in the preview
          if (data.image) {
             // If it's a full URL (external link), use it as is
             if (data.image.startsWith('http')) {
                 setPreviewImage(data.image);
             } else {
                 // If it's a local upload path, prepend the backend URL
                 setPreviewImage(`${BASE_URL}${data.image}`);
             }
          }
          
          setVenue(data.venue);
          setDate(data.date ? data.date.substring(0, 10) : '');
          setTime(data.time);
          setPrice(data.price);
          setTotalSeats(data.totalSeats);
          setLoading(false);
        } catch (err) {
          setError(err.response?.data?.message || 'Failed to fetch event');
          setLoading(false);
        }
      };
      fetchEvent();
    }
  }, [eventId]);

  const uploadFileHandler = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // 1. Show local preview immediately for better UX
    const objectUrl = URL.createObjectURL(file);
    setPreviewImage(objectUrl);

    // 2. Prepare for upload
    const formData = new FormData();
    formData.append('image', file);
    setLoadingUpload(true);
    setErrorUpload('');

    try {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      const { data } = await api.post('/api/upload', formData, config);
      
      // 3. Update state with the server path
      setImage(data.image);
      setLoadingUpload(false);
    } catch (error) {
      console.error(error);
      setErrorUpload('Image upload failed. Please try again.');
      setLoadingUpload(false);
    }
  };


  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoadingUpdate(true);
      const eventData = {
        title,
        description,
        category,
        image, // This will be the path returned from the upload endpoint
        venue,
        date,
        time,
        price,
        totalSeats,
      };
      if (eventId) {
        await api.put(`/api/events/${eventId}`, eventData);
      } else {
        await api.post('/api/events', eventData);
      }
      setLoadingUpdate(false);
      navigate('/admin/events');
    } catch (err) {
      setErrorUpdate(err.response?.data?.message || 'An error occurred');
      setLoadingUpdate(false);
    }
  };

  if (loading) return <div className="text-center p-8">Loading event details...</div>;
  if (error) return <div className="text-center p-8 text-red-500">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/admin/events" className="inline-block bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 mb-6">
        &larr; Go Back
      </Link>
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">{eventId ? 'Edit Event' : 'Create a New Event'}</h1>
        {errorUpdate && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{errorUpdate}</div>}

        <form onSubmit={submitHandler} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
            <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" required />
          </div>

          {/* Improved Image Upload Section */}
          <div>
            <label htmlFor="image-file" className="block text-sm font-medium text-gray-700 font-bold mb-2">Event Banner</label>
            
            {/* Visual Image Preview */}
            {previewImage && (
                <div className="mb-4 relative group">
                    <img src={previewImage} alt="Event Preview" className="h-64 w-full object-cover rounded-lg border border-gray-300 shadow-sm" />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 rounded-lg"></div>
                </div>
            )}

            <div className="flex items-center space-x-4">
                <label className="cursor-pointer bg-indigo-50 text-indigo-700 hover:bg-indigo-100 px-4 py-2 rounded-md font-semibold transition duration-300 border border-indigo-200">
                    <span>Choose File</span>
                    <input
                        type="file"
                        id="image-file"
                        onChange={uploadFileHandler}
                        className="hidden"
                    />
                </label>
                <span className="text-gray-500 text-sm italic">
                    {loadingUpload ? 'Uploading...' : 'No file chosen'}
                </span>
            </div>
            
            {/* Hidden Input to store the URL/Path */}
            <input
              type="text"
              id="image-url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Or enter image URL manually"
              className="mt-2 block w-full rounded-md border-gray-300 shadow-sm text-sm text-gray-500 bg-gray-50"
            />
            {errorUpload && <p className="text-red-500 text-sm mt-1">{errorUpload}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
                <input type="text" id="category" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g., Music" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" required />
            </div>
            <div>
                <label htmlFor="venue" className="block text-sm font-medium text-gray-700">Venue</label>
                <input type="text" id="venue" value={venue} onChange={(e) => setVenue(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" required />
            </div>
          </div>

           <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
            <textarea id="description" rows="4" value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" required></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
              <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" required />
            </div>
            <div>
              <label htmlFor="time" className="block text-sm font-medium text-gray-700">Time</label>
              <input type="text" id="time" value={time} placeholder="e.g., 8:00 PM" onChange={(e) => setTime(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" required />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price ($)</label>
              <input type="number" id="price" min="0" value={price} onChange={(e) => setPrice(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" required />
            </div>
            <div>
              <label htmlFor="totalSeats" className="block text-sm font-medium text-gray-700">Total Seats</label>
              <input type="number" id="totalSeats" min="0" value={totalSeats} onChange={(e) => setTotalSeats(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" required />
            </div>
          </div>

          <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300" disabled={loadingUpdate || loadingUpload}>
            {loadingUpdate ? 'Saving...' : (eventId ? 'Update Event' : 'Create Event')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EventEditPage;