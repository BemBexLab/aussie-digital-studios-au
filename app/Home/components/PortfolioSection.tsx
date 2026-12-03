"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { GoArrowDown } from "react-icons/go";
import { IoClose } from "react-icons/io5";
import { motion } from "@/lib/motion";
import {
  PORTFOLIO_MAIN_CATEGORIES,
  type PortfolioMainCategory,
  type PortfolioProjectPost,
} from "@/lib/portfolioProjects";

const FIGMA_CARD_HEIGHT = 500;
const FIGMA_VISIBLE_HEIGHT = Math.floor(FIGMA_CARD_HEIGHT / 2) + 100;
const WEBSITE_FILTER_ALL = "ALL";
const PORTFOLIO_PREVIEW_DESCRIPTION =
  "";
const FLEXIBLE_CARD_CATEGORIES: PortfolioMainCategory[] = [
  "LOGO DESIGN",
  "BRANDING",
  "ILLUSTRATION",
  "PRINT",
];

const decodeHtmlEntities = (value: string) =>
  value
    .replace(/&#8217;/g, "'")
    .replace(/&#8216;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&#038;/g, "&")
    .replace(/&amp;/g, "&");

const formatTagLabel = (value: string) => {
  const normalized = value.trim().toUpperCase();
  const platformLabels: Record<string, string> = {
    REACT: "React",
    LARAVEL: "Laravel",
    WORDPRESS: "WordPress",
    WIX: "Wix",
    SHOPIFY: "Shopify",
  };

  return (
    platformLabels[normalized] ||
    value.toLowerCase().replace(/\b[a-z]/g, (letter) => letter.toUpperCase())
  );
};

const cleanUrl = (url: string): string => {
  if (!url) return "";

  return String(url)
    .replace(/\\[a-z]/gi, "")
    .replace(/[\x00-\x1F\x7F-\x9F]/g, "")
    .replace(/\s+/g, "")
    .trim();
};

const isValidUrl = (url: string): boolean => {
  if (!url) return false;

  const cleaned = cleanUrl(url);
  if (!cleaned) return false;

  if (cleaned.startsWith("http://") || cleaned.startsWith("https://")) {
    return true;
  }

  return cleaned.startsWith("/");
};

const normalizeSrc = (src?: string): string => {
  if (!src) return "/Home/Rectangle_33.webp";

  const cleanedSrc = cleanUrl(src);

  if (!cleanedSrc || !isValidUrl(cleanedSrc)) {
    return "/Home/Rectangle_33.webp";
  }

  if (cleanedSrc.startsWith("//")) return `https:${cleanedSrc}`;

  if (cleanedSrc.startsWith("http://")) {
    return cleanedSrc.replace("http://", "https://");
  }

  return cleanedSrc;
};

type PortfolioWallProps = {
  initialPosts?: PortfolioProjectPost[];
};

type WebsiteFilter = string | typeof WEBSITE_FILTER_ALL;
const EMPTY_PORTFOLIO_POSTS: PortfolioProjectPost[] = [];

export default function PortfolioWall({
  initialPosts = EMPTY_PORTFOLIO_POSTS,
}: PortfolioWallProps) {
  const hasInitialPosts = initialPosts.length > 0;
  const [posts, setPosts] = useState<PortfolioProjectPost[]>(initialPosts);
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioMainCategory>("WEB DEVELOPMENT");
  const [selectedWebsiteSubcategory, setSelectedWebsiteSubcategory] =
    useState<WebsiteFilter>(WEBSITE_FILTER_ALL);
  const [hoveredFigmaCard, setHoveredFigmaCard] = useState<string | null>(null);
  const [scrollOffsets, setScrollOffsets] = useState<Record<string, number>>(
    {},
  );
  const imgRefs = useRef<Record<string, HTMLImageElement | null>>({});
  const [modalOpen, setModalOpen] = useState(false);
  const [modalProject, setModalProject] = useState<PortfolioProjectPost | null>(
    null,
  );
  const [itemsToShow, setItemsToShow] = useState(6);
  const [loading, setLoading] = useState(!hasInitialPosts);
  const [fetchTimedOut, setFetchTimedOut] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [dataReady, setDataReady] = useState(hasInitialPosts);
  const [isInView, setIsInView] = useState(false);
  const [isMobileInView, setIsMobileInView] = useState(false);
  const desktopHeadingRef = useRef<HTMLDivElement>(null);
  const mobileHeadingRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const isOnPortfolioPage = pathname === "/portfolio";
  const isCompactCategory = ["logo design", "branding", "illustration"].includes(
    selectedCategory.toLowerCase(),
  );
  const websiteSubcategories = useMemo(
    () =>
      Array.from(
        new Set(
          posts
            .filter((post) => post.isWebsiteProject)
            .map((post) => post.acf.subcategory.trim())
            .filter((subcategory) => subcategory.length > 0),
        ),
      ).sort((left, right) => left.localeCompare(right)),
    [posts],
  );

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const categoryMatch = post.acf.catogary.some(
        (category) => category === selectedCategory,
      );

      if (!categoryMatch) {
        return false;
      }

      if (selectedCategory === "WEB DEVELOPMENT") {
        if (selectedWebsiteSubcategory === WEBSITE_FILTER_ALL) {
          return true;
        }

        return post.acf.subcategory === selectedWebsiteSubcategory;
      }

      return true;
    });
  }, [posts, selectedCategory, selectedWebsiteSubcategory]);

  const currentPosts = useMemo(
    () => filteredPosts.slice(0, itemsToShow),
    [filteredPosts, itemsToShow],
  );
  const projectsToDisplay = currentPosts;

  const fetchPosts = useCallback(async (timeoutMs = 15000) => {
    if (hasInitialPosts) {
      setPosts(initialPosts);
      setDataReady(true);
      setLoading(false);
      setFetchTimedOut(false);
      setFetchError(null);
      return;
    }

    setLoading(true);
    setDataReady(false);
    setFetchTimedOut(false);
    setFetchError(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const postsUrl =
        typeof window !== "undefined"
          ? new URL("/api/portfolio-projects", window.location.origin).toString()
          : "/api/portfolio-projects";

      const response = await fetch(postsUrl, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(
          `Server responded with ${response.status} ${response.statusText}`,
        );
      }

      const data = (await response.json()) as PortfolioProjectPost[];
      const normalizedPosts = data.filter(
        (post) => post.id && post.acf?.project_image?.url,
      );

      setPosts(normalizedPosts);
      setDataReady(true);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setFetchTimedOut(true);
      } else {
        console.error("Error fetching portfolio projects", error);
        setFetchError(
          error instanceof Error
            ? error.message
            : "An unexpected error occurred while fetching projects.",
        );
      }
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  }, [hasInitialPosts, initialPosts]);

  useEffect(() => {
    if (hasInitialPosts) {
      setPosts(initialPosts);
      setDataReady(true);
      setLoading(false);
      setFetchTimedOut(false);
      setFetchError(null);
      return;
    }

    fetchPosts();
  }, [fetchPosts, hasInitialPosts, initialPosts]);

  useEffect(() => {
    if (selectedCategory !== "WEB DEVELOPMENT") {
      setSelectedWebsiteSubcategory(WEBSITE_FILTER_ALL);
    }
  }, [selectedCategory]);

  useEffect(() => {
    const desktopObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          desktopObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.2 },
    );

    if (desktopHeadingRef.current) {
      desktopObserver.observe(desktopHeadingRef.current);
    }

    return () => {
      desktopObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const mobileObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsMobileInView(true);
          mobileObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.2 },
    );

    if (mobileHeadingRef.current) {
      mobileObserver.observe(mobileHeadingRef.current);
    }

    return () => {
      mobileObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalOpen(false);
        setModalProject(null);
      }
    };

    if (modalOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  const handleImageLoad = (
    postId: string,
    visibleHeight = FIGMA_CARD_HEIGHT,
  ) => {
    const img = imgRefs.current[postId];

    if (!img) {
      return;
    }

    setTimeout(() => {
      const displayedHeight = img.offsetHeight;
      const maxScroll = Math.max(displayedHeight - visibleHeight, 0);
      setScrollOffsets((prev) => ({ ...prev, [postId]: maxScroll }));
    }, 10);
  };

  const openProjectModal = (post: PortfolioProjectPost) => {
    setModalProject(post);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalProject(null);
  };

  const handleLoadMore = () => {
    if (isOnPortfolioPage) {
      setItemsToShow((value) => value + 6);
      return;
    }

    router.push("/portfolio");
  };

  const handleNavigateOrOpen = (post: PortfolioProjectPost) => {
    if (post.href_url) {
      window.open(post.href_url, "_blank", "noopener,noreferrer");
      return;
    }

    openProjectModal(post);
  };

  const shouldRenderContent = dataReady && !loading;

  const showWebsiteFilters = selectedCategory === "WEB DEVELOPMENT";

  const renderEmptyState = (mobile = false) => (
    <div
      className={`flex flex-col items-center justify-center text-center ${
        mobile ? "py-12" : "py-24"
      }`}
    >
      <p className={`text-white ${mobile ? "mb-3 text-sm" : "mb-4"}`}>
        {posts.length === 0
          ? "No portfolio projects are available right now."
          : "No projects match the current filter."}
      </p>
      {fetchError && (
        <button
          onClick={() => fetchPosts()}
          className={`rounded-full border border-white/20 bg-white/8 text-white backdrop-blur-md transition-shadow duration-150 hover:bg-white/12 ${
            mobile ? "px-3 py-1.5 text-sm" : "px-4 py-2"
          }`}
        >
          Retry
        </button>
      )}
    </div>
  );

  const renderErrorState = (mobile = false) => (
    <div
      className={`flex flex-col items-center justify-center text-center ${
        mobile ? "py-12" : "py-24"
      }`}
    >
      <p className={`text-white ${mobile ? "mb-3 text-sm" : "mb-4"}`}>
        {fetchError || "Unable to load portfolio projects right now."}
      </p>
      <button
        onClick={() => fetchPosts()}
        className={`rounded-full border border-white/20 bg-white/8 text-white backdrop-blur-md transition-shadow duration-150 hover:bg-white/12 ${
          mobile ? "px-3 py-1.5 text-sm" : "px-4 py-2"
        }`}
      >
        Retry
      </button>
    </div>
  );

  const renderTimeoutState = (mobile = false) => (
    <div
      className={`flex flex-col items-center justify-center text-center ${
        mobile ? "py-12" : "py-24"
      }`}
    >
      <p className={`text-white ${mobile ? "mb-3 text-sm" : "mb-4"}`}>
        Session timed out - please retry.
      </p>
      <button
        onClick={() => fetchPosts()}
        className={`rounded-full border border-white/20 bg-white/8 text-white backdrop-blur-md transition-shadow duration-150 hover:bg-white/12 ${
          mobile ? "px-3 py-1.5 text-sm" : "px-4 py-2"
        }`}
      >
        Retry
      </button>
    </div>
  );

  const renderLoadingState = (mobile = false) => (
    <div className={`${mobile ? "py-12" : "py-24"} flex items-center justify-center`}>
      <svg
        className={`animate-spin text-white ${mobile ? "h-10 w-10" : "h-12 w-12"}`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        aria-label="Loading"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
        ></path>
      </svg>
    </div>
  );

  const visibleTagLabels = (post: PortfolioProjectPost) => {
    const subcategory = post.acf.subcategory.trim();
    const labels = subcategory
      ? [subcategory]
      : post.isWebsiteProject
        ? []
        : post.acf.catogary;

    return Array.from(new Set(labels)).map(formatTagLabel);
  };

  const isFigmaCard = (post: PortfolioProjectPost) => {
    return (
      selectedCategory === "FIGMA DESIGN" ||
      post.acf.catogary.includes("PRINT")
    );
  };

  return (
    <>
      <section
        data-portfolio-section
        className={`relative isolate hidden w-full overflow-hidden px-0 md:block ${
          isCompactCategory ? "pb-16" : ""
        }`}
        style={{
          paddingTop: "clamp(32px, calc(3.2vw - 1px), 60px)",
          paddingBottom: "clamp(34px, 4.167vw, 76px)",
          background:
            "radial-gradient(58% 78% at 0% 56%, rgba(26, 78, 63, .25), transparent 74%), radial-gradient(52% 70% at 100% 72%, rgba(22, 69, 54, .2), transparent 76%), #111111",
        }}
      >
        <div ref={desktopHeadingRef}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center font-medium text-[#4C8C74]"
            style={{
              fontSize: "clamp(13px, 1.458vw, 28px)",
              lineHeight: 1.2,
              marginBottom: "clamp(3px, 0.417vw, 8px)",
            }}
          >
            Our Portfolio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center text-[clamp(22px,2.604vw,50px)] font-semibold leading-[1.28] text-white"
            style={{ marginBottom: "clamp(30px, 3.438vw, 66px)" }}
          >
            Proven results,
            <br />
            stunning Websites
          </motion.h2>
        </div>

        {isOnPortfolioPage && (
          <div className="mb-8 flex flex-wrap justify-center gap-2.5 md:gap-3">
            {PORTFOLIO_MAIN_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-[8px] border px-3 py-2 text-xs transition sm:px-4 sm:text-sm ${
                  selectedCategory === category
                    ? "border-yellow-400 text-yellow-400 bg-yellow-400/10"
                    : "text-gray-400 border-gray-600 hover:border-yellow-400 hover:text-yellow-400"
                }`}
                aria-pressed={selectedCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {isOnPortfolioPage && showWebsiteFilters && (
          <div className="mb-8 flex flex-wrap justify-center gap-2.5 md:gap-3">
            {[WEBSITE_FILTER_ALL, ...websiteSubcategories].map(
              (subcategory) => (
                <button
                  key={subcategory}
                  onClick={() => setSelectedWebsiteSubcategory(subcategory)}
                  className={`cursor-pointer rounded-[8px] border px-3 py-2 text-xs transition sm:px-4 sm:text-sm ${
                    selectedWebsiteSubcategory === subcategory
                      ? "border-yellow-400 text-yellow-400 bg-yellow-400/10"
                      : "text-gray-400 border-gray-600 hover:border-yellow-400 hover:text-yellow-400"
                  }`}
                  aria-pressed={selectedWebsiteSubcategory === subcategory}
                >
                  {subcategory === WEBSITE_FILTER_ALL
                    ? subcategory
                    : formatTagLabel(subcategory)}
                </button>
              ),
            )}
          </div>
        )}

        <div className="mx-auto w-[90.8%] max-w-[1722px]">
          {loading ? (
            renderLoadingState()
          ) : fetchTimedOut ? (
            renderTimeoutState()
          ) : fetchError ? (
            renderErrorState()
          ) : currentPosts.length === 0 ? (
            renderEmptyState()
          ) : (
            <div
              className={`grid w-full grid-cols-1 gap-y-10 md:grid-cols-2 md:gap-x-[clamp(32px,3.75vw,72px)] ${
                isCompactCategory ? "mb-8" : ""
              }`}
            >
              {projectsToDisplay.map((post) => {
                const image = post.acf.project_image.url || "/Home/Rectangle_33.webp";
                const title = decodeHtmlEntities(
                  post.title.rendered || post.alt || post.slug,
                );
                const safeImageSrc = normalizeSrc(image);
                const categoryLabels = visibleTagLabels(post);
                const cardTitle = isOnPortfolioPage ? title : "Project Name";
                const cardDescription =
                  post.description || PORTFOLIO_PREVIEW_DESCRIPTION;
                const figma = isFigmaCard(post);
                const isFlexible =
                  figma ||
                  FLEXIBLE_CARD_CATEGORIES.some(
                    (category) => post.acf.catogary.includes(category),
                  );

                return (
                  <div
                    key={post.id}
                    className="group relative w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A6EA5] focus-visible:ring-offset-4 focus-visible:ring-offset-[#111111]"
                    role="link"
                    tabIndex={0}
                    onClick={() => handleNavigateOrOpen(post)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        handleNavigateOrOpen(post);
                      }
                    }}
                  >
                    <div className="flex h-full flex-col overflow-hidden">
                      <div
                        className={
                          figma
                            ? "overflow-hidden rounded-[10px]"
                            : "aspect-[1.523/1] w-full overflow-hidden rounded-[10px] bg-black"
                        }
                        style={
                          figma
                            ? { height: `${FIGMA_VISIBLE_HEIGHT}px` }
                            : undefined
                        }
                      >
                        {figma ? (
                          <img
                            ref={(element) => {
                              if (element) imgRefs.current[post.id] = element;
                            }}
                            src={safeImageSrc}
                            alt={post.alt || title}
                            onLoad={() =>
                              handleImageLoad(post.id, FIGMA_VISIBLE_HEIGHT)
                            }
                            className="block w-full will-change-transform rounded-lg"
                            style={{
                              transform:
                                hoveredFigmaCard === post.id
                                  ? `translateY(-${scrollOffsets[post.id] || 0}px)`
                                  : "translateY(0)",
                              transition: `transform ${Math.max(800, (scrollOffsets[post.id] || 0) * 2)}ms linear`,
                            }}
                            onError={(event) => {
                              const target = event.currentTarget;
                              if (
                                target.src.indexOf("/Home/Rectangle_33.webp") ===
                                -1
                              ) {
                                target.src = "/Home/Rectangle_33.webp";
                              }
                            }}
                            onMouseEnter={() => setHoveredFigmaCard(post.id)}
                            onMouseLeave={() => setHoveredFigmaCard(null)}
                          />
                        ) : (
                          <img
                            src={safeImageSrc}
                            alt={post.alt || title}
                            className={
                              isFlexible
                                ? "h-full w-full object-contain transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.03]"
                                : "h-full w-full object-cover transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.03]"
                            }
                            onError={(event) => {
                              const target = event.currentTarget;
                              if (
                                target.src.indexOf("/Home/Rectangle_33.webp") ===
                                -1
                              ) {
                                target.src = "/Home/Rectangle_33.webp";
                              }
                            }}
                          />
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-start overflow-hidden">
                        {/* <h3
                          className="font-medium text-[#3A6EA5]"
                          style={{
                            fontSize: "clamp(14px, 1.667vw, 32px)",
                            lineHeight: 1.2,
                            marginTop: "clamp(8px, calc(1.154vw + 0.86px), 22px)",
                          }}
                        >
                          {cardTitle}
                        </h3> */}
                        <p
                          className="text-[#AAAAAA]"
                          style={{
                            fontSize: "clamp(10px, 1.042vw, 20px)",
                            lineHeight: 1.4,
                            marginTop: "clamp(4px, calc(1.318vw - 4.3px), 21px)",
                          }}
                        >
                          {cardDescription}
                        </p>
                        {categoryLabels.length > 0 && (
                          <div
                            className="flex flex-wrap"
                            style={{
                              marginTop: "clamp(8px, calc(1.26vw - 3.2px), 21px)",
                              gap: "clamp(8px, 1.042vw, 20px)",
                            }}
                          >
                            {categoryLabels.map((label) => (
                              <Tag key={`${post.id}-${label}`} label={label} />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {isOnPortfolioPage &&
          shouldRenderContent &&
          filteredPosts.length > itemsToShow && (
          <div
            className={`flex justify-center ${
              isCompactCategory ? "mt-[102px]" : "mt-8"
            }`}
          >
            <button
              onClick={handleLoadMore}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white bg-white/8 backdrop-blur-md border border-white/20 hover:bg-white/12 transition-shadow duration-150 shadow-lg"
            >
              Load more
              <GoArrowDown />
            </button>
          </div>
        )}
      </section>

      {modalOpen && modalProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={closeModal}
        >
          <div
            className="relative max-w-[90vw] max-h-[90vh]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={closeModal}
              aria-label="Close"
              className="absolute top-2 right-2 text-white bg-black/40 rounded-full p-2"
            >
              <IoClose size={20} />
            </button>
            <img
              src={normalizeSrc(modalProject.acf.project_image.url)}
              alt={modalProject.alt || modalProject.title.rendered}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            {/* {modalProject.title.rendered && (
              <h3 className="mt-2 text-white text-center">
                {modalProject.title.rendered}
              </h3>
            )} */}
          </div>
        </div>
      )}

      <section
        className="relative isolate mb-10 block w-full overflow-hidden px-4 md:hidden sm:px-5"
        style={{
          paddingTop: "clamp(40px, 7.292vw, 80px)",
          paddingBottom: "32px",
          background:
            "radial-gradient(58% 78% at 0% 56%, rgba(26, 78, 63, .25), transparent 74%), radial-gradient(52% 70% at 100% 72%, rgba(22, 69, 54, .2), transparent 76%), #111111",
        }}
      >
        <div ref={mobileHeadingRef}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isMobileInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center font-medium text-[#4C8C74]"
            style={{
              fontSize: "clamp(13px, 1.458vw, 18px)",
              lineHeight: 1.2,
              marginBottom: "clamp(3px, 0.417vw, 6px)",
            }}
          >
            Our Portfolio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={isMobileInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center text-[clamp(22px,2.604vw,32px)] font-semibold leading-[1.2] text-white"
            style={{ marginBottom: "clamp(28px, 3.333vw, 38px)" }}
          >
            Proven results,
            <br />
            stunning Websites
          </motion.h2>
        </div>

        {isOnPortfolioPage && (
          <div className="mb-6 flex flex-wrap justify-center gap-2 pb-2">
            {PORTFOLIO_MAIN_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-[8px] border px-3 py-2 text-xs transition sm:px-4 sm:text-sm ${
                  selectedCategory === category
                    ? "border-yellow-400 text-yellow-400 bg-yellow-400/10"
                    : "text-gray-400 border-gray-600 hover:border-yellow-400 hover:text-yellow-400"
                }`}
                aria-pressed={selectedCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {isOnPortfolioPage && showWebsiteFilters && (
          <div className="mb-6 flex flex-wrap justify-center gap-2 pb-2">
            {[WEBSITE_FILTER_ALL, ...websiteSubcategories].map(
              (subcategory) => (
                <button
                  key={subcategory}
                  onClick={() => setSelectedWebsiteSubcategory(subcategory)}
                  className={`cursor-pointer rounded-[8px] border px-3 py-2 text-xs transition sm:px-4 sm:text-sm ${
                    selectedWebsiteSubcategory === subcategory
                      ? "border-yellow-400 text-yellow-400 bg-yellow-400/10"
                      : "text-gray-400 border-gray-600 hover:border-yellow-400 hover:text-yellow-400"
                  }`}
                  aria-pressed={selectedWebsiteSubcategory === subcategory}
                >
                  {subcategory === WEBSITE_FILTER_ALL
                    ? subcategory
                    : formatTagLabel(subcategory)}
                </button>
              ),
            )}
          </div>
        )}

        <div className="w-full">
          {loading ? (
            renderLoadingState(true)
          ) : fetchTimedOut ? (
            renderTimeoutState(true)
          ) : fetchError ? (
            renderErrorState(true)
          ) : projectsToDisplay.length === 0 ? (
            renderEmptyState(true)
          ) : (
            <div className="space-y-4 sm:space-y-5">
              {projectsToDisplay.map((post) => {
                const image = post.acf.project_image.url || "/Home/Rectangle_33.webp";
                const title = decodeHtmlEntities(
                  post.title.rendered || post.alt || post.slug,
                );
                const safeImageSrc = normalizeSrc(image);
                const categoryLabels = visibleTagLabels(post);
                const cardTitle = isOnPortfolioPage ? title : "Project Name";
                const cardDescription =
                  post.description || PORTFOLIO_PREVIEW_DESCRIPTION;
                const figma = isFigmaCard(post);

                return (
                  <div
                    key={post.id}
                    className="group relative w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A6EA5] focus-visible:ring-offset-4 focus-visible:ring-offset-[#111111]"
                    role="link"
                    tabIndex={0}
                    onClick={() => handleNavigateOrOpen(post)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        handleNavigateOrOpen(post);
                      }
                    }}
                  >
                    <div className="flex flex-col overflow-hidden">
                      <div
                        className={
                          figma
                            ? "w-full overflow-hidden rounded-[10px]"
                            : "aspect-[1.523/1] w-full overflow-hidden rounded-[10px] bg-black"
                        }
                        style={
                          figma
                            ? { height: `${Math.min(FIGMA_VISIBLE_HEIGHT, 320)}px` }
                            : undefined
                        }
                      >
                        <img
                          src={safeImageSrc}
                          alt={post.alt || title}
                          className={`rounded-[10px] transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.03] ${
                            figma
                              ? "h-auto w-full object-contain"
                              : "h-full w-full object-cover"
                          }`}
                          onError={(event) => {
                            const target = event.currentTarget;
                            if (
                              target.src.indexOf("/Home/Rectangle_33.webp") ===
                              -1
                            ) {
                              target.src = "/Home/Rectangle_33.webp";
                            }
                          }}
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-start overflow-hidden">
                        <h3
                          className="font-medium text-[#3A6EA5]"
                          style={{
                            fontSize: "clamp(14px, 1.667vw, 24px)",
                            lineHeight: 1.2,
                            marginTop: "clamp(8px, 1.25vw, 16px)",
                          }}
                        >
                          {cardTitle}
                        </h3>
                        <p
                          className="text-[#AAAAAA]"
                          style={{
                            fontSize: "clamp(10px, 1.042vw, 16px)",
                            lineHeight: 1.4,
                            marginTop: "clamp(4px, 0.833vw, 10px)",
                          }}
                        >
                          {cardDescription}
                        </p>
                        {categoryLabels.length > 0 && (
                          <div
                            className="mt-3 flex flex-wrap"
                            style={{ gap: "clamp(8px, 1.042vw, 14px)" }}
                          >
                            {categoryLabels.map((label) => (
                              <Tag key={`${post.id}-${label}`} label={label} />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {isOnPortfolioPage &&
          shouldRenderContent &&
          filteredPosts.length > itemsToShow && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleLoadMore}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm bg-white/8 backdrop-blur-md border border-white/20 hover:bg-white/12 transition-shadow duration-150 shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#DE2F04]"
            >
              Load more
              <GoArrowDown size={16} />
            </button>
          </div>
        )}
      </section>
    </>
  );
}

type TagProps = {
  label: string;
};

function Tag({ label }: TagProps) {
  return (
    <span
      className="whitespace-nowrap rounded-full border border-[#858585] text-[#B5B5B5]"
      style={{
        fontSize: "clamp(8px, 0.833vw, 16px)",
        lineHeight: 1.25,
        padding: "clamp(2px, calc(0.436vw - 1.87px), 7px) clamp(8px, calc(1.163vw - 2.33px), 20px)",
      }}
    >
      {label}
    </span>
  );
}
