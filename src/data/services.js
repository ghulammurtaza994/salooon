// Category keys drive both the filter pills and each service's tag.
export const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'hair', label: 'Hair' },
  { key: 'beard', label: 'Beard' },
  { key: 'face', label: 'Face' },
  { key: 'massage', label: 'Massage' },
  { key: 'hands-feet', label: 'Hands & Feet' },
  { key: 'treatments', label: 'Treatments' },
];

// icon names correspond to lucide-react components rendered in Services.jsx
export const SERVICES = [
  // Hair
  { id: 'hair-cut', name: 'Hair Cut', category: 'hair', icon: 'Scissors', price: 'Rs. 500', desc: 'A precise cut shaped to your face and lifestyle, finished with a hot towel.' },
  { id: 'hair-styling', name: 'Hair Styling', category: 'hair', icon: 'Wind', price: 'Rs. 700', desc: 'Wash, blow-dry and styling with premium products for a lasting finish.' },
  { id: 'hair-wash', name: 'Hair Wash', category: 'hair', icon: 'Droplets', price: 'Rs. 300', desc: 'A deep-cleansing wash with a relaxing scalp massage.' },
  { id: 'hair-spa', name: 'Hair Spa', category: 'hair', icon: 'Sparkles', price: 'Rs. 2,000', desc: 'Nourishing spa treatment that restores shine and softness.' },
  { id: 'hair-care', name: 'Hair Care Treatment', category: 'hair', icon: 'Leaf', price: 'Rs. 5,000', desc: 'A restorative course targeting damage, dryness and thinning.' },
  { id: 'hair-protein', name: 'Hair Protein Treatment', category: 'treatments', icon: 'FlaskConical', price: 'Rs. 3,000+', desc: 'Rebuilds strand strength and reduces breakage from the inside out.' },
  { id: 'keratin', name: 'Keratin Treatment', category: 'treatments', icon: 'FlaskConical', price: 'Rs. 8,000+', desc: 'Smooths frizz and adds long-lasting shine for weeks at a time.' },
  { id: 'hair-straightening', name: 'Hair Straightening', category: 'treatments', icon: 'AlignJustify', price: 'Rs. 6,000+', desc: 'A sleek, manageable finish that holds through humidity.' },
  // Beard & Shaving
  { id: 'beard-trim', name: 'Beard Trim & Styling', category: 'beard', icon: 'Scissors', price: 'Rs. 500', desc: 'Sharp lines and shape, tailored to your beard\'s growth pattern.' },
  { id: 'clean-shave', name: 'Clean Shave', category: 'beard', icon: 'Sparkle', price: 'Rs. 500', desc: 'A traditional straight-razor shave with hot towel prep.' },
  { id: 'beard-color', name: 'Beard Color', category: 'beard', icon: 'PaintBucket', price: 'Rs. 1,000', desc: 'Natural-looking colour that covers grey and evens out tone.' },
  // Face & Skin
  { id: 'facial', name: 'Facial', category: 'face', icon: 'Smile', price: 'Rs. 2,000', desc: 'A full facial to cleanse, exfoliate and hydrate tired skin.' },
  { id: 'deep-cleansing', name: 'Deep Cleansing', category: 'face', icon: 'Droplet', price: 'Rs. 1,300', desc: 'Clears pores and buildup for a visibly fresher complexion.' },
  { id: 'face-cleanup', name: 'Face Cleanup', category: 'face', icon: 'Droplet', price: 'Rs. 1,000', desc: 'A quick refresh — ideal before an event or meeting.' },
  { id: 'face-scrub', name: 'Face Scrub & Mask', category: 'face', icon: 'CircleDot', price: 'Rs. 800', desc: 'Gentle exfoliation followed by a calming mask.' },
  // Hands & Feet
  { id: 'manicure', name: 'Manicure', category: 'hands-feet', icon: 'Hand', price: 'Rs. 800', desc: 'Nail and cuticle care with a clean, groomed finish.' },
  { id: 'pedicure', name: 'Pedicure', category: 'hands-feet', icon: 'Footprints', price: 'Rs. 1,000', desc: 'Foot soak, exfoliation and nail care for tired feet.' },
  { id: 'mani-pedi', name: 'Manicure + Pedicure', category: 'hands-feet', icon: 'Hand', price: 'Rs. 1,500', desc: 'The full hands-and-feet treatment in one visit.' },
  // Massage
  { id: 'head-massage', name: 'Head Massage', category: 'massage', icon: 'Waves', price: 'Rs. 800', desc: 'A tension-relieving scalp and head massage.' },
  { id: 'shoulder-neck', name: 'Shoulder & Neck Massage', category: 'massage', icon: 'Waves', price: 'Rs. 1,200', desc: 'Targets the tightness that builds up from long days.' },
  { id: 'full-body', name: 'Full Body Massage', category: 'massage', icon: 'Waves', price: 'Rs. 3,000', desc: 'A complete massage to unwind muscle and mind.' },
  // Color & Treatments
  { id: 'hair-color', name: 'Hair Color', category: 'treatments', icon: 'PaintBucket', price: 'Rs. 2,500+', desc: 'Full colour or grey coverage, matched to your natural tone.' },
];

export const PACKAGES = [
  {
    id: 'basic',
    name: 'Basic Grooming',
    price: 'Rs. 1,200',
    highlighted: false,
    items: ['Hair Cut', 'Beard Trim', 'Hair Wash'],
  },
  {
    id: 'premium',
    name: 'Premium Grooming',
    price: 'Rs. 3,000',
    highlighted: true,
    tag: 'Most Popular',
    items: ['Hair Cut', 'Beard Styling', 'Facial', 'Hair Wash'],
  },
  {
    id: 'luxury',
    name: 'Luxury Grooming',
    price: 'Rs. 5,000',
    highlighted: false,
    items: ['Hair Cut', 'Beard Styling', 'Facial', 'Manicure + Pedicure', 'Head Massage'],
  },
];
