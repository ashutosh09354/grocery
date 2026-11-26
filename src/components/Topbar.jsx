import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Menu,
  Search,
  ShoppingCart,
  MessageCircle,
  X,
} from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { catalog } from "../data/products";

export default function Topbar({ role, onMenu }) {
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();

  const [query, setQuery] = useState(params.get("q") || "");
  const [showRecommendations, setShowRecommendations] = useState(false);
  const searchRef = useRef(null);

  const recommendations = useMemo(() => {
    const text = query.trim().toLowerCase();
    if (!text) return [];

    return catalog
      .filter((product) =>
        [
          product.name,
          product.category,
          product.brand,
          product.description,
        ].some((value) => value.toLowerCase().includes(text))
      )
      .slice(0, 6);
  }, [query]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowRecommendations(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const setSearch = (value) => {
    setQuery(value);
    setParams((prev) => {
      if (value) prev.set("q", value);
      else prev.delete("q");
      return prev;
    });
  };

  const runSearch = (value) => {
    const cleaned = value.trim();
    setSearch(cleaned);
    setShowRecommendations(false);
    navigate(
      cleaned
        ? `/marketplace?q=${encodeURIComponent(cleaned)}`
        : "/marketplace"
    );
  };

  return (
    <>
      <style>{`
        /* ================================
           TOPBAR
        ================================= */

        .market-topbar {
          width: 100%;
          min-height: 64px;
          box-sizing: border-box;

          display: flex;
          align-items: center;

          padding: 8px 18px;
          gap: 12px;

          background: #ffffff;
          border-bottom: 1px solid #e5e7eb;

          white-space: nowrap;
        }

        .market-topbar .results-searchbar {
          flex: 1 1 auto;
          min-width: 0;
          margin: 0;
          position: relative;
        }

        .market-topbar .search-recommendations {
          position: absolute;
          z-index: 50;
          top: calc(100% + 5px);
          left: 0;
          right: 0;
          overflow: hidden;
          background: #fff;
          border: 1px solid #d1dae1;
          border-radius: 8px;
          box-shadow: 0 8px 20px rgba(15, 23, 42, 0.14);
        }

        .market-topbar .search-recommendation {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 12px;
          border: 0;
          border-bottom: 1px solid #edf0f2;
          background: #fff;
          text-align: left;
          cursor: pointer;
        }

        .market-topbar .search-recommendation:last-child {
          border-bottom: 0;
        }

        .market-topbar .search-recommendation:hover {
          background: #f4f8fc;
        }

        .market-topbar .search-recommendation img,
        .market-topbar .search-recommendation-emoji {
          width: 34px;
          height: 34px;
          flex: 0 0 34px;
          display: grid;
          place-items: center;
          border-radius: 5px;
          background: #f7f9fb;
          object-fit: contain;
          font-size: 19px;
        }

        .market-topbar .search-recommendation-copy {
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .market-topbar .search-recommendation-copy b {
          overflow: hidden;
          color: #172033;
          font-size: 12px;
          white-space: nowrap;
          text-overflow: ellipsis;
        }

        .market-topbar .search-recommendation-copy span {
          color: #7d8992;
          font-size: 11px;
        }

        /* ================================
           MENU
        ================================= */

        .market-topbar .menu-toggle {
          flex: 0 0 auto;

          width: 40px;
          height: 40px;

          display: flex;
          align-items: center;
          justify-content: center;

          border: 0;
          background: transparent;

          cursor: pointer;
          padding: 0;
        }

        /* ================================
           LOGO
        ================================= */

        .market-topbar .market-logo {
          flex: 0 0 auto;

          min-width: 150px;

          display: flex;
          flex-direction: column;

          text-decoration: none;
          line-height: 1.05;

          font-size: 21px;
          font-weight: 800;

          color: #075ca8;
        }

        .market-topbar .market-logo span {
          color: #075ca8;
        }

        .market-topbar .market-logo span span {
          color: #ef3d2f;
        }

        .market-topbar .market-logo small {
          margin-top: 4px;

          font-size: 12px;
          font-weight: 500;

          color: #17324d;
        }

        /* ================================
           LOCATION
        ================================= */

        .market-topbar .market-location {
          flex: 0 0 auto;

          height: 38px;

          display: flex;
          align-items: center;

          gap: 6px;
          padding: 0 12px;

          border: 1px solid #d9dee5;
          border-radius: 6px;

          background: #fff;
          color: #172033;

          font-size: 14px;

          cursor: pointer;
          white-space: nowrap;
        }

        .market-topbar .market-location .pin {
          font-size: 10px;
          color: #075ca8;
        }

        /* ================================
           SEARCH AREA
        ================================= */

        .market-topbar .market-search {
          position: relative;

          flex: 1 1 auto;
          min-width: 280px;

          height: 38px;

          display: flex;
          align-items: stretch;
        }

        /* ================================
           SEARCH SUGGESTIONS
        ================================= */

        .market-search-suggestions {
          position: absolute;
          top: calc(100% + 4px);
          left: 0;
          right: 0;

          max-height: 380px;
          overflow-y: auto;

          background: #fff;
          border: 1px solid #d9dee5;
          border-radius: 8px;

          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);

          z-index: 40;
        }

        .market-search-suggestions button {
          width: 100%;

          display: flex;
          align-items: center;
          gap: 10px;

          padding: 8px 12px;

          border: 0;
          border-bottom: 1px solid #f0f2f5;

          background: #fff;

          text-align: left;
          cursor: pointer;
        }

        .market-search-suggestions button:last-child {
          border-bottom: 0;
        }

        .market-search-suggestions button:hover,
        .market-search-suggestions button.active {
          background: #f4f8fc;
        }

        .suggestion-thumb {
          flex: 0 0 auto;

          width: 32px;
          height: 32px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 5px;
          background: #f7f9fb;

          overflow: hidden;

          font-size: 18px;
        }

        .suggestion-thumb img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .suggestion-text {
          flex: 1 1 auto;
          min-width: 0;

          display: flex;
          flex-direction: column;
        }

        .suggestion-text b {
          font-size: 13px;
          font-weight: 600;
          color: #172033;

          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .suggestion-text span {
          font-size: 12px;
          color: #6b7280;
        }

        .suggestion-price {
          flex: 0 0 auto;

          font-size: 13px;
          font-weight: 700;
          color: #172033;
        }

        .market-search-suggestions .suggestion-viewall {
          justify-content: center;

          color: #075ca8;
          font-weight: 600;
          font-size: 13px;
        }

        /* Search Type */

        .market-topbar .market-search-type {
          flex: 0 0 auto;

          height: 100%;

          display: flex;
          align-items: center;

          gap: 5px;
          padding: 0 12px;

          border: 1px solid #d9dee5;
          border-right: 0;

          border-radius: 6px 0 0 6px;

          background: #fff;

          font-size: 14px;
          color: #172033;
        }

        /* Search Input */

        .market-topbar .market-search-input {
          flex: 1 1 auto;
          min-width: 0;

          height: 100%;

          display: flex;
          align-items: center;

          border: 1px solid #d9dee5;

          background: #fff;
        }

        .market-topbar .market-search-input > svg {
          flex: 0 0 auto;
          margin-left: 10px;

          color: #6b7280;
        }

        .market-topbar .market-search-input input {
          flex: 1 1 auto;

          width: 100%;
          min-width: 0;

          height: 100%;

          padding: 0 10px;

          border: 0;
          outline: 0;

          background: transparent;

          font-size: 14px;
          color: #111827;
        }

        .market-topbar .market-search-input input::placeholder {
          color: #8a94a3;
        }

        /* Camera */

        .market-topbar .camera-btn {
          flex: 0 0 auto;

          display: flex;
          align-items: center;
          justify-content: center;

          padding: 0 10px;

          border: 0;
          background: transparent;

          color: #6b7280;

          cursor: pointer;
        }

        /* Search Button */

        .market-topbar .market-search > button:last-child {
          flex: 0 0 auto;

          height: 100%;

          display: flex;
          align-items: center;
          justify-content: center;

          gap: 6px;

          padding: 0 18px;

          border: 0;
          border-radius: 0 6px 6px 0;

          background: #075ca8;
          color: #fff;

          font-size: 14px;
          font-weight: 700;

          cursor: pointer;

          white-space: nowrap;
        }

        .market-topbar .market-search > button:last-child:hover {
          background: #064f91;
        }

        /* ================================
           GET BEST PRICE
        ================================= */

        .market-topbar .market-get-price {
          flex: 0 0 auto;

          height: 38px;

          padding: 0 14px;

          border: 1px solid #ff4b32;
          border-radius: 6px;

          background: #fff;

          color: #ed3d28;

          font-size: 14px;
          font-weight: 700;

          cursor: pointer;

          white-space: nowrap;
        }

        .market-topbar .market-get-price:hover {
          background: #fff6f4;
        }

        /* ================================
           RIGHT SIDE ACTIONS
        ================================= */

        .market-topbar .market-head-action {
          flex: 0 0 auto;

          min-height: 40px;

          display: flex;
          align-items: center;
          justify-content: center;

          gap: 6px;

          padding: 0 8px;

          text-decoration: none;

          color: #111827;

          white-space: nowrap;
        }

        /*
          Push Chats toward the right.
          This removes the large empty space.
        */

        .market-topbar .market-get-price + .market-head-action {
          margin-left: auto;
        }

        .market-topbar .market-search + .market-head-action {
          margin-left: auto;
        }

        /* Chat */

        .market-topbar .market-head-action i {
          min-width: 18px;
          height: 18px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background: #ef3d2f;
          color: #fff;

          font-size: 11px;
          font-style: normal;
          font-weight: 700;
        }

        /* Account */

        .market-topbar .market-head-action.account {
          padding-left: 8px;
          padding-right: 8px;
        }

        .market-topbar .market-head-action.account > span,
        .market-topbar .market-head-action.cart > span {
          display: flex;
          flex-direction: column;

          line-height: 1.1;
        }

        .market-topbar .market-head-action small {
          margin-top: 3px;

          color: #ef3d2f;

          font-size: 12px;
        }

        /* Cart */

        .market-topbar .market-head-action.cart {
          padding-left: 8px;
          padding-right: 2px;
        }

        /* ================================
           TOP SEARCHES
        ================================= */

        .market-topsearches {
          width: 100%;
          min-height: 42px;

          box-sizing: border-box;

          display: flex;
          align-items: center;
          justify-content: center;

          gap: 14px;

          padding: 8px 24px;

          background: linear-gradient(180deg, #ffffff, #f8fbf9);

          border-bottom: 1px solid #dfeae1;

          white-space: nowrap;
          overflow: hidden;
        }

        .market-topsearches a {
          color: #315c3d;

          text-decoration: none;

          font-size: 14px;
          font-weight: 600;
          line-height: 1.4;
          transition: color .15s, background .15s;
          padding: 4px 7px;
          border-radius: 6px;
        }

        .market-topsearches a:hover {
          color: #08753d;
          background: #eaf6ed;
        }

        .market-topsearches b {
          color: #173d25;
          font-size: 14px;
          font-weight: 800;
        }

        .market-topsearches span {
          color: #9bb2a1;
          font-size: 13px;
          font-weight: 700;
        }

        /* ================================
           LARGE DESKTOP
        ================================= */

        @media (min-width: 1400px) {
          .market-topbar {
            padding-left: 20px;
            padding-right: 20px;
            gap: 14px;
          }

          .market-topbar .market-logo {
            min-width: 160px;
          }

          .market-topbar .market-search {
            min-width: 350px;
          }

          .market-topbar .market-head-action {
            padding-left: 10px;
            padding-right: 10px;
          }
        }

        /* ================================
           TABLET
        ================================= */

        @media (max-width: 1100px) {
          .market-topbar {
            gap: 8px;
            padding-left: 10px;
            padding-right: 10px;
          }

          .market-topbar .market-logo {
            min-width: 130px;
          }

          .market-topbar .market-search {
            min-width: 220px;
          }

          .market-topbar .market-location {
            padding: 0 8px;
          }

          .market-topbar .market-get-price {
            padding: 0 9px;
          }

          .market-topbar .market-head-action {
            padding-left: 5px;
            padding-right: 5px;
          }
        }

        /* ================================
           MOBILE
        ================================= */

        @media (max-width: 768px) {
          .market-topbar {
            min-height: 58px;

            padding: 7px 8px;

            gap: 6px;

            overflow-x: auto;
          }

          .market-topbar .market-logo {
            min-width: 120px;
            font-size: 18px;
          }

          .market-topbar .market-logo small {
            font-size: 10px;
          }

          .market-topbar .market-location {
            display: none;
          }

          .market-topbar .market-search {
            min-width: 220px;
          }

          .market-topbar .market-get-price {
            display: none;
          }

          .market-topbar .market-head-action,
          .market-topsearches {
            display: none;
          }

          .market-topbar .market-logo {
            display: none;
          }

          .market-topbar .market-head-action.cart {
            display: flex;
          }

          .market-topbar .results-searchbar {
            flex: 0 1 calc(100% - 104px);
            width: calc(100% - 104px);
            max-width: 230px;
            min-width: 0;
          }

          .market-topbar .results-searchbar .result-search-input > button:last-child {
            display: none;
          }

          .market-topbar .results-searchbar .result-search-input {
            height: 52px !important;
          }

        }
      `}</style>

      <header className="market-topbar">

        {/* MENU */}
        <button
          className="icon-btn menu-toggle"
          aria-label="Open menu"
          onClick={onMenu}
        >
          <Menu size={25} />
        </button>

        {/* LOGO */}
        <Link to="/dashboard" className="market-logo">
          <span>
            Grocer<span>Hub</span>
          </span>
          <small>B2B Grocery Marketplace</small>
        </Link>

        {/* LOCATION */}
        {/* <button
          className="market-location"
          type="button"
          onClick={() =>
            alert(
              "Location selector opened. Choose your delivery city from the list."
            )
          }
        >
          <span className="pin">●</span>
          All India
          <ChevronDown size={14} />
        </button> */}

        {/* MARKETPLACE SEARCH */}
        <div className="results-searchbar" ref={searchRef}>
          <div className="result-search-input">
            <Search size={18} />
            <input
              value={query}
              onChange={(e) => {
                const value = e.target.value;
                setSearch(value);
                setShowRecommendations(Boolean(value.trim()));
              }}
              onFocus={() => {
                if (query.trim()) setShowRecommendations(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  runSearch(e.currentTarget.value);
                }
              }}
              placeholder="Search products, brands or suppliers..."
            />
            {query && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
            <button type="button" onClick={() => runSearch(query)}>
              Search
            </button>
          </div>
          {showRecommendations && recommendations.length > 0 && (
            <div className="search-recommendations" role="listbox">
              {recommendations.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  className="search-recommendation"
                  role="option"
                  onClick={() => {
                    setShowRecommendations(false);
                    setQuery(product.name);
                    navigate(`/product/${product.id}`);
                  }}
                >
                  {product.image ? (
                    <img src={product.image} alt="" />
                  ) : (
                    <span className="search-recommendation-emoji">
                      {product.emoji || "🛒"}
                    </span>
                  )}
                  <span className="search-recommendation-copy">
                    <b>{product.name}</b>
                    <span>{product.category} · {product.pack}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* GET BEST PRICE */}
        {role === "retailer" && (
          <button
            className="market-get-price"
            type="button"
            onClick={() => navigate("/marketplace")}
          >
            Get Best Price
          </button>
        )}

        {/* CHATS */}
        <Link
          className="market-head-action"
          to="/messages"
        >
          <MessageCircle size={18} color="#8b5cf6" />
          <b>Chats</b>
          <i>3</i>
        </Link>

        {/* ACCOUNT */}
        <Link
          to="/profile"
          className="market-head-action account"
        >
          <span style={{ fontSize: "21px" }}>♙</span>

          <span>
            <b>Sign In</b>
            <small>Join Free</small>
          </span>
        </Link>

        {/* CART */}
        {role === "retailer" && (
          <Link
            to="/cart"
            className="market-head-action cart"
          >
            <ShoppingCart size={21} />

            <span>
              <b>My Cart</b>
              <small>{itemCount} items</small>
            </span>
          </Link>
        )}
      </header>

      {/* TOP SEARCHES */}
      <div className="market-topsearches">
        <b>Top Searches:</b>

        {[
          "Wheat Atta",
          "Basmati Rice",
          "Sugar",
          "Sunflower Oil",
          "Tea",
          "Masala",
          "Pulses",
          "More",
        ].map((term, i) => (
          <React.Fragment key={term}>
            <Link
              to={`/marketplace?q=${encodeURIComponent(term)}`}
            >
              {term}
            </Link>

            {i < 7 && <span>•</span>}
          </React.Fragment>
        ))}
      </div>
    </>
  );
}
