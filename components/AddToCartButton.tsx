"use client";

import { addToCartShell } from "@/lib/cartShell";

type AddToCartButtonProps = {
  productId: string;
  name: string;
  price: number;
};

export function AddToCartButton({ productId, name, price }: AddToCartButtonProps) {
  return (
    <button
      type="button"
      className="w-full border-t border-white/10 bg-bone py-4 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-page transition-[background-color,color] duration-200 hover:bg-card-hover hover:text-bone active:brightness-95"
      onClick={() => {
        addToCartShell({ productId, name, price, quantity: 1 });
      }}
    >
      Add to Cart
    </button>
  );
}
