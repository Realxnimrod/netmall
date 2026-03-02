'use client'
import { useEffect } from 'react';
import { useAuth } from '@/lib/contexts/AuthContext';
import { useDispatch, useSelector } from 'react-redux';
import { setWishlist, clearWishlist } from '@/lib/features/wishlist/wishlistSlice';
import { loadWishlistFromFirestore, saveWishlistToFirestore } from '@/lib/wishlistSync';

export default function WishlistSync() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const wishlistItems = useSelector(state => state.wishlist.items);

  // Load wishlist when user logs in
  useEffect(() => {
    if (user) {
      loadWishlistFromFirestore(user.uid).then(items => {
        dispatch(setWishlist(items));
      });
    } else {
      // Clear wishlist when user logs out
      dispatch(clearWishlist());
    }
  }, [user, dispatch]);

  // Save wishlist whenever it changes (debounced)
  useEffect(() => {
    if (user && wishlistItems.length >= 0) {
      const timeoutId = setTimeout(() => {
        saveWishlistToFirestore(user.uid, wishlistItems);
      }, 1000); // Debounce for 1 second

      return () => clearTimeout(timeoutId);
    }
  }, [user, wishlistItems]);

  return null; // This component doesn't render anything
}



