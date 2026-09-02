import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { BadgeCheck, ShoppingCart, Star } from "lucide-react";
import { StockStatus } from "./StatusBadge";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, variant = "" }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const openProduct = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <article
      className={`product-card ${variant ? `product-card-${variant}` : ""}`}
      onClick={openProduct}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProduct();
        }
      }}
    >
      <style>{`
        .product-card {
          cursor: pointer;
          position: relative;
          border: 1px solid #e4eaf0;
          border-radius: 12px;
          background: #fff;
          box-shadow: 0 4px 14px rgba(26, 64, 94, 0.06);
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .product-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 24px rgba(26, 64, 94, 0.13);
        }

        .product-visual {
          position: relative;

          width: 100%;
          height: 210px;

          display: flex;
          align-items: center;
          justify-content: center;

          padding: 15px;

          box-sizing: border-box;

          background: linear-gradient(145deg, #f5f9fc 0%, #edf5f9 100%);

          overflow: hidden;

          text-decoration: none;
        }

        .product-visual img {
          width: 100%;
          height: 100%;

          object-fit: contain;

          display: block;

          transition: transform 0.25s ease;
        }

        .product-visual::after {
          content: "POPULAR";
          position: absolute;
          top: 10px;
          right: 10px;
          padding: 4px 7px;
          border-radius: 12px;
          background: #fff1df;
          color: #c66b12;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 0.04em;
        }

        .product-card:hover .product-visual img {
          transform: scale(1.05);
        }

        .product-image-fallback {
          width: 100%;
          height: 100%;

          display: flex;
          align-items: center;
          justify-content: center;

          font-size: 60px;
        }

        .product-visual .stock-status {
          position: absolute;
          top: 10px;
          left: 10px;
          z-index: 2;
        }

        .product-card-body {
          position: relative;
          z-index: 3;
          padding: 13px;
        }

        .product-title {
          text-decoration: none;
          color: inherit;
          display: -webkit-box;
          overflow: hidden;
          margin-top: 5px;
          font-size: 13px;
          font-weight: 800;
          line-height: 1.3;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }

        .product-card .product-cat {
          color: #2d7b4a;
          font-weight: 800;
        }

        .product-card .product-price {
          margin: 10px 0;
        }

        .product-card .product-price strong {
          color: #152c42;
          font-size: 17px;
        }

        .product-card .product-price span {
          color: #8997a4;
        }

        .product-card .card-bottom {
          gap: 8px;
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: 3px;
          margin-top: 7px;
          color: #e59a1a;
          font-size: 10px;
          font-weight: 700;
        }

        .product-rating span {
          color: #7f8d99;
          font-weight: 500;
        }

        .product-stock {
          display: flex;
          align-items: center;
          gap: 4px;
          color: #2e7d4c;
          font-size: 9px;
          font-weight: 700;
        }

        .product-card .primary {
          position: relative;
          z-index: 10;
          cursor: pointer;
        }

        .product-card:focus-visible {
          outline: 2px solid #075ca8;
          outline-offset: 2px;
        }

        .product-card-homepage {
          display: grid;
          grid-template-columns: 135px minmax(0, 1fr);
          min-height: 184px;
          border-radius: 8px;
          border-color: #e1e7eb;
          box-shadow: 0 2px 8px rgba(25, 47, 61, 0.1);
        }

        .product-card-homepage .product-visual {
          height: 100%;
          min-height: 184px;
          padding: 12px;
          background: #fff;
          border-right: 1px solid #eef1f3;
        }

        .product-card-homepage .product-visual::after {
          content: "";
        }

        .product-card-homepage .product-card-body {
          display: flex;
          min-width: 0;
          flex-direction: column;
          justify-content: center;
          padding: 12px 10px;
        }

        .product-card-homepage .product-cat {
          color: #16804c;
          font-size: 9px;
          font-weight: 800;
        }

        .product-card-homepage .product-title {
          font-size: 13px;
          line-height: 1.25;
        }

        .product-card-homepage .product-rating {
          margin-top: 6px;
          color: #ed9217;
        }

        .product-card-homepage .product-price {
          margin: 8px 0;
        }

        .product-card-homepage .product-price strong {
          font-size: 15px;
        }

        .product-card-homepage .card-bottom {
          margin-top: auto;
          padding-top: 8px;
        }

        .product-card-homepage .product-stock {
          order: 1;
          white-space: nowrap;
        }

        .product-card-homepage .primary.compact {
          order: 2;
          min-height: 30px;
          border-radius: 5px;
          background: #078b87;
          border-color: #078b87;
          padding: 0 9px;
        }

        .product-card-homepage .primary.compact:hover {
          background: #06736f;
        }

        .product-card-homepage .primary.compact svg {
          display: none;
        }

        .product-card-homepage .product-image-fallback {
          font-size: 48px;
        }

        @media (max-width: 760px) {
          .product-card-homepage {
            grid-template-columns: 100px minmax(0, 1fr);
            min-height: 155px;
          }

          .product-card-homepage .product-visual {
            min-height: 155px;
          }
        }

        @media (max-width: 768px) {
          .product-visual {
            height: 180px;
          }
        }

        @media (max-width: 480px) {
          .product-visual {
            height: 160px;
          }
        }
      `}</style>

      {/* PRODUCT IMAGE */}

      <div className="product-visual">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = "none";

              const fallback =
                e.currentTarget.parentElement.querySelector(
                  ".product-image-fallback"
                );

              if (fallback) {
                fallback.style.display = "flex";
              }
            }}
          />
        ) : null}

        <span
          className="product-image-fallback"
          style={{
            display: product.image ? "none" : "flex",
          }}
        >
          {product.emoji || "🛒"}
        </span>

        {/* <StockStatus stock={product.stock} /> */}
      </div>

      {/* PRODUCT DETAILS */}

      <div className="product-card-body">

        <div className="product-cat">
          {product.category}
        </div>

        <div className="product-title">
          {product.name}
        </div>

        <p>{product.pack}</p>

        <div className="product-rating">
          <Star size={12} fill="currentColor" />
          {product.rating || "4.5"}
          <span>({product.ratingCount || 120})</span>
        </div>

        <div className="product-price">
          <strong>₹{product.price}</strong>
          <span>/ pack</span>
        </div>

        <div className="card-bottom">
{/* 
          <span>
            {product.stock > 0
              ? `${product.stock} in stock`
              : "Out of stock"}
          </span> */}

          <button
            type="button"
            className="primary compact"
            disabled={!product.stock}
            onClick={handleAddToCart}
          >
            {product.stock ? (
              <>
                <ShoppingCart size={14} />
                + Add
              </>
            ) : (
              "Out of stock"
            )}
          </button>

          <span className="product-stock">
            <BadgeCheck size={13} />
            {product.stock ? "In stock" : "Unavailable"}
          </span>

        </div>

      </div>
    </article>
  );
}