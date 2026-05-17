"use client";

import { useEffect, useState } from "react";

export default function CheckoutPage() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  function openRazorpay(amount: number) {
    setLoading(true);
    const options = {
      key: "rzp_test_",
      amount: amount * 100,
      currency: "INR",
      name: "Hydra",
      description: "Purchase",
      handler: function (response: any) {
        setLoading(false);
        alert("Payment successful: " + response.razorpay_payment_id);
      },
      modal: {
        ondismiss: function () {
          setLoading(false);
        },
      },
    };
    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  }

  return (
    <div
      style={{
        backgroundColor: "#FFFFFF",
        color: "#0F172A",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* TopNavBar */}
      <header
        className="sticky top-0 z-50 backdrop-blur-md border-b"
        style={{
          backgroundColor: "rgba(255,255,255,0.8)",
          borderColor: "rgba(226,232,240,0.3)",
        }}
      >
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
          <a
            href="#"
            className="text-2xl font-black tracking-tighter"
            style={{ fontFamily: "Public Sans, sans-serif", color: "#0F172A" }}
          >
            Hydra
          </a>
          <nav
            className="hidden md:flex items-center gap-8 uppercase tracking-widest"
            style={{ fontFamily: "Public Sans, sans-serif", fontSize: "0.75rem", letterSpacing: "0.05em" }}
          >
            {["Shop All", "Materials", "Sustainability", "Our Story"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="transition-colors hover:opacity-70 transition-opacity"
                  style={{ color: "#475569" }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color =
                      "#0F172A")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color =
                      "#475569")
                  }
                >
                  {item}
                </a>
              )
            )}
          </nav>
          <div className="flex items-center gap-4">
            <button
              className="hover:opacity-70 transition-all duration-150 active:scale-95"
              style={{ color: "#475569" }}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 0" }}
              >
                shopping_bag
              </span>
            </button>
            <button
              className="hover:opacity-70 transition-all duration-150 active:scale-95"
              style={{ color: "#475569" }}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 0" }}
              >
                person
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{ minHeight: "90vh" }}
      >
        <div className="absolute inset-0 z-0">
          <img
            alt="Hero background"
            className="w-full h-full object-cover object-center"
            src="https://lh3.googleusercontent.com/aida/ADBb0ugm6SmGluajbB3YGsUhm9uGNzzWTvncb6XIaK33rc2eT-5r7dN1_qo91EzTk2vNnHx8Y67ll--ZoJg7vpXKcRhBV4Scdzfk4cy-Q8E2h3WJJmhun0zogL4wAHNn0GnulwBqO-HlKN7iaWgEW0h6qyNY_62ykFlWvxmj48cIWdKTcS_H-BhZcx8nIjqKmY118SsRcNcZyC2Eq-ZOvqniLZY9BS6onR4E3W8hrabsyBbPSmEWtmDpvJOaQRc"
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(0,0,0,0.1)" }}
          ></div>
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 flex flex-col items-center text-center">
          <h1
            className="text-white mb-6 drop-shadow-lg tracking-tight"
            style={{
              fontFamily: "Public Sans, sans-serif",
              fontSize: "clamp(3.75rem, 9vw, 4.5rem)",
              fontWeight: 900,
              lineHeight: 1,
            }}
          >
            Hydration, Redefined.
          </h1>
          <p
            className="text-white/90 mb-10 max-w-2xl drop-shadow-md"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "clamp(1.125rem, 2vw, 1.25rem)",
              lineHeight: "1.75rem",
            }}
          >
            Experience the perfect balance of form and function. Designed for
            your everyday journey.
          </p>
          <a
            href="#"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full uppercase tracking-widest transition-colors active:scale-95 duration-150 shadow-lg"
            style={{
              fontFamily: "Public Sans, sans-serif",
              fontSize: "0.75rem",
              letterSpacing: "0.05em",
              backgroundColor: "#FFFFFF",
              color: "#0F172A",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                "#F8FAFC")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                "#FFFFFF")
            }
          >
            Shop Collection
          </a>
        </div>
      </section>

      {/* The Essentials Section (Bento Grid) */}
      <section className="py-24" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2
                className="mb-4"
                style={{
                  fontFamily: "Public Sans, sans-serif",
                  fontSize: "2.25rem",
                  fontWeight: 800,
                  lineHeight: "2.5rem",
                  color: "#0F172A",
                }}
              >
                The Essentials
              </h2>
              <p
                className="max-w-2xl"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "1.125rem",
                  lineHeight: "1.75rem",
                  color: "#475569",
                }}
              >
                Curated vessels for every lifestyle. Discover our core
                collection built on performance and aesthetic purity.
              </p>
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-2 uppercase tracking-widest hover:opacity-70 transition-opacity"
              style={{
                fontFamily: "Public Sans, sans-serif",
                fontSize: "0.75rem",
                letterSpacing: "0.05em",
                color: "#0F172A",
              }}
            >
              View All{" "}
              <span
                className="material-symbols-outlined"
                style={{ fontSize: "0.875rem" }}
              >
                arrow_forward
              </span>
            </a>
          </div>

          {/* Bento Grid Layout */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            style={{ gridAutoRows: "400px" }}
          >
            {/* Large Item (Spans 2 columns) */}
            <div
              className="md:col-span-2 relative group rounded-3xl overflow-hidden isolate"
              style={{ backgroundColor: "#F8FAFC" }}
            >
              <img
                alt="Product Image"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 z-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuChX3_A01fUDu_ZtGl4VZASb0P-UtikgcMMsdg2Gww-656JBPmG1VQb-m5RNaJHYkbqsXsljG9ba98FlGQ-ZSiWln0SSZwJ166jO4cJXfSagcNGhFb5MzeIbIHsxjPsrbgpbfU958patzeaS-Kt9-E0vu2JZZesTCgJ4YYosehUmm5_GEtPH2qoHbf2B9_AasHoZbd1fwjIxaRBgCPAYfcr9_pHrN2DBXZ23jdhJz1ofRR4x4yy0L7ziGPHZdXDRDY8xp01jCn_eLDw"
              />
              <div
                className="absolute inset-0 z-10"
                style={{
                  background:
                    "linear-gradient(to top, rgba(15,23,42,0.8), rgba(15,23,42,0.2), transparent)",
                }}
              ></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20 flex flex-col items-start text-white">
                <span
                  className="uppercase tracking-widest backdrop-blur-md px-3 py-1 rounded-full mb-3"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    fontSize: "0.75rem",
                    letterSpacing: "0.05em",
                    backgroundColor: "rgba(255,255,255,0.2)",
                  }}
                >
                  Best Seller
                </span>
                <h3
                  className="mb-2"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    fontSize: "1.5rem",
                    lineHeight: "2rem",
                    fontWeight: 600,
                  }}
                >
                  The Original 32oz
                </h3>
                <p
                  className="mb-4"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "1rem",
                    color: "rgba(255,255,255,0.8)",
                  }}
                >
                  All-day hydration, perfectly sized.
                </p>
                <button
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full uppercase tracking-widest transition-colors"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    fontSize: "0.75rem",
                    letterSpacing: "0.05em",
                    backgroundColor: "#FFFFFF",
                    color: "#0F172A",
                  }}
                  onClick={() => openRazorpay(3500)}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
                      "#F8FAFC")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
                      "#FFFFFF")
                  }
                >
                  Shop Now
                </button>
              </div>
            </div>

            {/* Standard Item */}
            <div
              className="relative group rounded-3xl overflow-hidden isolate"
              style={{ backgroundColor: "#F8FAFC" }}
            >
              <img
                alt="Product Image"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 z-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBm4ScuQjuPXbBeN13b2yfrJ5Mc-5FI5Z9xaPQg6v-krEE_oDIx_nb5iSPKK_dJaIc1QiOe4wIbwSXhSaNY70F7fSajpzn0M7Z9zR9C_xK9qBXGznxvrv__rPdk54rfIb6JhblX_i-ICFWsBCxS_nO4o5EpIczamSEcmKqS8y6qHfl19TZS9tu0gusiNVThRFrK1telzdwnXqusdFNzTbBWmeMuJvBHImfu7zXWW2Qu5V3-01lOcT3FI-qaO1pMtVT0_XIXg6Y_jeVw"
              />
              <div
                className="absolute inset-0 z-10"
                style={{
                  background:
                    "linear-gradient(to top, rgba(15,23,42,0.8), transparent)",
                }}
              ></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20 flex flex-col items-start text-white">
                <h3
                  className="mb-1"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    fontSize: "1.25rem",
                    lineHeight: "1.75rem",
                    fontWeight: 600,
                  }}
                >
                  The Tumbler
                </h3>
                <p
                  className="mb-4"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.875rem",
                    color: "rgba(255,255,255,0.8)",
                  }}
                >
                  Morning commutes, upgraded.
                </p>
                <button
                  className="hover:text-white/70 transition-colors uppercase tracking-widest inline-flex items-center gap-1"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    fontSize: "0.75rem",
                    letterSpacing: "0.05em",
                    color: "#FFFFFF",
                  }}
                >
                  Explore{" "}
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: "16px" }}
                  >
                    arrow_right_alt
                  </span>
                </button>
              </div>
            </div>

            {/* Standard Item */}
            <div
              className="relative group rounded-3xl overflow-hidden isolate"
              style={{ backgroundColor: "#F8FAFC" }}
            >
              <img
                alt="Product Image"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 z-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2bHucweSN_4NtAdONvLSrF-qoeZJ_ssZ11Sl8kVyIJ7pLA0nxFn5n62HuIB7iLfbf45p2gVSbCRYCDxF8S2ZU6tOLgYvzFsReYRlx5Lu3cgR3IJOeQsDekbUo89XOTyDV0IFS6rlakIiZkWwFzkgfKguqN1SB8lN2BMi3B1nRDjc1ep5wbaG_n57RuMMtCREiV6GISgoo8oUAcaMZ-11w8jWG1y5vnQ5AL_L6QJ-NSWdqgCq4FL6JIJzO3rJRCmGNrgutd_1I4DAW"
              />
              <div
                className="absolute inset-0 z-10"
                style={{
                  background:
                    "linear-gradient(to top, rgba(15,23,42,0.8), transparent)",
                }}
              ></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20 flex flex-col items-start text-white">
                <h3
                  className="mb-1"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    fontSize: "1.25rem",
                    lineHeight: "1.75rem",
                    fontWeight: 600,
                  }}
                >
                  The Sport Cap
                </h3>
                <p
                  className="mb-4"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.875rem",
                    color: "rgba(255,255,255,0.8)",
                  }}
                >
                  Active flow, zero spills.
                </p>
                <button
                  className="hover:text-white/70 transition-colors uppercase tracking-widest inline-flex items-center gap-1"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    fontSize: "0.75rem",
                    letterSpacing: "0.05em",
                    color: "#FFFFFF",
                  }}
                >
                  Explore{" "}
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: "16px" }}
                  >
                    arrow_right_alt
                  </span>
                </button>
              </div>
            </div>

            {/* Wide Item */}
            <div
              className="md:col-span-2 relative group rounded-3xl overflow-hidden isolate flex items-center justify-center p-12"
              style={{ backgroundColor: "#F8FAFC" }}
            >
              <div
                className="absolute inset-0 opacity-50 z-0"
                style={{
                  backgroundColor: "#F1F5F9",
                  backgroundImage: "radial-gradient(#CBD5E1 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              ></div>
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 w-full max-w-3xl">
                <div className="flex-1 text-center md:text-left">
                  <span
                    className="uppercase tracking-widest mb-2 block"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      fontSize: "0.75rem",
                      letterSpacing: "0.05em",
                      color: "#475569",
                    }}
                  >
                    New Arrival
                  </span>
                  <h3
                    className="mb-4"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      fontSize: "1.875rem",
                      lineHeight: "2.25rem",
                      fontWeight: 700,
                      color: "#0F172A",
                    }}
                  >
                    The Carafe Collection
                  </h3>
                  <p
                    className="mb-6"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "1rem",
                      lineHeight: "1.5rem",
                      color: "#475569",
                    }}
                  >
                    Elevate your dining experience with our new glass-lined
                    carafes. Designed for sharing.
                  </p>
                  <button
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full uppercase tracking-widest transition-colors"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      fontSize: "0.75rem",
                      letterSpacing: "0.05em",
                      backgroundColor: "#0F172A",
                      color: "#FFFFFF",
                    }}
                    onClick={() => openRazorpay(5000)}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
                        "#334155")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
                        "#0F172A")
                    }
                  >
                    Shop New
                  </button>
                </div>
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-white shadow-xl flex items-center justify-center p-6 transform group-hover:rotate-6 transition-transform duration-500">
                  <img
                    alt="Product Image"
                    className="w-full h-full object-contain"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxjC1hpKztY96QHUhT1Oy_QFBi8Pz9GLLXJjfkx-aGYqyPDbe56ODWbPUWolAnl8qEgI-dYSsvoUfnQFcF8KUi3vv4tAbODBePVMrKXwOx96Jv7GQfnINfJbkvGB8akoaKHdVaZxLWSGHXtm6Re23tBET6SDEVFVG7Vz4ZFqJw5MhV6N9Ut4OMQLwpJZ-phABPAxmChhUxEItxnQsvAvXlcHnCFwkcYBVgftwmynEi3QHPe7qUyJxBp1ILqDm1HJApmNX-tMG6pwab"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Hydra Section */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ backgroundColor: "#F8FAFC" }}
      >
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl"
          style={{
            backgroundColor: "rgba(14,165,233,0.05)",
            transform: "translate(50%, -50%)",
          }}
        ></div>
        <div
          className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl"
          style={{
            backgroundColor: "rgba(59,130,246,0.05)",
            transform: "translate(-50%, 50%)",
          }}
        ></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <span
              className="uppercase tracking-widest mb-4 block"
              style={{
                fontFamily: "Public Sans, sans-serif",
                fontSize: "0.75rem",
                letterSpacing: "0.05em",
                color: "#475569",
              }}
            >
              The Engineering
            </span>
            <h2
              style={{
                fontFamily: "Public Sans, sans-serif",
                fontSize: "2.25rem",
                fontWeight: 800,
                lineHeight: "2.5rem",
                color: "#0F172A",
              }}
            >
              Why Hydra
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
            {[
              {
                icon: "ac_unit",
                title: "24 Hour Cold",
                desc: "Our signature TempGuard™ double-wall vacuum insulation keeps your water icy cold for up to 24 hours, regardless of the outside temperature.",
              },
              {
                icon: "water_drop",
                title: "Leakproof Design",
                desc: "Toss it in your bag with confidence. Our precision-engineered seals ensure not a single drop escapes during your daily commute or outdoor adventure.",
              },
              {
                icon: "construction",
                title: "Built to Last",
                desc: "Crafted from pro-grade 18/8 stainless steel. It resists condensation, prevents flavor transfer, and withstands the rigors of everyday use.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="flex flex-col items-center text-center group"
              >
                <div
                  className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                >
                  <span
                    className="material-symbols-outlined"
                    style={{
                      fontSize: "2.25rem",
                      color: "#0EA5E9",
                      fontVariationSettings: "'FILL' 0",
                    }}
                  >
                    {feature.icon}
                  </span>
                </div>
                <h3
                  className="mb-3"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    fontSize: "1.5rem",
                    lineHeight: "2rem",
                    fontWeight: 600,
                    color: "#0F172A",
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "1rem",
                    lineHeight: "1.5rem",
                    color: "#475569",
                  }}
                >
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section
        className="relative py-32 flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img
            alt="Forest background"
            className="w-full h-full object-cover object-center"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRJsYwHBozg6sPD3gl4tNXPj-fDDM8n9eNmv_qHdS1V58VI9z-xszyYRbmdQTbiIq4JpRh3Cw9eTy3eN1pZWAFOZiB3nFO_yaeKgDkiyg4PxuEyS8z3auNwPXZTQ-GnD_POfJR6DoXWV5JIF-uFg8N-Du7RJkONL0Z-1Atm32WGQFk_meRNTZbKGIBj8vjeLOKEeq60NTPf4PTKbgsE9Pk4pf0Mi2CM6vhcX4S3jUfQmJu_D9ysC9LOSAbA6dd-1CwSR6P0vKVtbW0"
          />
          <div
            className="absolute inset-0 backdrop-blur-sm"
            style={{ backgroundColor: "rgba(15,23,42,0.7)" }}
          ></div>
        </div>
        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          <span
            className="uppercase tracking-widest mb-4 block"
            style={{
              fontFamily: "Public Sans, sans-serif",
              fontSize: "0.75rem",
              letterSpacing: "0.05em",
              color: "rgba(255,255,255,0.7)",
            }}
          >
            Our Commitment
          </span>
          <h2
            className="text-white mb-6"
            style={{
              fontFamily: "Public Sans, sans-serif",
              fontSize: "2.25rem",
              fontWeight: 800,
              lineHeight: "2.5rem",
            }}
          >
            Sustainability
          </h2>
          <p
            className="mb-10 max-w-2xl leading-relaxed"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "clamp(1.125rem, 2vw, 1.25rem)",
              lineHeight: "1.75rem",
              color: "rgba(255,255,255,0.9)",
            }}
          >
            We believe in leaving the world better than we found it. Every
            Hydra vessel is a step towards eliminating single-use plastics from
            our oceans and landscapes.
          </p>
          <a
            href="#"
            className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white uppercase tracking-widest rounded-full hover:bg-white transition-colors active:scale-95 duration-150"
            style={{
              fontFamily: "Public Sans, sans-serif",
              fontSize: "0.75rem",
              letterSpacing: "0.05em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                "#FFFFFF";
              (e.currentTarget as HTMLAnchorElement).style.color = "#0F172A";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                "transparent";
              (e.currentTarget as HTMLAnchorElement).style.color = "#FFFFFF";
            }}
          >
            Our Impact
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t transition-all duration-300"
        style={{
          backgroundColor: "#F8FAFC",
          borderColor: "rgba(226,232,240,0.2)",
        }}
      >
        <div className="flex flex-col md:flex-row justify-between items-center px-8 py-12 gap-6 w-full max-w-7xl mx-auto">
          <div
            className="text-xl font-black tracking-tighter"
            style={{ fontFamily: "Public Sans, sans-serif", color: "#0F172A" }}
          >
            Hydra
          </div>
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {[
              "Privacy Policy",
              "Terms of Service",
              "Shipping & Returns",
              "Contact Us",
            ].map((item) => (
              <a
                key={item}
                href="#"
                className="transition-all duration-300"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.875rem",
                  color: "#475569",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#0F172A";
                  (e.currentTarget as HTMLAnchorElement).style.textDecoration =
                    "underline";
                  (e.currentTarget as HTMLAnchorElement).style.textDecorationColor =
                    "#0F172A";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#475569";
                  (e.currentTarget as HTMLAnchorElement).style.textDecoration =
                    "none";
                }}
              >
                {item}
              </a>
            ))}
          </nav>
          <div
            className="text-center md:text-right"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.875rem",
              color: "#475569",
            }}
          >
            © 2024 Hydra Vessels. Consciously Crafted.
          </div>
        </div>
      </footer>
    </div>
  );
}