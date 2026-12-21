import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  Heart,
  ShoppingCart,
  Zap,
  Truck,
  RefreshCw,
  ShieldCheck,
  Share2,
  Plus,
  Minus,
  Check,
} from 'lucide-react';
import { WhatsAppActionButton } from '../components/ui/WhatsAppIcon';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import StarRating from '../components/ui/StarRating';
import ProductGrid from '../components/product/ProductGrid';

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { products, categories, settings, getReviewsForProduct, addReview } = useStore();
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const product = products.find((p) => p.slug === slug);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariants, setSelectedVariants] = useState({});
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [copied, setCopied] = useState(false);

  // Review form state
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
    if (product?.variants) {
      const defaults = {};
      product.variants.forEach((v) => {
        if (v.options?.length > 0) {
          defaults[v.type] = v.options[0].value;
        }
      });
      setSelectedVariants(defaults);
    } else {
      setSelectedVariants({});
    }
  }, [slug, product]);

  if (!product) {
    return (
      <div className="container py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-gray-900 bn">পণ্যটি পাওয়া যায়নি!</h1>
        <Link to="/shop" className="btn-primary text-sm">
          সব পণ্য দেখুন
        </Link>
      </div>
    );
  }

  const category = categories.find((c) => c.slug === product.category);
  const productReviews = getReviewsForProduct(product.id);
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 5);

  // Dynamic price & stock from selected variant
  let activePrice = product.price;
  let activeStock = product.stock || 20;
  if (product.variants) {
    for (const variant of product.variants) {
      const val = selectedVariants[variant.type];
      const opt = variant.options.find((o) => o.value === val);
      if (opt?.price) activePrice = opt.price;
      if (opt?.stock !== undefined) activeStock = opt.stock;
    }
  }

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addItem(product, quantity, selectedVariants, true);
  };

  const handleOrderNow = () => {
    addItem(product, quantity, selectedVariants, false);
    navigate('/checkout');
  };

  const handleWhatsAppOrder = () => {
    const variantStr = Object.entries(selectedVariants)
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ');
    const text = encodeURIComponent(
      `আসসালামু আলাইকুম! আমি এই পণ্যটি অর্ডার করতে চাই:\n` +
        `পণ্য: ${product.name}\n` +
        (variantStr ? `ভ্যারিয়েন্ট: ${variantStr}\n` : '') +
        `পরিমাণ: ${quantity}\n` +
        `দাম: ৳${activePrice * quantity}`
    );
    window.open(`https://wa.me/${settings.whatsapp}?text=${text}`, '_blank');
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;
    addReview(product.id, {
      userName: reviewName.trim(),
      rating: reviewRating,
      comment: reviewComment.trim(),
    });
    setReviewName('');
    setReviewComment('');
    setReviewRating(5);
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  const stockPercent = Math.min(100, Math.max(12, Math.round((activeStock / 100) * 100)));

  return (
    <div className="container py-6 md:py-10">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-[#e90707]">হোম</Link>
        <ChevronRight size={14} />
        {category && (
          <>
            <Link to={`/category/${category.slug}`} className="hover:text-[#e90707]">
              {category.name}
            </Link>
            <ChevronRight size={14} />
          </>
        )}
        <span className="text-gray-900 font-medium truncate bn">{product.name}</span>
      </nav>

      {/* Main 2-Col Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-5 space-y-3">
          <div className="relative aspect-square rounded-2xl overflow-hidden border border-gray-100 bg-gray-50">
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.discount > 0 && (
              <span className="absolute top-3 left-3 bg-[#e90707] text-white text-xs font-bold px-3 py-1 rounded-full">
                -{product.discount}% ছাড়
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 shrink-0 transition ${
                    selectedImage === idx
                      ? 'border-[#e90707] shadow-sm'
                      : 'border-gray-100 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info & Actions */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                {product.name}
              </h1>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-2.5 rounded-full border transition ${
                    wishlisted
                      ? 'bg-[#e90707] text-white border-[#e90707]'
                      : 'border-gray-200 text-gray-600 hover:border-[#e90707] hover:text-[#e90707]'
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <Heart size={18} className={wishlisted ? 'fill-white' : ''} />
                </button>
                <button
                  onClick={handleShare}
                  className="p-2.5 rounded-full border border-gray-200 text-gray-600 hover:border-[#e90707] hover:text-[#e90707] transition"
                  aria-label="Share product"
                >
                  {copied ? <Check size={18} className="text-green-600" /> : <Share2 size={18} />}
                </button>
              </div>
            </div>

            <p className="text-sm text-gray-500 mt-1">{product.nameEn}</p>

            <div className="flex flex-wrap items-center gap-4 mt-3">
              <StarRating
                rating={product.rating}
                reviewCount={product.reviewCount + productReviews.length}
                size={15}
              />
              <span className="text-xs text-gray-400">|</span>
              <span className="text-xs font-medium text-green-700 bg-green-50 px-2.5 py-0.5 rounded-full">
                {product.soldCount}+ বিক্রি হয়েছে
              </span>
            </div>
          </div>

          {/* Price Block */}
          <div className="p-4 rounded-2xl bg-red-50/40 border border-red-100 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl sm:text-4xl font-extrabold text-[#e90707]">৳{activePrice}</span>
            {product.originalPrice > activePrice && (
              <>
                <span className="text-lg font-medium text-gray-500 line-through">
                  ৳{product.originalPrice}
                </span>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                  সাশ্রয় ৳{product.originalPrice - activePrice}
                </span>
              </>
            )}
          </div>

          {/* Stock Progress */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-gray-600 bn">স্টক অবস্থা:</span>
              <span className={activeStock > 5 ? 'text-green-600' : 'text-[#e90707]'}>
                {activeStock}টি স্টকে আছে
              </span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#e90707] rounded-full transition-all"
                style={{ width: `${stockPercent}%` }}
              />
            </div>
          </div>

          {/* Variant Selectors */}
          {product.variants?.length > 0 && (
            <div className="space-y-4">
              {product.variants.map((variant) => (
                <div key={variant.type}>
                  <label className="block text-sm font-semibold text-gray-800 mb-2 bn">
                    {variant.label}:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {variant.options.map((opt) => {
                      const active = selectedVariants[variant.type] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() =>
                            setSelectedVariants((prev) => ({
                              ...prev,
                              [variant.type]: opt.value,
                            }))
                          }
                          className={`px-4 py-2 rounded-xl text-sm font-medium border transition ${
                            active
                              ? 'border-[#e90707] bg-red-50 text-[#e90707] font-semibold'
                              : 'border-gray-200 text-gray-700 hover:border-gray-400'
                          }`}
                        >
                          {opt.label}
                          {opt.price && opt.price !== product.price && (
                            <span className="ml-1 text-xs">(৳{opt.price})</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quantity & Primary CTAs */}
          <div className="space-y-3 pt-2">
            {/* Live Bill Preview */}
            <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-red-50/70 border border-red-100 text-xs sm:text-sm bn">
              <span className="text-gray-700 font-medium">
                মোট বিল ({quantity} পিস × ৳{activePrice}):
              </span>
              <span className="text-base font-extrabold text-[#e90707]">
                ৳{(activePrice * quantity).toLocaleString('en-US')}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Qty Stepper */}
              <div className="inline-flex items-center border border-gray-300 rounded-full bg-white h-12 px-2">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 flex items-center justify-center text-gray-700 hover:text-[#e90707]"
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center font-bold text-base">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(activeStock, q + 1))}
                  className="w-9 h-9 flex items-center justify-center text-gray-700 hover:text-[#e90707]"
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 min-w-[160px] h-12 btn-outline text-sm sm:text-base"
              >
                <ShoppingCart size={18} />
                <span className="bn">কার্টে যোগ করুন</span>
              </button>

              <button
                onClick={handleOrderNow}
                className="flex-1 min-w-[160px] h-12 btn-primary text-sm sm:text-base"
              >
                <Zap size={18} />
                <span className="bn">এখনই অর্ডার করুন</span>
              </button>
            </div>

            {/* Order via WhatsApp */}
            <WhatsAppActionButton
              onClick={handleWhatsAppOrder}
              label="হোয়াটসঅ্যাপে অর্ডার করুন"
            />
          </div>

          {/* 3 Trust Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="flex items-center gap-2.5 p-3 rounded-xl border border-gray-100 bg-gray-50">
              <Truck size={18} className="text-[#e90707] shrink-0" />
              <div className="text-xs">
                <p className="font-semibold text-gray-900 bn">দ্রুত ডেলিভারি</p>
                <p className="text-gray-500 bn">ঢাকায় ১-২ দিন</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl border border-gray-100 bg-gray-50">
              <RefreshCw size={18} className="text-[#e90707] shrink-0" />
              <div className="text-xs">
                <p className="font-semibold text-gray-900 bn">সহজ রিটার্ন</p>
                <p className="text-gray-500 bn">৩ দিনের মধ্যে</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl border border-gray-100 bg-gray-50">
              <ShieldCheck size={18} className="text-[#e90707] shrink-0" />
              <div className="text-xs">
                <p className="font-semibold text-gray-900 bn">১০০% অরিজিনাল</p>
                <p className="text-gray-500 bn">ক্যাশ অন ডেলিভারি</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Description / Reviews / Shipping */}
      <div className="mt-12 border-t border-gray-200 pt-8">
        <div className="flex gap-2 sm:gap-4 border-b border-gray-200 mb-6 overflow-x-auto">
          {[
            { id: 'details', label: 'পণ্যের বিবরণ' },
            { id: 'reviews', label: `রিভিউ (${productReviews.length})` },
            { id: 'shipping', label: 'ডেলিভারি তথ্য' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 px-3 text-sm sm:text-base font-semibold border-b-2 transition whitespace-nowrap bn ${
                activeTab === tab.id
                  ? 'border-[#e90707] text-[#e90707]'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'details' && (
          <div className="max-w-3xl space-y-4 text-gray-700 leading-relaxed bn">
            <p>{product.description}</p>
            {product.features?.length > 0 && (
              <div>
                <h3 className="font-bold text-gray-900 mb-2">মূল বৈশিষ্ট্যসমূহ:</h3>
                <ul className="space-y-1.5 list-disc list-inside text-sm">
                  {product.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              {productReviews.length === 0 ? (
                <p className="text-gray-500 text-sm bn">
                  এখনো কোনো রিভিউ নেই। প্রথম রিভিউ দিন!
                </p>
              ) : (
                productReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-2xl border border-gray-100 bg-gray-50 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-gray-900 bn">
                        {rev.userName}
                      </span>
                      <span className="text-xs text-gray-400">{rev.date}</span>
                    </div>
                    <StarRating rating={rev.rating} size={13} />
                    <p className="text-sm text-gray-700 bn">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>

            <div className="lg:col-span-5">
              <form
                onSubmit={handleReviewSubmit}
                className="p-5 rounded-2xl border border-gray-200 bg-white space-y-4"
              >
                <h3 className="font-bold text-base text-gray-900 bn">রিভিউ লিখুন</h3>
                {reviewSubmitted && (
                  <p className="text-xs font-semibold text-green-700 bg-green-50 p-2.5 rounded-lg bn">
                    ধন্যবাদ! আপনার রিভিউ যোগ হয়েছে।
                  </p>
                )}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1 bn">
                    আপনার নাম *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="আপনার নাম"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:border-[#e90707] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1 bn">
                    রেটিং
                  </label>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm bg-white focus:border-[#e90707] outline-none"
                  >
                    <option value={5}>৫ স্টার — অসাধারণ</option>
                    <option value={4}>৪ স্টার — ভালো</option>
                    <option value={3}>৩ স্টার — মোটামুটি</option>
                    <option value={2}>২ স্টার — দুর্বল</option>
                    <option value={1}>১ স্টার — খারাপ</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1 bn">
                    মতামত *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="পণ্যটি সম্পর্কে আপনার অভিজ্ঞতা লিখুন..."
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:border-[#e90707] outline-none"
                  />
                </div>
                <button type="submit" className="w-full btn-primary text-sm">
                  রিভিউ জমা দিন
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'shipping' && (
          <div className="max-w-3xl space-y-3 text-sm text-gray-700 bn">
            <p>• ঢাকার ভিতরে ডেলিভারি চার্জ: <strong>৳{settings.deliveryCharge.insideDhaka}</strong> (১-২ কার্যদিবস)</p>
            <p>• ঢাকার বাইরে ডেলিভারি চার্জ: <strong>৳{settings.deliveryCharge.outsideDhaka}</strong> (৩-৫ কার্যদিবস)</p>
            <p>• <strong>৳{settings.freeDeliveryMinOrder}</strong> টাকার উপরে অর্ডারে ফ্রি ডেলিভারি!</p>
            <p>• ক্যাশ অন ডেলিভারি সুবিধা: পণ্য হাতে পেয়ে দেখে টাকা পরিশোধ করুন।</p>
          </div>
        )}
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-14 pt-8 border-t border-gray-100">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 bn">
            সম্পর্কিত পণ্যসমূহ
          </h2>
          <ProductGrid products={relatedProducts} />
        </div>
      )}
    </div>
  );
}

