"use client";

export default function HomePage() {
  return (
    <body
      className="antialiased"
      style={{
        backgroundColor: "#F8FAFC",
        color: "#0F172A",
        fontFamily: "Inter, sans-serif",
        paddingTop: "72px",
      }}
    >
      {/* TopNavBar */}
      <nav
        className="fixed top-0 w-full z-50 backdrop-blur-md border-b"
        style={{
          backgroundColor: "rgba(248,250,252,0.8)",
          borderColor: "#CBD5E1",
        }}
      >
        <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-full mx-auto">
          <div
            className="text-2xl font-black tracking-tighter"
            style={{
              fontFamily: "Public Sans, sans-serif",
              color: "#0F172A",
            }}
          >
            HYDRA
          </div>
          <div className="hidden md:flex gap-8 items-center">
            {["Shop", "Sustainability", "Impact", "About"].map((item) => (
              <a
                key={item}
                href="#"
                className="tracking-wider uppercase hover:opacity-70 transition-opacity duration-300"
                style={{
                  fontFamily: "Public Sans, sans-serif",
                  fontSize: "14px",
                  lineHeight: "20px",
                  color: "#475569",
                }}
              >
                {item}
              </a>
            ))}
          </div>
          <div className="flex gap-4 items-center">
            <button
              className="cursor-pointer transition-all active:scale-95 hover:opacity-70 duration-300"
              style={{ color: "#059669" }}
            >
              <span className="material-symbols-outlined">shopping_cart</span>
            </button>
            <button
              className="cursor-pointer transition-all active:scale-95 hover:opacity-70 duration-300"
              style={{ color: "#059669" }}
            >
              <span className="material-symbols-outlined">person</span>
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section
          className="relative w-full flex items-center overflow-hidden"
          style={{
            height: "80vh",
            minHeight: "600px",
            backgroundColor: "#F1F5F9",
          }}
        >
          <div className="absolute inset-0 z-0">
            <img
              alt="Hero Image"
              className="w-full h-full object-cover object-center"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ-WoMx0N6pbwa8PNHeF1V-rxnSzizRNndSjuOns9KSEO7Cw9J9bHlIJihODfEvbIhTDuCIbxjmAIduNIr3FYTZaKi-OKrI4QYR_hvwxBiemyZ18V234bQWd-TlEtYEccnNVal8jdWDN6CUCCxH3eooBeV_1SrnjN6QXTwWb0qF9NO5WFmYsqdi5-xaigLy9xpNaqbNNRz-lnCF6tj_NZKgc5SNRxtReFEIBZKJ9pasPkEBGrE0u8rgj6xtWrOg294rQHJ-f2GTB3a"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(248,250,252,0.9), rgba(248,250,252,0.6), transparent)",
              }}
            ></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
            <div style={{ maxWidth: "42rem" }}>
              <h1
                className="font-black leading-tight mb-6"
                style={{
                  fontFamily: "Public Sans, sans-serif",
                  fontSize: "clamp(3rem, 7vw, 4.5rem)",
                  color: "#0F172A",
                }}
              >
                Hydration,
                <br />
                <span style={{ color: "#059669" }}>Redefined.</span>
              </h1>
              <p
                className="mb-8"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "1.125rem",
                  color: "#475569",
                  maxWidth: "36rem",
                }}
              >
                Experience the perfect blend of sustainable design and premium
                performance. Built for the modern adventurer.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  className="font-bold text-lg px-8 py-4 rounded-full transition-colors shadow-lg active:scale-95 duration-200 hover:opacity-90"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    backgroundColor: "#059669",
                    color: "#FFFFFF",
                  }}
                >
                  Shop Collection
                </button>
                <button
                  className="font-bold text-lg px-8 py-4 rounded-full border-2 transition-colors active:scale-95 duration-200"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    backgroundColor: "#F8FAFC",
                    color: "#0F172A",
                    borderColor: "#94A3B8",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      "#059669";
                    (e.currentTarget as HTMLButtonElement).style.color =
                      "#059669";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      "#94A3B8";
                    (e.currentTarget as HTMLButtonElement).style.color =
                      "#0F172A";
                  }}
                >
                  Our Story
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Why Hydra (Bento Grid) */}
        <section
          className="py-24 px-6 md:px-12 max-w-7xl mx-auto"
          style={{ backgroundColor: "#F8FAFC" }}
        >
          <div className="text-center mb-16">
            <h2
              className="font-extrabold mb-4"
              style={{
                fontFamily: "Public Sans, sans-serif",
                fontSize: "clamp(2.25rem, 5vw, 3rem)",
                color: "#0F172A",
              }}
            >
              Why Choose HYDRA?
            </h2>
            <p
              className="text-lg mx-auto"
              style={{
                fontFamily: "Inter, sans-serif",
                color: "#475569",
                maxWidth: "42rem",
              }}
            >
              Beyond just a water bottle. A commitment to quality,
              sustainability, and your daily performance.
            </p>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            style={{ gridAutoRows: "300px" }}
          >
            {/* Card 1: Sustainability (Large) */}
            <div
              className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group p-8 flex flex-col justify-end transition-transform duration-300 hover:-translate-y-1"
              style={{ backgroundColor: "#F1F5F9" }}
            >
              <img
                alt="Sustainability image"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-8ifEfWta00NWaonFlunyMARPd8d5jx-ciikHsapE4L7Z938KArgw1aVE4GOnNdAzFfx_yPlo4E8SesbcjWyswzpVdmvHqO3oUwgfzW1Ffe7AedrFZEuL8qf_eo-P7XPYpXeD_ngKcMCW4J9fF05TCUsAs8uLErVnARI8kZJ9bYbRJ3hg9PxRwHjgoR0Afduz5Y5pN-_RGvyUGwLO06mIqDm_a1vaLNM4JoVegu69lFLC4113EGDJZtVukXSpzlUtdlqPBXLiWe0L"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.3), transparent)",
                }}
              ></div>
              <div className="relative z-10">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                  style={{
                    backgroundColor: "#D1FAE5",
                    color: "#064E3B",
                  }}
                >
                  <span className="material-symbols-outlined">eco</span>
                </div>
                <h3
                  className="font-bold text-3xl text-white mb-2"
                  style={{ fontFamily: "Public Sans, sans-serif" }}
                >
                  100% Ocean Bound Plastic
                </h3>
                <p
                  className="max-w-md"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    color: "rgba(255,255,255,0.8)",
                  }}
                >
                  Every HYDRA bottle removes 5lbs of plastic from our oceans,
                  recycled into durable, food-grade materials.
                </p>
              </div>
            </div>

            {/* Card 2: Insulation */}
            <div
              className="rounded-3xl p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              style={{ backgroundColor: "#F1F5F9" }}
            >
              <div>
                <div className="mb-4" style={{ color: "#0284C7" }}>
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: "36px" }}
                  >
                    ac_unit
                  </span>
                </div>
                <h3
                  className="font-bold text-xl mb-2"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    color: "#0F172A",
                  }}
                >
                  24h Ice Cold
                </h3>
                <p style={{ fontFamily: "Inter, sans-serif", color: "#475569" }}>
                  Triple-wall vacuum insulation keeps your drinks perfectly
                  chilled all day long.
                </p>
              </div>
              <div
                className="w-full h-2 rounded-full overflow-hidden mt-6"
                style={{ backgroundColor: "#E2E8F0" }}
              >
                <div
                  className="h-full w-full rounded-full"
                  style={{ backgroundColor: "#0284C7" }}
                ></div>
              </div>
            </div>

            {/* Card 3: Design */}
            <div
              className="rounded-3xl p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 border"
              style={{
                backgroundColor: "#F1F5F9",
                borderColor: "#CBD5E1",
              }}
            >
              <div>
                <div className="mb-4" style={{ color: "#059669" }}>
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: "36px" }}
                  >
                    palette
                  </span>
                </div>
                <h3
                  className="font-bold text-xl mb-2"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    color: "#0F172A",
                  }}
                >
                  Award Winning Design
                </h3>
                <p style={{ fontFamily: "Inter, sans-serif", color: "#475569" }}>
                  Ergonomic shape meets striking aesthetics. Designed to fit in
                  your life.
                </p>
              </div>
              <div className="mt-4">
                <span
                  className="inline-block font-bold text-sm px-3 py-1 rounded-full"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    backgroundColor: "#D1FAE5",
                    color: "#064E3B",
                  }}
                >
                  Red Dot Winner 2024
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Product Collection Preview */}
        <section className="py-24" style={{ backgroundColor: "#E2E8F0" }}>
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2
                  className="font-extrabold text-4xl mb-2"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    color: "#0F172A",
                  }}
                >
                  The Essentials
                </h2>
                <p
                  className="text-lg"
                  style={{ fontFamily: "Inter, sans-serif", color: "#475569" }}
                >
                  Find your perfect companion.
                </p>
              </div>
              <a
                href="#"
                className="hidden md:flex items-center gap-2 font-bold transition-colors"
                style={{
                  fontFamily: "Public Sans, sans-serif",
                  color: "#059669",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "rgba(5,150,105,0.8)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "#059669")
                }
              >
                View All{" "}
                <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Product 1 */}
              <div className="group cursor-pointer">
                <div
                  className="relative rounded-2xl overflow-hidden mb-4 p-6 flex items-center justify-center"
                  style={{
                    backgroundColor: "#F8FAFC",
                    aspectRatio: "3/4",
                  }}
                >
                  <img
                    alt="Ocean Blue Bottle"
                    className="h-full object-contain transition-transform duration-500 group-hover:scale-110"
                    style={{ mixBlendMode: "multiply" }}
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeA7OGhy6v3MH7XS6wVO1x-pwaDp8lYZiMv1QrVBGJ7aO0S08K1ASiwW2kNW5Gb5qEEHJbd54mu-al-iGd5WeoMz59ZKfR2znXQzWeUlW0yDyGHWgxjJSOBredUzHixlUz8V59PzxBbK3-Z0Uj9L1DHno1y8juIuWZUgvbhZql1OeLmSGQLpzfj6in-YQYchz_LQBiXXW3ujqHZeoyWzh0Vu17RKIq3cSk39k4ccyi2ucnHoOnb6i31W075iVFm4vaC8Qqs9IY2-d_"
                  />
                  <div
                    className="absolute top-4 right-4 backdrop-blur font-bold text-xs px-2 py-1 rounded-full"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      backgroundColor: "rgba(248,250,252,0.8)",
                      color: "#0F172A",
                    }}
                  >
                    New
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3
                      className="font-bold text-lg"
                      style={{
                        fontFamily: "Public Sans, sans-serif",
                        color: "#0F172A",
                      }}
                    >
                      The Pro 32oz
                    </h3>
                    <p
                      className="text-sm"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        color: "#475569",
                      }}
                    >
                      Ocean Blue
                    </p>
                  </div>
                  <span
                    className="font-bold"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      color: "#0F172A",
                    }}
                  >
                    $45
                  </span>
                </div>
              </div>

              {/* Product 2 */}
              <div className="group cursor-pointer">
                <div
                  className="relative rounded-2xl overflow-hidden mb-4 p-6 flex items-center justify-center"
                  style={{
                    backgroundColor: "#F8FAFC",
                    aspectRatio: "3/4",
                  }}
                >
                  <img
                    alt="Forest Green Bottle"
                    className="h-full object-contain transition-transform duration-500 group-hover:scale-110"
                    style={{
                      mixBlendMode: "multiply",
                      filter: "hue-rotate(120deg)",
                    }}
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuABqcL3PXnz85F-qJ4sjai1aM900H-jE0lqidiI-ZMTcCKEy8qvoxZKLc_74X32SSLDrIgyo0Veb2aUREGOxLSTCI0Ht3jttPJnoLnwklaWuA6LdeQFiwOuWX7OS2GWT3pcqDMPR3hslrrf4SvXC996xqGfgGRG7tY8Eh0wyjZWEbFO7IenpOaQHW5N_d04PXVGa0FbBuG-cnbIFzF-JRkDME1x0m3HPuFdDSCAHOMuckjitXJEclmR6k1-ylkAwQD11RNqvtDRgHzw"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3
                      className="font-bold text-lg"
                      style={{
                        fontFamily: "Public Sans, sans-serif",
                        color: "#0F172A",
                      }}
                    >
                      The Pro 32oz
                    </h3>
                    <p
                      className="text-sm"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        color: "#475569",
                      }}
                    >
                      Forest Green
                    </p>
                  </div>
                  <span
                    className="font-bold"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      color: "#0F172A",
                    }}
                  >
                    $45
                  </span>
                </div>
              </div>

              {/* Product 3 */}
              <div className="group cursor-pointer">
                <div
                  className="relative rounded-2xl overflow-hidden mb-4 p-6 flex items-center justify-center"
                  style={{
                    backgroundColor: "#F8FAFC",
                    aspectRatio: "3/4",
                  }}
                >
                  <img
                    alt="Graphite Bottle"
                    className="h-full object-contain transition-transform duration-500 group-hover:scale-110"
                    style={{
                      mixBlendMode: "multiply",
                      filter: "grayscale(100%)",
                    }}
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD45_mtsvEdjFahBVY1FErqXNPJuKadl_tpdzDjbkc103UcWwXGNWY-0PMT4Gs9EBiKFgRfNqphEBxuopdRkBjp8KFASbPosNhRx4Z32SjcDTZsdpi49_Wc3FFZx3VHiMhFcKEgJ940DMYlwFkKpCQtze5jchoZ_t2V3LCKJqL4dchPtjB5wzKZJG3icf9OAyfh2kg5098zR19zouauXfXaAHcZVe2Lj3o5ef4QlfnGeQx7iR6ToJqi-GkXicKiVgQeIN4MejJOo-Ex"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3
                      className="font-bold text-lg"
                      style={{
                        fontFamily: "Public Sans, sans-serif",
                        color: "#0F172A",
                      }}
                    >
                      The Everyday 24oz
                    </h3>
                    <p
                      className="text-sm"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        color: "#475569",
                      }}
                    >
                      Graphite
                    </p>
                  </div>
                  <span
                    className="font-bold"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      color: "#0F172A",
                    }}
                  >
                    $35
                  </span>
                </div>
              </div>

              {/* Product 4 */}
              <div className="group cursor-pointer hidden lg:block">
                <div
                  className="relative rounded-2xl overflow-hidden mb-4 p-6 flex items-center justify-center"
                  style={{
                    backgroundColor: "#F8FAFC",
                    aspectRatio: "3/4",
                  }}
                >
                  <img
                    alt="Sand Bottle"
                    className="h-full object-contain transition-transform duration-500 group-hover:scale-110"
                    style={{
                      mixBlendMode: "multiply",
                      filter: "sepia(80%) hue-rotate(330deg)",
                    }}
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCR8NIblw7LijlO3axfUhR2396lbx_TUTjwOe0BG1HUDwKdOS5CLWwYF7K48L2Yw0xR_Ng-T2coJY5XIR4AesJo9_MJh8Z6AltyGVxUdp1I8UjqBu6j8t5ayaqBXcF9XwhFKgN29DDfOOBnw_ExG8ITCamZNxJ3cO3CP2NaCFubMTmyn0x9ZTIDoaBNp49OxPFszwW1nsnaCkDQTci2awhcKdqP-f6ob_cdTQq0esG-ZyfQk1CJLwmOoZc85qMpMHDHAe4U0Iq2HQ55"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3
                      className="font-bold text-lg"
                      style={{
                        fontFamily: "Public Sans, sans-serif",
                        color: "#0F172A",
                      }}
                    >
                      The Everyday 24oz
                    </h3>
                    <p
                      className="text-sm"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        color: "#475569",
                      }}
                    >
                      Dune Sand
                    </p>
                  </div>
                  <span
                    className="font-bold"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      color: "#0F172A",
                    }}
                  >
                    $35
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="border-t"
        style={{
          backgroundColor: "#E2E8F0",
          borderColor: "#CBD5E1",
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-6 md:px-12 py-16 max-w-7xl mx-auto">
          <div className="md:col-span-1">
            <div
              className="text-xl font-bold mb-4"
              style={{
                fontFamily: "Public Sans, sans-serif",
                color: "#0F172A",
              }}
            >
              HYDRA
            </div>
            <p
              className="text-sm mb-6"
              style={{ fontFamily: "Inter, sans-serif", color: "#475569" }}
            >
              © 2024 HYDRA. All rights reserved. Hydrate responsibly.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="transition-colors"
                style={{ color: "#475569" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "#059669")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "#475569")
                }
              >
                <span className="material-symbols-outlined">share</span>
              </a>
              <a
                href="#"
                className="transition-colors"
                style={{ color: "#475569" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "#059669")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "#475569")
                }
              >
                <span className="material-symbols-outlined">mail</span>
              </a>
            </div>
          </div>
          <div>
            <h4
              className="font-bold mb-4"
              style={{
                fontFamily: "Public Sans, sans-serif",
                color: "#0F172A",
              }}
            >
              Shop
            </h4>
            <ul
              className="space-y-3 text-sm"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {["All Products", "Accessories", "Store Locator"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors duration-200"
                    style={{ color: "#475569" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.color =
                        "#059669")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.color =
                        "#475569")
                    }
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4
              className="font-bold mb-4"
              style={{
                fontFamily: "Public Sans, sans-serif",
                color: "#0F172A",
              }}
            >
              Company
            </h4>
            <ul
              className="space-y-3 text-sm"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {["About Us", "Sustainability", "Contact Us"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors duration-200"
                    style={{ color: "#475569" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.color =
                        "#059669")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.color =
                        "#475569")
                    }
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4
              className="font-bold mb-4"
              style={{
                fontFamily: "Public Sans, sans-serif",
                color: "#0F172A",
              }}
            >
              Legal
            </h4>
            <ul
              className="space-y-3 text-sm"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {[
                "Privacy Policy",
                "Terms of Service",
                "Shipping & Returns",
                "Newsletter",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors duration-200"
                    style={{ color: "#475569" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.color =
                        "#059669")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.color =
                        "#475569")
                    }
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </body>
  );
}