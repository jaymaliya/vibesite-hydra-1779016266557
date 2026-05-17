"use client";

export default function ShopPage() {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        color: "#0f172a",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* TopNavBar */}
      <header
        className="fixed top-0 w-full z-50 backdrop-blur-md border-b"
        style={{
          backgroundColor: "rgba(255,255,255,0.8)",
          borderColor: "#e2e8f0",
        }}
      >
        <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-full">
          <div
            className="text-2xl font-black tracking-tighter cursor-pointer transition-all active:scale-95"
            style={{
              fontFamily: "Public Sans, sans-serif",
              color: "#0f172a",
            }}
          >
            HYDRA
          </div>
          <nav className="hidden md:flex gap-8 items-center">
            <a
              href="#"
              className="tracking-wider uppercase border-b-2 hover:opacity-70 transition-opacity duration-300"
              style={{
                fontFamily: "Public Sans, sans-serif",
                fontSize: "14px",
                lineHeight: "20px",
                color: "#0ea5e9",
                borderColor: "#0ea5e9",
              }}
            >
              Shop
            </a>
            {["Sustainability", "Impact", "About"].map((item) => (
              <a
                key={item}
                href="#"
                className="tracking-wider uppercase hover:opacity-70 transition-opacity duration-300"
                style={{
                  fontFamily: "Public Sans, sans-serif",
                  fontSize: "14px",
                  lineHeight: "14px",
                  color: "#64748b",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "#0f172a")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "#64748b")
                }
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="flex gap-4 items-center">
            <button
              className="hover:opacity-70 transition-opacity duration-300 cursor-pointer transition-all active:scale-95"
              style={{ color: "#0f172a" }}
            >
              <span className="material-symbols-outlined">shopping_cart</span>
            </button>
            <button
              className="hover:opacity-70 transition-opacity duration-300 cursor-pointer transition-all active:scale-95"
              style={{ color: "#0f172a" }}
            >
              <span className="material-symbols-outlined">person</span>
            </button>
          </div>
        </div>
      </header>

      <main
        className="pb-24 px-6 md:px-12 mx-auto min-h-screen"
        style={{ paddingTop: "8rem", maxWidth: "1600px" }}
      >
        {/* Page Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1
              className="font-bold tracking-tight mb-4"
              style={{
                fontFamily: "Public Sans, sans-serif",
                fontSize: "clamp(2.25rem, 5vw, 3rem)",
                color: "#0f172a",
              }}
            >
              The Collection
            </h1>
            <p
              className="max-w-xl text-lg"
              style={{ fontFamily: "Inter, sans-serif", color: "#64748b" }}
            >
              Engineered for peak performance and everyday hydration. Explore
              our range of sustainably crafted bottles designed to move with
              you.
            </p>
          </div>
          <div
            className="flex items-center gap-2 text-sm uppercase tracking-wider"
            style={{ fontFamily: "Public Sans, sans-serif", color: "#64748b" }}
          >
            <span>Sort by:</span>
            <select
              className="bg-transparent border-none focus:ring-0 cursor-pointer font-semibold p-0"
              style={{ color: "#0f172a" }}
            >
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Filters Sidebar */}
          <aside
            className="lg:col-span-3 hidden lg:block sticky self-start overflow-y-auto pr-6"
            style={{ top: "8rem", height: "calc(100vh - 10rem)" }}
          >
            {/* Size Filter */}
            <div className="mb-8 border-b pb-6" style={{ borderColor: "#e2e8f0" }}>
              <h3
                className="font-bold mb-4 uppercase tracking-wider text-sm"
                style={{ fontFamily: "Public Sans, sans-serif", color: "#0f172a" }}
              >
                Size
              </h3>
              <div className="space-y-3" style={{ fontFamily: "Inter, sans-serif", color: "#64748b" }}>
                {[
                  { label: "16 oz (473 ml)", checked: false },
                  { label: "24 oz (710 ml)", checked: true },
                  { label: "32 oz (946 ml)", checked: false },
                  { label: "40 oz (1182 ml)", checked: false },
                ].map((item) => (
                  <label key={item.label} className="flex items-center gap-3 cursor-pointer group">
                    <div
                      className="w-5 h-5 border rounded flex items-center justify-center transition-colors"
                      style={{
                        borderColor: item.checked ? "#0ea5e9" : "#e2e8f0",
                        backgroundColor: item.checked ? "#0ea5e9" : "transparent",
                      }}
                    >
                      {item.checked && (
                        <span
                          className="material-symbols-outlined text-white font-bold"
                          style={{
                            fontSize: "14px",
                            fontVariationSettings: "'FILL' 1",
                          }}
                        >
                          check
                        </span>
                      )}
                    </div>
                    <span
                      style={{
                        color: item.checked ? "#0f172a" : "#64748b",
                        fontWeight: item.checked ? 500 : 400,
                      }}
                    >
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div className="mb-8 border-b pb-6" style={{ borderColor: "#e2e8f0" }}>
              <h3
                className="font-bold mb-4 uppercase tracking-wider text-sm"
                style={{ fontFamily: "Public Sans, sans-serif", color: "#0f172a" }}
              >
                Color
              </h3>
              <div className="grid grid-cols-5 gap-3">
                <button
                  aria-label="Ocean Blue"
                  className="w-8 h-8 rounded-full cursor-pointer"
                  style={{
                    backgroundColor: "#0ea5e9",
                    outline: "2px solid #0ea5e9",
                    outlineOffset: "2px",
                  }}
                ></button>
                <button
                  aria-label="Mint Green"
                  className="w-8 h-8 rounded-full hover:scale-110 transition-transform cursor-pointer"
                  style={{ backgroundColor: "#10b981" }}
                ></button>
                <button
                  aria-label="Coral Red"
                  className="w-8 h-8 rounded-full hover:scale-110 transition-transform cursor-pointer"
                  style={{ backgroundColor: "#f43f5e" }}
                ></button>
                <button
                  aria-label="Midnight Black"
                  className="w-8 h-8 rounded-full hover:scale-110 transition-transform cursor-pointer"
                  style={{ backgroundColor: "#1e293b" }}
                ></button>
                <button
                  aria-label="Cloud White"
                  className="w-8 h-8 rounded-full hover:scale-110 transition-transform cursor-pointer border"
                  style={{
                    backgroundColor: "#f8fafc",
                    borderColor: "#e2e8f0",
                  }}
                ></button>
              </div>
            </div>

            {/* Material Filter */}
            <div className="mb-8 border-b pb-6" style={{ borderColor: "#e2e8f0" }}>
              <h3
                className="font-bold mb-4 uppercase tracking-wider text-sm"
                style={{ fontFamily: "Public Sans, sans-serif", color: "#0f172a" }}
              >
                Material
              </h3>
              <div className="space-y-3" style={{ fontFamily: "Inter, sans-serif", color: "#64748b" }}>
                {[
                  { label: "Pro-Grade Stainless Steel", checked: false },
                  { label: "BPA-Free Tritan™ Plastic", checked: true },
                  { label: "Borosilicate Glass", checked: false },
                ].map((item) => (
                  <label key={item.label} className="flex items-center gap-3 cursor-pointer group">
                    <div
                      className="w-5 h-5 border rounded flex items-center justify-center transition-colors"
                      style={{
                        borderColor: item.checked ? "#0ea5e9" : "#e2e8f0",
                        backgroundColor: item.checked ? "#0ea5e9" : "transparent",
                      }}
                    >
                      {item.checked && (
                        <span
                          className="material-symbols-outlined text-white font-bold"
                          style={{
                            fontSize: "14px",
                            fontVariationSettings: "'FILL' 1",
                          }}
                        >
                          check
                        </span>
                      )}
                    </div>
                    <span
                      style={{
                        color: item.checked ? "#0f172a" : "#64748b",
                        fontWeight: item.checked ? 500 : 400,
                      }}
                    >
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-12" style={{ alignContent: "start" }}>
            {/* Primary Featured Card */}
            <div
              className="md:col-span-2 group cursor-pointer flex flex-col md:flex-row rounded-2xl overflow-hidden relative border transition-colors"
              style={{
                backgroundColor: "#f8fafc",
                borderColor: "rgba(226,232,240,0.5)",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(14,165,233,0.3)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(226,232,240,0.5)")
              }
            >
              <div
                className="w-full md:w-3/5 relative overflow-hidden"
                style={{ height: "400px", backgroundColor: "#e0e8ea" }}
              >
                <img
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ-WoMx0N6pbwa8PNHeF1V-rxnSzizRNndSjuOns9KSEO7Cw9J9bHlIJihODfEvbIhTDuCIbxjmAIduNIr3FYTZaKi-OKrI4QYR_hvwxBiemyZ18V234bQWd-TlEtYEccnNVal8jdWDN6CUCCxH3eooBeV_1SrnjN6QXTwWb0qF9NO5WFmYsqdi5-xaigLy9xpNaqbNNRz-lnCF6tj_NZKgc5SNRxtReFEIBZKJ9pasPkEBGrE0u8rgj6xtWrOg294rQHJ-f2GTB3a"
                  alt="The Catalyst 24oz"
                />
                <div
                  className="absolute top-4 left-4 font-semibold text-xs uppercase tracking-wider px-3 py-1 rounded-full shadow-sm"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    backgroundColor: "#ffffff",
                    color: "#0f172a",
                  }}
                >
                  Best Seller
                </div>
              </div>
              <div className="w-full md:w-2/5 p-8 flex flex-col justify-center">
                <h2
                  className="font-bold text-3xl mb-2"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    color: "#0f172a",
                  }}
                >
                  The Catalyst 24oz
                </h2>
                <p
                  className="mb-6 text-lg"
                  style={{ fontFamily: "Inter, sans-serif", color: "#64748b" }}
                >
                  Ultra-lightweight Tritan™ body with our signature high-flow
                  sport cap. Designed for momentum.
                </p>
                <div
                  className="text-2xl font-semibold mb-8"
                  style={{ fontFamily: "Inter, sans-serif", color: "#0f172a" }}
                >
                  $28.00
                </div>
                <div className="flex gap-4">
                  <button
                    className="flex-1 font-semibold uppercase tracking-wider py-4 px-6 rounded-xl transition-colors duration-300 flex justify-center items-center gap-2"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      backgroundColor: "#0f172a",
                      color: "#ffffff",
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
                        "#0ea5e9")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
                        "#0f172a")
                    }
                  >
                    Add to Cart
                  </button>
                  <button
                    className="w-14 h-14 border rounded-xl flex justify-center items-center transition-colors"
                    style={{
                      borderColor: "#e2e8f0",
                      color: "#64748b",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#0ea5e9";
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "#0ea5e9";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#64748b";
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "#e2e8f0";
                    }}
                  >
                    <span className="material-symbols-outlined">favorite</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Product Card 2 */}
            <div className="group cursor-pointer flex flex-col">
              <div
                className="rounded-2xl overflow-hidden relative mb-4"
                style={{
                  aspectRatio: "4/5",
                  backgroundColor: "#f8fafc",
                }}
              >
                <img
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_7DMJgvBh_5ljxuMdTY2iQIo291xUEiTpqUI_-aklnwONLpyPBcDg5wFHTue8HEc1dDVBSfzo3RHTcYzIXn2f5U1W3iznQX8C3cBv4VeXTKsnzu43H61slQJeMW5W7G40OnOHdvrdDFLdRAoK-kT-wpKjaBoPt9KFBby5d8Sk6KdYh7MQ1eWnv4U8eNVg7r_65Ke_OpUkEUMM41Jg-kkw37SWYmfGbYO_MCiKuZcLM3GprbQs_3Xu09vDOK_ewWbNKInt9nzdw8bO"
                  alt="The Sentinel 32oz"
                />
                <div
                  className="absolute inset-x-0 bottom-0 p-4 transition-transform duration-300 ease-out"
                  style={{ transform: "translateY(100%)" }}
                  ref={(el) => {
                    if (el) {
                      const parent = el.parentElement;
                      if (parent) {
                        parent.addEventListener("mouseenter", () => {
                          el.style.transform = "translateY(0)";
                        });
                        parent.addEventListener("mouseleave", () => {
                          el.style.transform = "translateY(100%)";
                        });
                      }
                    }
                  }}
                >
                  <button
                    className="w-full backdrop-blur font-semibold uppercase tracking-wider py-3 rounded-xl shadow-lg transition-colors flex justify-center items-center gap-2"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      backgroundColor: "rgba(255,255,255,0.9)",
                      color: "#0f172a",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                        "#0ea5e9";
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#ffffff";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                        "rgba(255,255,255,0.9)";
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#0f172a";
                    }}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: "20px" }}
                    >
                      add
                    </span>{" "}
                    Quick Add
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3
                    className="font-bold text-lg"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      color: "#0f172a",
                    }}
                  >
                    The Sentinel 32oz
                  </h3>
                  <p
                    className="text-sm mt-1"
                    style={{ fontFamily: "Inter, sans-serif", color: "#64748b" }}
                  >
                    Stainless Steel
                  </p>
                </div>
                <div
                  className="font-semibold"
                  style={{ fontFamily: "Inter, sans-serif", color: "#0f172a" }}
                >
                  $45.00
                </div>
              </div>
            </div>

            {/* Product Card 3 */}
            <div className="group cursor-pointer flex flex-col">
              <div
                className="rounded-2xl overflow-hidden relative mb-4"
                style={{
                  aspectRatio: "4/5",
                  backgroundColor: "#f8fafc",
                }}
              >
                <img
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoLLERpKc-dBT-H6zigaEpNOV7GLSa3RzGS3THrorO0txo3rmIgrpXTE0iTcNC2Unx428tNmMntJqssoUshh_eKwHuXKZXAi-BAY40U0Clo-O4By2zO-HiipruylBYIzyRTtVlCepWZhWFVyfOkrVR1ONwCXUlBFgkySNpPcbn_a4kC3EPR2Z6A4qLNtgV5zhdAFA1zCZtRKd8Y8FpCuaIkibzR7ETHMDuaTrweEqyJIFQv_U0g5IcOww1E9bjl5WJBJVG-XcUwOuK"
                  alt="The Oasis 20oz"
                />
                <div
                  className="absolute top-4 left-4 font-semibold text-xs uppercase tracking-wider px-3 py-1 rounded-full shadow-sm"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    backgroundColor: "#ffffff",
                    color: "#0f172a",
                  }}
                >
                  New Color
                </div>
                <div
                  className="absolute inset-x-0 bottom-0 p-4 transition-transform duration-300 ease-out"
                  style={{ transform: "translateY(100%)" }}
                  ref={(el) => {
                    if (el) {
                      const parent = el.parentElement;
                      if (parent) {
                        parent.addEventListener("mouseenter", () => {
                          el.style.transform = "translateY(0)";
                        });
                        parent.addEventListener("mouseleave", () => {
                          el.style.transform = "translateY(100%)";
                        });
                      }
                    }
                  }}
                >
                  <button
                    className="w-full backdrop-blur font-semibold uppercase tracking-wider py-3 rounded-xl shadow-lg transition-colors flex justify-center items-center gap-2"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      backgroundColor: "rgba(255,255,255,0.9)",
                      color: "#0f172a",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                        "#0ea5e9";
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#ffffff";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                        "rgba(255,255,255,0.9)";
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#0f172a";
                    }}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: "20px" }}
                    >
                      add
                    </span>{" "}
                    Quick Add
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3
                    className="font-bold text-lg"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      color: "#0f172a",
                    }}
                  >
                    The Oasis 20oz
                  </h3>
                  <p
                    className="text-sm mt-1"
                    style={{ fontFamily: "Inter, sans-serif", color: "#64748b" }}
                  >
                    Borosilicate Glass
                  </p>
                </div>
                <div
                  className="font-semibold"
                  style={{ fontFamily: "Inter, sans-serif", color: "#0f172a" }}
                >
                  $32.00
                </div>
              </div>
            </div>

            {/* Product Card 4 */}
            <div className="group cursor-pointer flex flex-col">
              <div
                className="rounded-2xl overflow-hidden relative mb-4"
                style={{
                  aspectRatio: "4/5",
                  backgroundColor: "#f8fafc",
                }}
              >
                <img
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHwnFmlyR0KWFW6eErUp7Xq-aiuw0qRMNTWKjOJ9NUimLRG5Ov2fTLdsqa57TCzpbh8BSyCywPNjZrR4zj4CBQ2Xw0P-V7K9pm1YWo72ncrL1qIxGQMsjw11G_SEIBNzCtycs9nXlRLtRvQfKCg4Mj6ajMsm3yF-4M3StwDEuAUtCsNOnv8rnEDE1D5NQLEdC3nN5HIuwKksQ98Tie3t1fPXvu-4E2N9mzLTJZ-hNfX2KbYFkTd95whZFzA2HwC-i3S5Yr03LxItJZ"
                  alt="The Sprint 16oz"
                />
                <div
                  className="absolute inset-x-0 bottom-0 p-4 transition-transform duration-300 ease-out"
                  style={{ transform: "translateY(100%)" }}
                  ref={(el) => {
                    if (el) {
                      const parent = el.parentElement;
                      if (parent) {
                        parent.addEventListener("mouseenter", () => {
                          el.style.transform = "translateY(0)";
                        });
                        parent.addEventListener("mouseleave", () => {
                          el.style.transform = "translateY(100%)";
                        });
                      }
                    }
                  }}
                >
                  <button
                    className="w-full backdrop-blur font-semibold uppercase tracking-wider py-3 rounded-xl shadow-lg transition-colors flex justify-center items-center gap-2"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      backgroundColor: "rgba(255,255,255,0.9)",
                      color: "#0f172a",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                        "#0ea5e9";
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#ffffff";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                        "rgba(255,255,255,0.9)";
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#0f172a";
                    }}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: "20px" }}
                    >
                      add
                    </span>{" "}
                    Quick Add
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3
                    className="font-bold text-lg"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      color: "#0f172a",
                    }}
                  >
                    The Sprint 16oz
                  </h3>
                  <p
                    className="text-sm mt-1"
                    style={{ fontFamily: "Inter, sans-serif", color: "#64748b" }}
                  >
                    Tritan™ Plastic
                  </p>
                </div>
                <div
                  className="font-semibold"
                  style={{ fontFamily: "Inter, sans-serif", color: "#0f172a" }}
                >
                  $22.00
                </div>
              </div>
            </div>

            {/* Product Card 5 */}
            <div className="group cursor-pointer flex flex-col">
              <div
                className="rounded-2xl overflow-hidden relative mb-4"
                style={{
                  aspectRatio: "4/5",
                  backgroundColor: "#f8fafc",
                }}
              >
                <img
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuByaCLnRM6FtZnoMtlHnT-7fE2vDjwR_vVqMGqnKz4pz1GtQ2Rz4he6qjqAPKADgiEqNFHOHGJFd6VzWZKzoO6rT8ORYHlGwCNCCZtNbeXf2tR5yijcF3MTL_eI4G3_YOL53e4op0bze8zXpedtFRZkSUqRasNxf5RrPanoMH2rgO9nK4anxtOJE-2SAlj2UGWbzTPK12y_eEfaZGFMicEX2CZuc3K3WcLOAMEgRwYFJodC0zomeNJGy0uaxFKgC7WFH6Vi9Ubk-rTd"
                  alt="The Monolith 40oz"
                />
                <div
                  className="absolute inset-x-0 bottom-0 p-4 transition-transform duration-300 ease-out"
                  style={{ transform: "translateY(100%)" }}
                  ref={(el) => {
                    if (el) {
                      const parent = el.parentElement;
                      if (parent) {
                        parent.addEventListener("mouseenter", () => {
                          el.style.transform = "translateY(0)";
                        });
                        parent.addEventListener("mouseleave", () => {
                          el.style.transform = "translateY(100%)";
                        });
                      }
                    }
                  }}
                >
                  <button
                    className="w-full backdrop-blur font-semibold uppercase tracking-wider py-3 rounded-xl shadow-lg transition-colors flex justify-center items-center gap-2"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      backgroundColor: "rgba(255,255,255,0.9)",
                      color: "#0f172a",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                        "#0ea5e9";
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#ffffff";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                        "rgba(255,255,255,0.9)";
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#0f172a";
                    }}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: "20px" }}
                    >
                      add
                    </span>{" "}
                    Quick Add
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3
                    className="font-bold text-lg"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      color: "#0f172a",
                    }}
                  >
                    The Monolith 40oz
                  </h3>
                  <p
                    className="text-sm mt-1"
                    style={{ fontFamily: "Inter, sans-serif", color: "#64748b" }}
                  >
                    Stainless Steel
                  </p>
                </div>
                <div
                  className="font-semibold"
                  style={{ fontFamily: "Inter, sans-serif", color: "#0f172a" }}
                >
                  $55.00
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="border-t mt-24"
        style={{
          backgroundColor: "#f8fafc",
          borderColor: "#e2e8f0",
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-6 md:px-12 py-16 max-w-7xl mx-auto">
          <div className="flex flex-col gap-4">
            <div
              className="text-xl font-bold"
              style={{
                fontFamily: "Public Sans, sans-serif",
                color: "#0f172a",
              }}
            >
              HYDRA
            </div>
            <p
              className="text-sm mt-4"
              style={{ fontFamily: "Inter, sans-serif", color: "#64748b" }}
            >
              © 2024 HYDRA. All rights reserved. Hydrate responsibly.
            </p>
          </div>
          <div
            className="flex flex-col gap-3 text-sm"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <a
                key={item}
                href="#"
                className="transition-colors duration-200"
                style={{ color: "#64748b" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "#0ea5e9")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "#64748b")
                }
              >
                {item}
              </a>
            ))}
          </div>
          <div
            className="flex flex-col gap-3 text-sm"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {["Shipping & Returns", "Store Locator"].map((item) => (
              <a
                key={item}
                href="#"
                className="transition-colors duration-200"
                style={{ color: "#64748b" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "#0ea5e9")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "#64748b")
                }
              >
                {item}
              </a>
            ))}
          </div>
          <div
            className="flex flex-col gap-3 text-sm"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {["Contact Us", "Newsletter"].map((item) => (
              <a
                key={item}
                href="#"
                className="transition-colors duration-200"
                style={{ color: "#64748b" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "#0ea5e9")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "#64748b")
                }
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}