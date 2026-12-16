import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { supabase } from "../lib/supabaseClient";
import {
  Loader2, ArrowLeft, Calendar, User, CheckCircle, Search,
  ArrowRight, Clock, BookOpen, Sparkles, Zap, ChevronDown
} from "lucide-react";
import { toast } from "sonner";
import { Link, useSearchParams } from "react-router-dom";
import { subscribeToNewsletter } from "@/lib/newsletterSubscription";
import { normalizeBlogCategory } from "@/lib/blogCategories";

// ─────────────────────────────────────────────────────────────────────────────
// BRAND TOKENS (Velnix Locked Color System)
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  black: '#050505',
  graphite: '#111111',
  white: '#FFFFFF',
  lime: '#B6FF00',
  green: '#7DCC00',
  la: (o: number) => `rgba(182,255,0,${o})`,
  wa: (o: number) => `rgba(255,255,255,${o})`,
  ga: (o: number) => `rgba(125,204,0,${o})`,
};

const ease = [0.22, 1, 0.36, 1] as const;

const SkeletonCard: React.FC = () => (
  <div
    className="animate-pulse overflow-hidden flex flex-col rounded-2xl"
    style={{ background: C.black, border: `1px solid ${C.wa(0.08)}` }}
  >
    <div style={{ background: C.wa(0.05) }} className="aspect-video w-full rounded-t-2xl" />
    <div className="p-5 space-y-3 flex-grow flex flex-col justify-between">
      <div className="space-y-3">
        <div className="h-2 w-24 rounded-full" style={{ background: C.wa(0.08) }} />
        <div className="h-4 w-5/6 rounded" style={{ background: C.wa(0.08) }} />
        <div className="h-3 w-full rounded" style={{ background: C.wa(0.05) }} />
        <div className="h-3 w-4/6 rounded" style={{ background: C.wa(0.05) }} />
        <div className="h-3 w-2/3 rounded" style={{ background: C.wa(0.05) }} />
      </div>
      <div className="pt-3 mt-3 border-t border-white/5 flex justify-between">
        <div className="h-2 w-20 rounded" style={{ background: C.wa(0.06) }} />
        <div className="h-2 w-14 rounded" style={{ background: C.wa(0.06) }} />
      </div>
    </div>
  </div>
);

const SkeletonFeatured: React.FC = () => (
  <div
    className="animate-pulse grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8"
    style={{ background: C.graphite, border: `1px solid ${C.wa(0.12)}` }}
  >
    <div className="lg:col-span-6">
      <div style={{ background: C.wa(0.05) }} className="h-64 sm:h-72 rounded" />
    </div>
    <div className="lg:col-span-6 space-y-4">
      <div className="h-2.5 w-28 rounded-full" style={{ background: C.wa(0.08) }} />
      <div className="h-8 w-5/6 rounded" style={{ background: C.wa(0.08) }} />
      <div className="h-4 w-full rounded" style={{ background: C.wa(0.05) }} />
      <div className="h-4 w-5/6 rounded" style={{ background: C.wa(0.05) }} />
      <div className="h-4 w-2/3 rounded" style={{ background: C.wa(0.05) }} />
      <div className="pt-6 mt-6 border-t border-white/10 flex justify-between">
        <div className="h-3 w-40 rounded" style={{ background: C.wa(0.06) }} />
        <div className="h-3 w-32 rounded" style={{ background: C.wa(0.06) }} />
      </div>
    </div>
  </div>
);

const CATEGORIES = [
  { id: "all", label: "All Insights" },
  { id: "custom-ai-engineering", label: "Custom AI Engineering" },
  { id: "intelligent-automation", label: "Intelligent Automation" },
  { id: "agentic-ai-systems", label: "Agentic AI Systems" },
  { id: "conversational-ai-solutions", label: "Conversational AI Solutions" },
  { id: "chatgpt-integration", label: "ChatGPT Integration" },
  { id: "machine-learning", label: "Machine Learning" },
  { id: "machine-deep-learning", label: "Machine & Deep Learning" },
  { id: "computer-vision", label: "Computer Vision" },
  { id: "predictive-modeling", label: "Predictive Modeling" },
  { id: "nlp", label: "NLP" },
  { id: "natural-language-processing", label: "Natural Language Processing Services" },
  { id: "ai-strategy", label: "AI Strategy" },
  { id: "healthcare-in-ai", label: "Healthcare in AI" },
  { id: "fintech-in-ai", label: "Fintech in AI" },
  { id: "education-in-ai", label: "Education in AI" },
  { id: "e-commerce-in-ai", label: "E-Commerce in AI" },
  { id: "food-and-groceries-in-ai", label: "Food & Groceries in AI" },
  { id: "travel-and-tourism-in-ai", label: "Travel & Tourism in AI" },
  { id: "insurance-in-ai", label: "Insurance in AI" },
  { id: "on-demand-in-ai", label: "On-Demand in AI" },
  { id: "digital-product-development", label: "Digital Product Development" },
  { id: "app-development", label: "App Development" },
  { id: "custom-software-engineering", label: "Custom Software Engineering" },
  { id: "big-data-analytics", label: "Big Data Analytics" },
  { id: "devops", label: "DevOps" },
];

