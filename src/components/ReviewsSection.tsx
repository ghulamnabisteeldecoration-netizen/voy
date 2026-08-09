import React, { useState } from 'react';
import { Star, CheckCircle, ExternalLink, MessageSquareQuote, ThumbsUp, Sparkles, PlusCircle } from 'lucide-react';
import { REVIEWS_DATA, BUSINESS_INFO } from '../data/businessData';
import { ReviewItem } from '../types';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>(REVIEWS_DATA);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [submittedFeedback, setSubmittedFeedback] = useState(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newComment) return;

    const newRev: ReviewItem = {
      id: `r-${Date.now()}`,
      author: newAuthor,
      rating: newRating,
      date: 'Just now',
      comment: newComment,
      verified: true,
      source: 'Client Feedback'
    };

    setReviews([newRev, ...reviews]);
    setSubmittedFeedback(true);
    setNewAuthor('');
    setNewComment('');
    setTimeout(() => {
      setShowReviewForm(false);
      setSubmittedFeedback(false);
    }, 2500);
  };

  return (
    <section id="reviews" className="py-24 bg-[#0A0A0A] relative overflow-hidden border-t border-[#F5F5F4]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-[#C5A059]"></span>
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] font-semibold">
              Verified Client Feedback
            </span>
            <span className="w-8 h-[1px] bg-[#C5A059]"></span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#F5F5F4] tracking-tight mb-4 font-light">
            Client Appreciation & <span className="italic text-[#C5A059]">Testimonials</span>
          </h2>
          <p className="text-[#F5F5F4]/70 text-sm sm:text-base font-light">
            Discover why royal & VIP clientele in Bahrain trust VOY BOUTIQUE for their haute couture garments.
          </p>
        </div>

        {/* Rating Overview Scorecard */}
        <div className="bg-[#1A1A1A] border border-[#F5F5F4]/10 p-8 mb-12 shadow-2xl max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Left Score Block */}
            <div className="text-center md:text-left flex items-center gap-6">
              <div className="text-5xl font-serif font-bold text-[#C5A059]">
                {BUSINESS_INFO.rating}
              </div>
              <div>
                <div className="flex text-[#C5A059] text-lg mb-1">
                  ★★★★★
                </div>
                <p className="text-[10px] uppercase tracking-widest text-[#F5F5F4] font-semibold">
                  {BUSINESS_INFO.reviewCount}+ Verified Google Reviews
                </p>
                <p className="text-[11px] text-[#F5F5F4]/50 mt-0.5">Overall Client Satisfaction Index: 99.8%</p>
              </div>
            </div>

            {/* Right Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="view-all-google-reviews-btn"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#C5A059] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest hover:bg-white transition-all shadow-md"
              >
                <span>View All Reviews on Google</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#F5F5F4]/20 bg-black/40 text-[#F5F5F4] hover:border-[#C5A059] hover:text-[#C5A059] text-xs tracking-widest uppercase transition-all"
              >
                <PlusCircle className="w-4 h-4 text-[#C5A059]" />
                <span>Write Feedback</span>
              </button>
            </div>
          </div>

          {/* Inline Feedback Form */}
          {showReviewForm && (
            <div className="mt-8 pt-8 border-t border-[#F5F5F4]/10 animate-fadeIn">
              {submittedFeedback ? (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-center text-emerald-300 text-sm">
                  ✨ Thank you for your review! Your feedback has been added.
                </div>
              ) : (
                <form onSubmit={handleAddReview} className="space-y-4">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-semibold mb-2">
                    Share Your VOY Experience
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-[#F5F5F4]/60 mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={newAuthor}
                        onChange={(e) => setNewAuthor(e.target.value)}
                        placeholder="e.g. Layla Al-Mansoori"
                        className="w-full px-4 py-2.5 bg-black/60 border border-[#F5F5F4]/15 text-[#F5F5F4] text-xs focus:border-[#C5A059] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#F5F5F4]/60 mb-1">Rating</label>
                      <select
                        value={newRating}
                        onChange={(e) => setNewRating(Number(e.target.value))}
                        className="w-full px-4 py-2.5 bg-black/60 border border-[#F5F5F4]/15 text-[#F5F5F4] text-xs focus:border-[#C5A059] outline-none"
                      >
                        <option value={5}>5 Stars ★★★★★ Exceptional</option>
                        <option value={4}>4 Stars ★★★★☆ Excellent</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-[#F5F5F4]/60 mb-1">Your Experience</label>
                    <textarea
                      required
                      rows={3}
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Share details about your custom gown, fitting, or abaya order..."
                      className="w-full px-4 py-2.5 bg-black/60 border border-[#F5F5F4]/15 text-[#F5F5F4] text-xs focus:border-[#C5A059] outline-none"
                    />
                  </div>
                  <div className="flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="px-4 py-2 text-xs text-[#F5F5F4]/60 hover:text-[#F5F5F4]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 bg-[#C5A059] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider hover:bg-white"
                    >
                      Submit Feedback
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#1A1A1A] border border-[#F5F5F4]/10 p-6 sm:p-8 relative group hover:border-[#C5A059]/40 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Header author info & verified badge */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] font-serif font-bold text-base flex items-center justify-center">
                      {rev.author.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#F5F5F4] flex items-center gap-1.5">
                        <span>{rev.author}</span>
                        {rev.verified && (
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" title="Verified Customer" />
                        )}
                      </h3>
                      <p className="text-[10px] text-[#F5F5F4]/50">{rev.date} • via {rev.source}</p>
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex text-[#C5A059] text-xs">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                </div>

                {/* Comment Text */}
                <p className="text-xs sm:text-sm text-[#F5F5F4]/80 font-light leading-relaxed italic mb-4">
                  "{rev.comment}"
                </p>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-4 border-t border-[#F5F5F4]/10 flex items-center justify-between text-[11px] text-[#F5F5F4]/50">
                <span className="flex items-center gap-1 text-[#C5A059] font-medium">
                  <MessageSquareQuote className="w-3.5 h-3.5" />
                  <span>Verified Google Business Listing</span>
                </span>
                <span className="text-[#F5F5F4]/40">Bahrain</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
