import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { FaStar } from 'react-icons/fa';

const Reviews = ({ eventId, user }) => {
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitLoading, setSubmitLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const { data } = await api.get(`/api/reviews/${eventId}`);
                setReviews(data);
                setLoading(false);
            } catch (err) {
                // It's okay if there are no reviews yet or the endpoint 404s
                console.log("No reviews found or error fetching reviews");
                setLoading(false);
            }
        };
        fetchReviews();
    }, [eventId]);

    const submitReview = async (e) => {
        e.preventDefault();
        setSubmitLoading(true);
        setError('');
        try {
            const { data } = await api.post('/api/reviews', {
                eventId,
                rating,
                comment
            });
            // Add new review to the list immediately
            setReviews([...reviews, { ...data, user: { name: user.name } }]); 
            setComment('');
            setRating(5);
            setSubmitLoading(false);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to submit review');
            setSubmitLoading(false);
        }
    };

    return (
        <div className="mt-12 bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Reviews ({reviews.length})</h2>
            
            {/* Reviews List */}
            <div className="space-y-6 mb-10">
                {reviews.length === 0 && <p className="text-gray-500">No reviews yet. Be the first to review!</p>}
                {reviews.map((review) => (
                    <div key={review._id} className="border-b pb-4">
                        <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold text-gray-700">{review.user?.name || 'Anonymous'}</span>
                            <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'} />
                                ))}
                            </div>
                        </div>
                        <p className="text-gray-600">{review.comment}</p>
                        <p className="text-xs text-gray-400 mt-2">{new Date(review.createdAt).toLocaleDateString()}</p>
                    </div>
                ))}
            </div>

            {/* Write a Review Form */}
            {user ? (
                <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">Write a Customer Review</h3>
                    {error && <p className="text-red-500 mb-4">{error}</p>}
                    <form onSubmit={submitReview}>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                            <select 
                                value={rating} 
                                onChange={(e) => setRating(Number(e.target.value))}
                                className="w-full border rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                            >
                                <option value="5">5 - Excellent</option>
                                <option value="4">4 - Very Good</option>
                                <option value="3">3 - Good</option>
                                <option value="2">2 - Fair</option>
                                <option value="1">1 - Poor</option>
                            </select>
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                            <textarea
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                rows="3"
                                className="w-full border rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                required
                                placeholder="Share your experience..."
                            ></textarea>
                        </div>
                        <button 
                            type="submit" 
                            disabled={submitLoading}
                            className="bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 transition duration-300"
                        >
                            {submitLoading ? 'Submitting...' : 'Submit Review'}
                        </button>
                    </form>
                </div>
            ) : (
                <div className="bg-gray-50 p-6 rounded-lg text-center">
                    <p className="text-gray-600">Please <a href="/login" className="text-indigo-600 font-semibold hover:underline">login</a> to leave a review.</p>
                </div>
            )}
        </div>
    );
};

export default Reviews;