interface Blog {
  id: string;
  title: string;
  content: string;
  image_url: string;
  category: string;
  status: "draft" | "published" | "scheduled" | "archived";
  created_at: string | null;
  published_at?: string | null;
  scheduled_at?: string | null;
  author_name?: string;
  tags: { slug: string; name: string }[];
  views?: number;
  faqs?: { q: string; a: string }[];
  meta_title?: string;
  meta_description?: string;
  focus_keyword?: string;
  secondary_keywords?: string;
  slug?: string;
}

const Blogs: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [blogCategories, setBlogCategories] = useState(CATEGORIES);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [sidebarEmail, setSidebarEmail] = useState("");
  const [isSidebarSubmitting, setIsSidebarSubmitting] = useState(false);
  const [isSidebarSubscribed, setIsSidebarSubscribed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const previewId = searchParams.get("preview");
  const viewedArticles = useRef<Set<string>>(new Set());
  const shouldReduce = useReducedMotion();

  const getPublishedDate = (blog: Blog) => blog.published_at || blog.created_at || blog.scheduled_at || "";

  // Scroll Progress Tracker for Article View
  useEffect(() => {
    if (!selectedBlog) return;
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedBlog]);

  // Sync URL with selected blog
  useEffect(() => {
    const articleId = searchParams.get("article");
    if (!articleId) {
      if (selectedBlog) setSelectedBlog(null);
    } else if (blogs.length > 0) {
      const found = blogs.find((b) => b.id === articleId || (b.slug && b.slug === articleId));
      if (found && found.id !== selectedBlog?.id) {
        setSelectedBlog(found);
        window.scrollTo(0, 0);
        if (found.status === "published" || (found.status === "scheduled" && found.scheduled_at && new Date(found.scheduled_at) <= new Date())) {
          incrementViewCount(found.id);
        }
      }
    }
  }, [searchParams, blogs, selectedBlog]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchPublishedBlogs(searchQuery);
    }, 400);
    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, previewId]);

  const fetchPublishedBlogs = async (search = "") => {
    try {
      setLoading(true);
      setFetchError(false);
      const now = new Date().toISOString();
      const getVisibleBlogQuery = (status: "published" | "scheduled") => {
        let query = supabase.from("blogs").select("*").eq("status", status);
        if (status === "scheduled") query = query.lte("scheduled_at", now);
        if (search.trim()) query = query.or(`title.ilike.%${search.trim()}%,content.ilike.%${search.trim()}%`);
        return query;
      };
      const [publishedResult, scheduledResult, categoriesResult, tagsResult] = await Promise.all([
        getVisibleBlogQuery("published").order("published_at", { ascending: false }),
        getVisibleBlogQuery("scheduled").order("scheduled_at", { ascending: false }),
        supabase.from("blog_categories").select("slug, name").order("name"),
        supabase.from("blog_tags").select("slug, name").order("name"),
      ]);

      if (publishedResult.error) throw publishedResult.error;
      if (scheduledResult.error) throw scheduledResult.error;
      if (categoriesResult.error) throw categoriesResult.error;
      if (tagsResult.error) throw tagsResult.error;

      const data = [...(publishedResult.data ?? []), ...(scheduledResult.data ?? [])];

      if (previewId && !data.some((blog) => blog.id === previewId)) {
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError) throw userError;
        const role = user?.app_metadata?.role;
        if (role === "blog_admin" || role === "super_admin" || role === "admin" || role === "editor") {
          const { data: previewBlog, error: previewError } = await supabase
            .from("blogs")
            .select("*")
            .eq("id", previewId)
            .maybeSingle();
          if (previewError) throw previewError;
          if (previewBlog) data.push(previewBlog);
        }
      }

      const blogIds = data.map((blog) => blog.id);
      let tagsByBlog = new Map<string, string[]>();
      const tagNames = new Map((tagsResult.data ?? []).map((tag) => [tag.slug, tag.name]));
      if (blogIds.length) {
        const { data: assignments, error: assignmentsError } = await supabase
          .from("blog_post_tags")
          .select("blog_id, tag_slug")
          .in("blog_id", blogIds);
        if (assignmentsError) throw assignmentsError;
        tagsByBlog = new Map<string, string[]>();
        for (const assignment of assignments ?? []) {
          tagsByBlog.set(assignment.blog_id, [...(tagsByBlog.get(assignment.blog_id) ?? []), assignment.tag_slug]);
        }
      }

      setBlogs(data.map((blog) => ({
        ...blog,
        tags: (tagsByBlog.get(blog.id) ?? []).map((slug) => ({ slug, name: tagNames.get(slug) || slug.replace(/-/g, " ") })),
        author_name: blog.author_name || "Velnix Solutions",
      })));
      setBlogCategories([
        { id: "all", label: "All Insights" },
        ...(categoriesResult.data ?? []).map((category) => ({ id: category.slug, label: category.name })),
      ]);
    } catch (error) {
      console.error("Error fetching published blogs:", error);
      setFetchError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSidebarSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = sidebarEmail.trim();

    if (!email) {
      toast.error('Email is required');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSidebarSubmitting(true);
    try {
      const result = await subscribeToNewsletter(email, 'blogs');
      if (result.alreadySubscribed) {
        toast.success('You’re already subscribed!', { style: { background: C.lime, color: C.black } });
        setSidebarEmail('');
        return;
      }

      toast.success('Subscribed successfully!', { style: { background: C.lime, color: C.black } });
      setSidebarEmail('');
      setIsSidebarSubscribed(true);
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : 'Could not subscribe right now. Please try again.');
    } finally {
      setIsSidebarSubmitting(false);
    }
  };

  const filteredBlogs = blogs.filter(blog => {
    return activeCategory === "all" || normalizeBlogCategory(blog.category) === activeCategory;
  });

  const gridBlogs = filteredBlogs;

  const incrementViewCount = async (blogId: string) => {
    if (viewedArticles.current.has(blogId)) return;
    viewedArticles.current.add(blogId);

    setBlogs(prev => prev.map(b => b.id === blogId ? { ...b, views: (b.views || 0) + 1 } : b));
    setSelectedBlog(prev => prev?.id === blogId ? { ...prev, views: (prev.views || 0) + 1 } : prev);

    try {
      const { error: rpcError } = await supabase.rpc('increment_blog_view', { blog_id: blogId });
      if (rpcError) throw rpcError;
    } catch (err) {
      console.warn("Could not increment view count:", err);
    }
  };

  const estimateReadingTime = (content: string) => {
    const words = content.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / 200);
    return `${minutes} min read`;
  };

  const getExcerpt = (content: string, length = 180) => content
    .replace(/```[\s\S]*?```/g, '')
    .replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/[#>*_`[\]()]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, length)
    .concat(content.length > length ? '...' : '');

  const getBlogImageUrl = (blog: Blog) => blog.image_url;

  const renderContent = (content: string) => {
    const renderInline = (text: string, baseKey: string): React.ReactNode[] => {
      const segments = text.split(/(```[\s\S]*?```|`[^`]+`)/g);
      return segments.map((seg, si) => {
        if (seg.startsWith('```') && seg.endsWith('```')) {
          const code = seg.slice(3, -3).replace(/^\n/, '');
          return (
            <pre key={`${baseKey}-cb-${si}`} className="bg-[#111111] text-white/95 text-sm sm:text-[0.95rem] rounded-xl p-5 sm:p-6 my-6 sm:my-8 overflow-x-auto font-mono leading-[1.75]">
              <code>{code}</code>
            </pre>
          );
        }
        if (seg.startsWith('`') && seg.endsWith('`') && seg.length > 2) {
          return (
            <code key={`${baseKey}-ic-${si}`} className="bg-[#B6FF00]/12 text-[#B6FF00] px-2 py-0.5 text-[0.85rem] sm:text-sm font-mono font-bold rounded border border-[#B6FF00]/20">
              {seg.slice(1, -1)}
            </code>
          );
        }
        return seg.split(/(\*\*[\s\S]*?\*\*|\*[\s\S]*?\*|\[.*?\]\(.*?\))/g).map((sub, i) => {
          if (sub.startsWith('**') && sub.endsWith('**'))
            return <strong key={`${baseKey}-${si}-b${i}`} className="font-bold text-white">{sub.slice(2, -2)}</strong>;
          if (sub.startsWith('*') && sub.endsWith('*') && sub.length > 2)
            return <em key={`${baseKey}-${si}-em${i}`} className="italic text-white/92">{sub.slice(1, -1)}</em>;
          const lm = sub.match(/\[(.*?)\]\((.*?)\)/);
          if (lm)
            return <a key={`${baseKey}-${si}-lk${i}`} href={lm[2]} target="_blank" rel="noopener noreferrer" className="text-[#B6FF00] hover:underline font-bold decoration-[#B6FF00]/40 underline-offset-2">{lm[1]}</a>;
          return <React.Fragment key={`${baseKey}-${si}-t${i}`}>{sub}</React.Fragment>;
        });
      });
    };

    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (line.trimStart().startsWith('```')) {
        const lang = line.replace(/^```/, '').trim();
        const codeLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].trimStart().startsWith('```')) {
          codeLines.push(lines[i]);
          i++;
        }
        elements.push(
          <div key={`code-${i}`} className="my-6 sm:my-8 rounded-xl overflow-hidden shadow-2xl">
            {lang && (
              <div className="bg-[#0d0d0d] px-4 sm:px-5 py-2.5 flex items-center justify-between">
                <span className="text-[11px] font-extrabold text-[#B6FF00] uppercase tracking-[0.18em]">{lang}</span>
              </div>
            )}
            <pre className="bg-[#070707] text-white/95 text-sm sm:text-[0.95rem] p-5 sm:p-6 overflow-x-auto font-mono leading-[1.75]">
              <code>{codeLines.join('\n')}</code>
            </pre>
          </div>
        );
        i++;
        continue;
      }

      const imgMatch = line.trim().match(/^!\[(.*?)\]\((.*?)\)$/);
      if (imgMatch) {
        elements.push(
          <div key={`img-${i}`} className="my-8 sm:my-10">
            <div className="overflow-hidden bg-[#111111] rounded-xl shadow-xl">
              <img
                src={imgMatch[2]}
                alt={imgMatch[1]}
                className="w-full h-auto max-h-[480px] object-cover"
              />
              {imgMatch[1] && (
                <div className="bg-[#0f0f0f] text-white/85 text-xs sm:text-sm px-4 sm:px-5 py-2.5 italic leading-relaxed">
                  {imgMatch[1]}
                </div>
              )}
            </div>
          </div>
        );
        i++;
        continue;
      }

      if (line.startsWith('> ')) {
        const bqLines: string[] = [];
        while (i < lines.length && lines[i].startsWith('> ')) {
          bqLines.push(lines[i].slice(2));
          i++;
        }
        elements.push(
          <blockquote key={`bq-${i}`} className="bg-gradient-to-r from-[#141414] to-[#0d0d0d] px-6 sm:px-8 py-5 sm:py-6 my-6 sm:my-8 rounded-xl shadow-lg">
            {bqLines.map((bl, bi) => (
              <p key={bi} className="text-lg italic leading-8 text-white/55">
                {renderInline(bl, `bq-${i}-${bi}`)}
              </p>
            ))}
          </blockquote>
        );
        continue;
      }

      const headerMatch = line.match(/^(#{1,6})\s+(.+)$/);
      if (headerMatch) {
        const mdLevel = headerMatch[1].length;
        const text = headerMatch[2];
        const id = text.toLowerCase().replace(/\s+/g, '-');
        const semanticLevel = Math.min(mdLevel + 1, 6);
        const headingClasses: Record<number, string> = {
          2: 'mt-10 mb-4 scroll-mt-32 text-4xl font-black leading-tight tracking-[-0.04em] sm:mt-12 sm:text-5xl',
          3: 'mt-8 mb-3 scroll-mt-32 text-xl font-bold leading-tight',
          4: 'mt-6 mb-3 scroll-mt-32 text-lg font-bold leading-tight',
          5: 'mt-5 mb-2.5 scroll-mt-32 text-lg font-bold leading-tight',
          6: 'mt-4 mb-2 scroll-mt-32 text-sm font-bold uppercase tracking-[0.2em] text-white/95',
        };
        const Tag = `h${semanticLevel}` as keyof JSX.IntrinsicElements;
        elements.push(
          <Tag key={`h-${i}`} id={id} className={headingClasses[semanticLevel] || headingClasses[4]}>
            {text}
          </Tag>
        );
        i++;
        continue;
      }

      if (/^---+$/.test(line.trim())) {
        elements.push(
          <div key={`hr-${i}`} className="my-10 sm:my-12" />
        );
        i++;
        continue;
      }

      if (/^(\s*[-*+])\s/.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^(\s*[-*+])\s/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*[-*+]\s/, ''));
          i++;
        }
        elements.push(
          <ul key={`ul-${i}`} className="my-5 sm:my-6 space-y-3 pl-3">
            {items.map((item, li) => (
              <li key={li} className="flex items-start gap-3.5 leading-7 text-white/55">
                <span className="shrink-0 mt-[0.55rem] w-2.5 h-2.5 rounded-full bg-[#B6FF00] shadow-[0_0_0_3px_rgba(182,255,0,0.12)]" />
                <span>{renderInline(item, `ul-${i}-${li}`)}</span>
              </li>
            ))}
          </ul>
        );
        continue;
      }

      if (/^\d+\.\s/.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
          items.push(lines[i].replace(/^\d+\.\s/, ''));
          i++;
        }
        elements.push(
          <ol key={`ol-${i}`} className="my-5 sm:my-6 space-y-3 pl-3">
            {items.map((item, li) => (
              <li key={li} className="flex items-start gap-3.5 leading-7 text-white/55">
                <span className="min-w-[2rem] shrink-0 rounded-lg border border-[#B6FF00]/30 bg-gradient-to-br from-[#B6FF00] to-[#7DCC00] px-2.5 py-1 text-center text-xs font-bold text-black sm:text-sm">
                  {li + 1}
                </span>
                <span>{renderInline(item, `ol-${i}-${li}`)}</span>
              </li>
            ))}
          </ol>
        );
        continue;
      }

      if (line.trim() === '') {
        i++;
        continue;
      }

      elements.push(
        <p key={`p-${i}`} className="mb-5 leading-7 text-white/55 sm:mb-6">
          {renderInline(line, `p-${i}`)}
        </p>
      );
      i++;
    }

    return elements;
  };

  useEffect(() => {
    if (selectedBlog) {
      document.title = `${selectedBlog.meta_title || selectedBlog.title} | Velnix Insights`;
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', selectedBlog.meta_description || selectedBlog.content.slice(0, 160));
    } else {
      document.title = "Velnix Insights — Strategic Business & AI Intelligence";
    }
  }, [selectedBlog]);

  // ───────────────────────────────────────────────────────────────────────────
  // VIEW: SINGLE ARTICLE READER
  // ───────────────────────────────────────────────────────────────────────────
  if (selectedBlog) {
    const isPreview = selectedBlog.status !== "published" &&
      !(selectedBlog.status === "scheduled" && selectedBlog.scheduled_at && new Date(selectedBlog.scheduled_at) <= new Date());
    const recentBlogs = blogs
      .filter(b => b.id !== selectedBlog.id)
      .sort((a, b) => new Date(getPublishedDate(b) || 0).getTime() - new Date(getPublishedDate(a) || 0).getTime())
      .slice(0, 4);

    const relatedBlogs = blogs
      .filter(b => b.id !== selectedBlog.id)
      .sort((a, b) => {
        const selectedCategory = normalizeBlogCategory(selectedBlog.category);
        const aMatch = normalizeBlogCategory(a.category) === selectedCategory ? 1 : 0;
        const bMatch = normalizeBlogCategory(b.category) === selectedCategory ? 1 : 0;
        if (bMatch !== aMatch) return bMatch - aMatch;
        return new Date(getPublishedDate(b) || 0).getTime() - new Date(getPublishedDate(a) || 0).getTime();
      })
      .slice(0, 4);

    return (
      <div
        className="relative flex min-h-screen flex-col overflow-x-clip font-display antialiased"
        style={{
          background: 'radial-gradient(ellipse 52% 74% at 4% 44%, rgba(125,204,0,0.22) 0%, rgba(125,204,0,0.07) 40%, transparent 76%), radial-gradient(ellipse 46% 60% at 94% 84%, rgba(182,255,0,0.12) 0%, rgba(125,204,0,0.035) 42%, transparent 76%), #050505',
          color: C.white,
        }}
      >
        {/* ── FOOTER-STYLE AMBIENT BACKGROUND GLOWS ── */}
        <div className="pointer-events-none select-none absolute inset-0" aria-hidden="true">
          <div style={{ position: 'absolute', top: -120, left: -100, width: 500, height: 500, background: `radial-gradient(circle, ${C.la(0.1)} 0%, ${C.ga(0.035)} 40%, transparent 72%)`, filter: 'blur(48px)' }} />
          <div style={{ position: 'absolute', bottom: -80, right: -60, width: 400, height: 400, background: `radial-gradient(circle, ${C.ga(0.12)} 0%, ${C.ga(0.04)} 42%, transparent 74%)`, filter: 'blur(58px)' }} />
        </div>

        <Navbar isDark={true} />

        <main className="flex-grow relative z-10 pt-28 pb-20 sm:pt-36 sm:pb-28">
          <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-16 2xl:px-20">

            <nav aria-label="Breadcrumb" className="mb-6 overflow-hidden">
              <ol className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                <li>
                  <Link to="/" className="transition-colors hover:text-white/75 hover:underline focus-visible:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6FF00]">
                    Home
                  </Link>
                </li>
                <li className="flex min-w-0 items-center gap-3">
                  <span aria-hidden="true">/</span>
                  <Link to="/blogs" className="shrink-0 transition-colors hover:text-white/75 hover:underline focus-visible:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6FF00]">
                    Blog
                  </Link>
                </li>
                <li className="flex min-w-0 items-center gap-3 text-white/75">
                  <span aria-hidden="true">/</span>
                  <span aria-current="page" className="truncate" title={selectedBlog.title}>
                    {selectedBlog.title}
                  </span>
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">

              <article className="overflow-hidden rounded-3xl border border-white/[0.08] lg:col-span-8" style={{ background: C.black }}>
                {isPreview && (
                  <div role="status" className="border-b border-amber-300/25 bg-amber-300/10 px-6 py-3 text-sm font-semibold text-amber-100 sm:px-10">
                    Preview — this article is not currently published.
                  </div>
                )}
                <header>
                  <div className="px-6 pb-8 pt-8 sm:px-10 sm:pb-10 sm:pt-12 lg:px-12 lg:pb-12">
                    <h1 className="mb-6 w-full max-w-5xl text-[clamp(1.75rem,3.2vw,2.5rem)] font-black leading-[1.05] tracking-[-0.045em]">
                      {selectedBlog.title}
                    </h1>

                    <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold uppercase tracking-[0.14em] sm:text-sm" style={{ color: 'rgba(255,255,255,0.48)' }}>
                      <div className="flex items-center gap-2">
                        <Calendar size={14} color={C.lime} />
                        <span>{getPublishedDate(selectedBlog) ? new Date(getPublishedDate(selectedBlog)).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : "Date unavailable"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={14} color={C.lime} />
                        <span>{estimateReadingTime(selectedBlog.content)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <User size={14} color={C.lime} />
                        <span>{selectedBlog.author_name || "Velnix Solutions"}</span>
                      </div>
                    </div>
                    {selectedBlog.tags.length > 0 && (
                      <ul aria-label="Article tags" className="mb-5 flex flex-wrap gap-2">
                        {selectedBlog.tags.map((tag) => (
                          <li key={tag.slug} className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/55">
                            {tag.name}
                          </li>
                        ))}
                      </ul>
                    )}

                    {selectedBlog.meta_description && (
                      <p className="max-w-5xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">
                        {selectedBlog.meta_description}
                      </p>
                    )}
                  </div>

                  {getBlogImageUrl(selectedBlog) && (
                    <div className="border-t border-white/[0.08]">
                      <img
                        src={getBlogImageUrl(selectedBlog)}
                        alt={selectedBlog.title}
                        className="block h-auto max-h-[560px] w-full object-cover"
                      />
                    </div>
                  )}
                </header>

                <div className="px-6 py-8 sm:px-10 lg:px-12">
                  {/* Article Content */}
                  <div className="prose prose-invert max-w-none mb-16">
                    {renderContent(selectedBlog.content)}
                  </div>

                  {relatedBlogs.length > 0 && (
                    <section className="border-t border-white/[0.08] pt-8" aria-labelledby="related-articles-heading">
                      <h2 id="related-articles-heading" className="mb-5 text-2xl font-bold text-white">
                        Related articles
                      </h2>
                      <ul className="space-y-4">
                        {relatedBlogs.map((post) => (
                          <li key={post.id}>
                            <Link
                              to={`/blogs?article=${encodeURIComponent(post.id)}`}
                              className="block rounded-sm text-lg leading-7 text-[#B6FF00] transition-colors hover:text-[#7DCC00] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6FF00]"
                            >
                              {post.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>
              </article>

              {/* RIGHT SIDEBAR */}
              <aside className="blog-detail-sidebar lg:col-span-4 flex flex-col gap-10">

                {/* Newsletter Box */}
                <div
                  className="shrink-0 p-6 sm:p-7 rounded-2xl relative overflow-hidden"
                  style={{ background: C.black, border: `1px solid ${C.wa(0.08)}` }}
                >
                  <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full blur-[80px]" style={{ background: C.la(0.1) }} aria-hidden="true" />

                  <div className="relative z-10">
                    <div className="mb-4 text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: C.lime }}>
                      Talk to Velnix
                    </div>
                    <h3 className="mb-3 text-lg font-bold leading-tight text-white">
                      Let's build something <span className="text-[#B6FF00]">together</span>
                    </h3>
                    <p className="mb-5 text-sm leading-6 text-white/55">
                      Have a question about AI, product development, or your next project? Start a conversation with our team.
                    </p>

                    {isSidebarSubscribed ? (
                      <div className="p-4 rounded-xl bg-[#B6FF00]/10 border border-[#B6FF00]/30 text-sm text-[#B6FF00] font-bold flex items-center gap-2.5">
                        <CheckCircle size={18} />
                        <span>
                          Subscribed! You will receive our latest updates.
                        </span>
                      </div>
                    ) : (
                      <form onSubmit={handleSidebarSubscribe} className="space-y-3.5">
                        <input
                          type="email"
                          name="email"
                          autoComplete="email"
                          inputMode="email"
                          autoCapitalize="none"
                          autoCorrect="off"
                          spellCheck={false}
                          enterKeyHint="send"
                          required
                          value={sidebarEmail}
                          onChange={(e) => setSidebarEmail(e.target.value)}
                          placeholder="Your work email"
                          className="w-full h-12 px-4 bg-[#050505] text-white placeholder-white/40 text-sm outline-none rounded-xl transition-all duration-200 focus:border-[#B6FF00]"
                          style={{ border: `1px solid ${C.wa(0.15)}` }}
                        />
                        <button
                          type="submit"
                          disabled={isSidebarSubmitting}
                          className="h-12 w-full rounded-xl text-sm font-bold text-black transition-all duration-200 hover:shadow-[0_6px_20px_rgba(182,255,0,0.3)] active:scale-[0.98]"
                          style={{ background: C.lime }}
                        >
                          {isSidebarSubmitting ? (
                            <span className="flex items-center justify-center gap-2">
                              <Loader2 size={16} className="animate-spin" /> Processing...
                            </span>
                          ) : (
                            <span className="flex items-center justify-center gap-2">
                              Subscribe <ArrowRight size={16} />
                            </span>
                          )}
                        </button>
                      </form>
                    )}
                  </div>
                </div>

                {/* Latest Posts Sidebar */}
                <div
                  className="shrink-0 p-5 sm:p-6 rounded-2xl relative overflow-hidden"
                  style={{ background: C.black, border: `1px solid ${C.wa(0.08)}` }}
                >
                  <div className="pointer-events-none absolute -top-16 -right-16 h-32 w-32 rounded-full blur-[70px]" style={{ background: C.la(0.08) }} aria-hidden="true" />

                  <div className="relative z-10">
                    <div className="mb-5 text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: C.lime }}>
                      Latest Posts
                    </div>

                    <div className="flex flex-col">
                      {recentBlogs.map((post, idx) => (
                        <div
                          key={post.id}
                          className={`group cursor-pointer transition-all duration-300 ${idx > 0 ? 'pt-4 mt-4' : ''}`}
                          style={idx > 0 ? { borderTop: `1px solid ${C.wa(0.08)}` } : {}}
                          onClick={() => {
                            setSelectedBlog(post);
                            setSearchParams({ article: post.id });
                            window.scrollTo(0, 0);
                            incrementViewCount(post.id);
                          }}
                        >
                          <div className="flex items-start gap-3.5">
                            <div className="shrink-0 w-14 h-14 sm:w-16 sm:h-16 overflow-hidden rounded-xl bg-[#050505]">
                              {getBlogImageUrl(post) ? (
                                <img
                                  src={getBlogImageUrl(post)}
                                  alt={post.title}
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                              ) : (
                                <div className="flex h-full items-center justify-center text-[9px] font-bold uppercase tracking-widest text-white/20 p-1 text-center">
                                  Velnix
                                </div>
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/40">
                                <Calendar size={14} color={C.lime} />
                                <span>{getPublishedDate(post) ? new Date(getPublishedDate(post)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : "Date unavailable"}</span>
                              </div>
                              <h4 className="line-clamp-3 text-lg font-bold leading-tight text-white transition-colors duration-200 group-hover:text-[#B6FF00]">
                                {post.title}
                              </h4>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </aside>

            </div>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  // ───────────────────────────────────────────────────────────────────────────
  // VIEW: INSIGHTS HOMEPAGE
  // ───────────────────────────────────────────────────────────────────────────
  return (
    <div
      className="relative flex min-h-screen flex-col overflow-hidden font-display antialiased"
      style={{
        background: 'radial-gradient(ellipse 52% 74% at 4% 44%, rgba(125,204,0,0.22) 0%, rgba(125,204,0,0.07) 40%, transparent 76%), radial-gradient(ellipse 46% 60% at 94% 84%, rgba(182,255,0,0.12) 0%, rgba(125,204,0,0.035) 42%, transparent 76%), #050505',
        color: C.white,
      }}
    >
      <Navbar />

      {/* ── FOOTER-STYLE AMBIENT BACKGROUND GLOWS ── */}
      <div className="pointer-events-none select-none absolute inset-0" aria-hidden="true">
        <div style={{ position: 'absolute', top: -120, left: -100, width: 500, height: 500, background: `radial-gradient(circle, ${C.la(0.1)} 0%, ${C.ga(0.035)} 40%, transparent 72%)`, filter: 'blur(48px)' }} />
        <div style={{ position: 'absolute', bottom: -80, right: -60, width: 400, height: 400, background: `radial-gradient(circle, ${C.ga(0.12)} 0%, ${C.ga(0.04)} 42%, transparent 74%)`, filter: 'blur(58px)' }} />
      </div>

      <main className="flex-grow relative z-10 pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-16 2xl:px-20">

          {/* ══════════════════════════════════════════════════════
              HERO HEADER
          ══════════════════════════════════════════════════════ */}
          <div className="relative mb-10 w-full pb-8 before:absolute before:bottom-0 before:left-1/2 before:w-screen before:-translate-x-1/2 before:border-t before:border-white/10 before:content-[''] sm:mb-12 sm:pb-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
              <div className="w-full lg:max-w-4xl">
                <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  <Link to="/" className="transition-colors hover:text-white/75 hover:underline focus-visible:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6FF00]">
                    Home
                  </Link>
                  <span aria-hidden="true">/</span>
                  <Link to="/blogs" aria-current="page" className="font-bold text-white/75">
                    Blogs
                  </Link>
                </nav>
                <div className="mb-7 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: C.lime }}>
                  <span className="h-px w-8" style={{ background: C.lime }} /> Insights
                </div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  className="mb-6 max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-black leading-[1.02] tracking-[-0.045em]"
                >
                  Stay up to date with our {' '}<span style={{ color: C.lime }}>latest posts.</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="max-w-xl text-lg leading-8 sm:text-xl"
                  style={{ color: C.wa(0.64) }}
                >
                  Explore expert insights, industry trends, and practical perspectives on AI, intelligent automation, software engineering, and digital transformation from Velnix Solutions.
                </motion.p>
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              CATEGORY NAVIGATION & SEARCH BAR
          ══════════════════════════════════════════════════════ */}
          <div className="mb-8 flex flex-col items-stretch gap-4 py-4 md:flex-row md:items-center md:justify-between">

            {/* Search Input */}
            <div className="relative w-full md:flex-1">
              <input
                type="text"
                placeholder="Search insights..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12 w-full bg-[#050505] pl-4 pr-10 text-sm text-white outline-none placeholder-white/40 transition-all duration-200 rounded-[6px]"
                style={{ border: `1px solid ${C.wa(0.12)}` }}
                onFocus={(e) => e.target.style.borderColor = C.lime}
                onBlur={(e) => e.target.style.borderColor = C.wa(0.12)}
              />
              <Search size={16} color={C.lime} className="absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>

            {/* Category Dropdown */}
            <div className="w-full md:w-60">
              <div className="relative">
                <button
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={isCategoryOpen}
                  aria-label="Select insight category"
                  className="flex h-12 w-full items-center justify-between px-4 text-left text-sm font-semibold outline-none transition-all duration-200 rounded-[6px]"
                  style={{
                  background: isCategoryOpen ? C.la(0.08) : C.black,
                    border: `1px solid ${isCategoryOpen ? C.lime : C.wa(0.12)}`,
                    color: isCategoryOpen ? C.lime : C.white,
                  }}
                  onClick={() => setIsCategoryOpen(open => !open)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = C.lime;
                    e.currentTarget.style.color = C.lime;
                    e.currentTarget.style.background = C.la(0.08);
                  }}
                  onMouseLeave={(e) => {
                    if (!isCategoryOpen) {
                      e.currentTarget.style.borderColor = C.wa(0.12);
                      e.currentTarget.style.color = C.white;
                      e.currentTarget.style.background = C.black;
                    }
                  }}
                >
                  {blogCategories.find(cat => cat.id === activeCategory)?.label || 'All Insights'}
                  <ChevronDown size={14} color={isCategoryOpen ? C.lime : C.wa(0.6)} className={`transition-transform ${isCategoryOpen ? 'rotate-180' : ''}`} />
                </button>
                {isCategoryOpen && (
                  <div
                    role="listbox"
                    aria-label="Available insight categories"
                    className="absolute left-0 right-0 z-30 mt-2 max-h-[260px] overflow-y-auto overscroll-contain rounded-[6px]"
                    style={{ background: C.black, border: `1px solid ${C.lime}` }}
                  >
                    {blogCategories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        role="option"
                        aria-selected={activeCategory === cat.id}
                        className="block w-full px-4 py-3 text-left text-sm font-semibold transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl"
                        style={{
                          background: activeCategory === cat.id ? C.la(0.12) : C.black,
                          color: activeCategory === cat.id ? C.lime : C.white,
                          borderBottom: `1px solid ${C.wa(0.06)}`,
                        }}
                        onClick={() => {
                          setActiveCategory(cat.id);
                          setIsCategoryOpen(false);
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = C.la(0.08);
                          e.currentTarget.style.color = C.lime;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = activeCategory === cat.id ? C.la(0.12) : C.black;
                          e.currentTarget.style.color = activeCategory === cat.id ? C.lime : C.white;
                        }}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* ══════════════════════════════════════════════════════
              ARTICLE GRID
          ══════════════════════════════════════════════════════ */}
          <div className="px-2 sm:px-4 lg:px-6">
            {loading ? (
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  <SkeletonCard />
                  <SkeletonCard />
                  <SkeletonCard />
                  <SkeletonCard />
                  <SkeletonCard />
                  <SkeletonCard />
                  <SkeletonCard />
                  <SkeletonCard />
                </div>
              </div>
            ) : fetchError ? (
              <div className="border border-white/[0.08] bg-[#050505] px-6 py-16 text-center">
                <p className="text-sm font-semibold text-white">Insights are temporarily unavailable.</p>
                <button type="button" onClick={() => fetchPublishedBlogs(searchQuery)} className="mt-4 text-sm font-bold text-[#B6FF00] hover:underline">
                  Try again
                </button>
              </div>
            ) : gridBlogs.length === 0 ? (
              <div className="text-center py-20 p-8" style={{ background: C.black, border: `1px solid ${C.wa(0.08)}` }}>
                <p className="text-sm leading-6 text-white/55">No strategic insights found matching your criteria.</p>
                <p className="mt-1 text-sm leading-6 text-white/40">Try resetting search or switching categories.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {gridBlogs.map((blog, index) => (
                  <motion.article
                    role="button"
                    tabIndex={0}
                    key={blog.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (index % 8) * 0.06, duration: 0.5 }}
                    className="group cursor-pointer flex flex-col overflow-hidden transition-all duration-300 rounded-xl"
                    style={{
                      background: C.black,
                      border: `1px solid ${C.wa(0.08)}`,
                    }}
                    onClick={() => setSearchParams({ article: blog.id })}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = C.la(0.3);
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = C.wa(0.08);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setSearchParams({ article: blog.id });
                    }}
                  >
                    <div className="flex flex-col flex-grow">
                      {/* Image Thumbnail - Full Bleed */}
                      <div className="overflow-hidden aspect-video w-full bg-[#050505] rounded-t-2xl">
                        {getBlogImageUrl(blog) ? (
                          <img
                            src={getBlogImageUrl(blog)}
                            alt={blog.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xs text-white/20">Velnix Editorial</div>
                        )}
                      </div>

                      <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between">
                        <div>
                          <div className="mb-4 flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.14em]">
                            <span className="rounded-[4px] border border-[#B6FF00]/25 bg-[#B6FF00]/[0.07] px-2 py-1 text-[#B6FF00]">
                              {blogCategories.find(category => category.id === normalizeBlogCategory(blog.category))?.label || normalizeBlogCategory(blog.category)?.replace(/-/g, ' ') || 'Insight'}
                            </span>
                            <span className="flex items-center gap-1.5 whitespace-nowrap text-white/45">
                              <Clock size={14} color={C.lime} />
                              {estimateReadingTime(blog.content)}
                            </span>
                          </div>

                          <h3 className="mb-6 line-clamp-2 text-lg font-bold leading-tight text-white transition-colors group-hover:text-[#B6FF00] flex-grow">
                            {blog.title}
                          </h3>
                        </div>

                        <div className="flex items-center justify-between border-t border-white/10 pt-5">
                          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/45">
                            {getPublishedDate(blog) ? new Date(getPublishedDate(blog)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : "Date unavailable"}
                          </span>
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-[#B6FF00]">
                            Read <ArrowRight size={17} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>

          {/* ══════════════════════════════════════════════════════
              BOTTOM CONVERSATION CTA BANNER
          ══════════════════════════════════════════════════════ */}


        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blogs;
