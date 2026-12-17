import React, { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import type { Session } from "@supabase/supabase-js";
import { Plus, Edit2, Trash2, Image as ImageIcon, Loader2, LogOut, Lock, Bold, Italic, List, ListOrdered, Quote, Link as LinkIcon, Heading1, Heading2, Heading3, Code, Braces, Minus, ChevronDown, CheckCircle, Search, X, Archive, RotateCcw, Copy, CalendarClock, FolderCog, Tag, ChevronLeft, ChevronRight, Users, Mail, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { normalizeBlogCategory } from "@/lib/blogCategories";

const CATEGORIES = [
  { id: "custom-ai-engineering", label: "Custom AI Engineering" },
  { id: "intelligent-automation", label: "Intelligent Automation" },
  { id: "agentic-ai-systems", label: "Agentic AI Systems" },
  { id: "conversational-ai-solutions", label: "Conversational AI Solutions" },
  { id: "chatgpt-integration", label: "ChatGPT Integration" },
  { id: "machine-learning", label: "Machine Learning" },
  { id: "machine-deep-learning", label: "Machine & Deep Learning" },
  { id: "computer-vision", label: "Computer Vision" },
  { id: "predictive-modeling", label: "Predictive Modeling" },
  { id: "nlp", label: "Natural Language Processing" },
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
  { id: "devops", label: "DevOps" }
];

const BRAND = {
  black: "#050505",
  graphite: "#111111",
  graphiteLight: "#181818",
  white: "#FFFFFF",
  lime: "#B6FF00",
  green: "#7DCC00",
};

const ADMIN_STYLES = `
  .blog-admin-page { background: ${BRAND.black} !important; color: ${BRAND.white}; }
  .blog-admin-page { font-family: Inter, Poppins, sans-serif; line-height: 1.5; }
  .blog-admin-page h1, .blog-admin-page h2, .blog-admin-page h3 { font-family: "Space Grotesk", Inter, sans-serif; text-wrap: balance; }
  .blog-admin-page h1 { font-size: clamp(2.25rem, 5vw, 4.5rem); line-height: 1.05; letter-spacing: -0.04em; }
  .blog-admin-page h2 { line-height: 1.12; letter-spacing: -0.035em; }
  .blog-admin-page h3 { line-height: 1.2; letter-spacing: -0.025em; }
  .blog-admin-page p { overflow-wrap: break-word; }
  .blog-admin-page label, .blog-admin-page th { letter-spacing: 0.14em; }
  .blog-admin-page .admin-surface { background: ${BRAND.graphite} !important; border-color: rgba(255,255,255,.1) !important; }
  .blog-admin-page input, .blog-admin-page textarea, .blog-admin-page select { background: ${BRAND.graphite} !important; color: ${BRAND.white} !important; border-color: rgba(255,255,255,.14) !important; }
  .blog-admin-page input::placeholder, .blog-admin-page textarea::placeholder { color: rgba(255,255,255,.38) !important; }
  .blog-admin-page input:focus, .blog-admin-page textarea:focus, .blog-admin-page select:focus { border-color: ${BRAND.lime} !important; outline: 2px solid rgba(182,255,0,.2) !important; outline-offset: 1px; }
  .blog-admin-page button:focus-visible, .blog-admin-page a:focus-visible, .blog-admin-page input:focus-visible, .blog-admin-page textarea:focus-visible, .blog-admin-page select:focus-visible { outline: 2px solid ${BRAND.lime}; outline-offset: 3px; }
  .blog-admin-page .brand-lime { color: ${BRAND.lime} !important; }
  .blog-admin-page .admin-muted { color: rgba(255,255,255,.58) !important; }
  .blog-admin-page .admin-subtle { color: rgba(255,255,255,.4) !important; }
  .blog-admin-page .admin-divider { border-color: rgba(255,255,255,.1) !important; }
  .blog-admin-page .admin-primary { background: ${BRAND.lime} !important; color: ${BRAND.black} !important; }
  .blog-admin-page .admin-primary:hover { background: ${BRAND.green} !important; }
  .blog-admin-page .admin-control { min-height: 44px; border: 1px solid rgba(255,255,255,.14); background: ${BRAND.graphite}; color: ${BRAND.white}; }
  .blog-admin-page .admin-row:hover { background: rgba(182,255,0,.045) !important; }
  .blog-admin-page .admin-status { border: 1px solid rgba(182,255,0,.28); color: ${BRAND.lime}; background: rgba(182,255,0,.08); }
  .blog-admin-page .admin-draft { border: 1px solid rgba(255,255,255,.18); color: rgba(255,255,255,.72); background: rgba(255,255,255,.06); }
  .blog-admin-page label { color: rgba(255,255,255,.72) !important; }
  .blog-admin-page .admin-error { border: 1px solid rgba(255,107,107,.48); background: rgba(255,107,107,.09); color: #FFD5D5; }
  .blog-admin-page .admin-error-icon { border: 1px solid rgba(255,107,107,.55); background: rgba(255,107,107,.12); color: #FF6B6B; }
  .blog-admin-page dialog:modal { overscroll-behavior: contain; }
  .blog-admin-page dialog::backdrop { overflow: hidden; overscroll-behavior: contain; background: rgba(0,0,0,.72); }
  .blog-admin-page [class*="bg-white"], .blog-admin-page [class*="bg-gray-50"] { background: ${BRAND.graphite} !important; }
  .blog-admin-page [class*="bg-gray-900"] { background: ${BRAND.black} !important; }
  .blog-admin-page [class*="text-gray-900"], .blog-admin-page [class*="text-gray-800"] { color: ${BRAND.white} !important; }
  .blog-admin-page [class*="text-gray-700"], .blog-admin-page [class*="text-gray-600"], .blog-admin-page [class*="text-gray-500"], .blog-admin-page [class*="text-gray-400"] { color: rgba(255,255,255,.58) !important; }
  .blog-admin-page [class*="text-[#B6FF00]"], .blog-admin-page [class*="text-[#B6FF00]"] { color: ${BRAND.lime} !important; }
  .blog-admin-page [class*="border-[#B6FF00]"], .blog-admin-page [class*="border-[#B6FF00]"] { border-color: ${BRAND.lime} !important; }
  .blog-admin-page [class*="bg-[#B6FF00]"], .blog-admin-page [class*="bg-[#B6FF00]"] { background: ${BRAND.lime} !important; }
  .blog-admin-page [class*="text-[#FFFFFF]"] { color: ${BRAND.white} !important; }
  .blog-admin-page [class*="bg-[#1e293b]"], .blog-admin-page [class*="bg-[#334155]"], .blog-admin-page [class*="bg-[#475569]"] { background: ${BRAND.graphiteLight} !important; }
  .blog-admin-page [class*="text-green-500"], .blog-admin-page [class*="bg-green-400"] { color: ${BRAND.lime} !important; background: ${BRAND.lime} !important; }
  .blog-admin-page [class*="border-gray"] { border-color: rgba(255,255,255,.12) !important; }
  .blog-admin-page .admin-table-wrap { container-type: inline-size; }
  @container (max-width: 640px) { .blog-admin-page .admin-table { display: block; min-width: 0; } .blog-admin-page .admin-table thead { display: none; } .blog-admin-page .admin-table tbody, .blog-admin-page .admin-table tr { display: block; } .blog-admin-page .admin-table tr { padding: 1rem; border-bottom: 1px solid rgba(255,255,255,.1); } .blog-admin-page .admin-table td, .blog-admin-page .admin-table th[data-label] { display: block; padding: .4rem 0; border: 0; text-align: left; } .blog-admin-page .admin-table [data-label]::before { content: attr(data-label); display: block; margin-bottom: .2rem; color: rgba(255,255,255,.4); font-size: .625rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; } .blog-admin-page .admin-table td:last-child { padding-top: .8rem; } }
  @media print { .blog-admin-page .admin-print-hide { display: none !important; } }
`;

interface Blog {
  id: string;
  title: string;
  content: string;
  image_url: string | null;
  category: string | null;
  status: "draft" | "published" | "scheduled" | "archived";
  created_at: string | null;
  updated_at: string | null;
  author_name: string;
  created_by: string | null;
  scheduled_at: string | null;
  published_at: string | null;
  archived_at: string | null;
  tags: string[];
  faqs?: { q: string; a: string }[];
  meta_title?: string;
  meta_description?: string;
  slug?: string;
  search_intent?: string;
  focus_keyword?: string;
  secondary_keywords?: string;
  views?: number;
}

type BlogRole = "super_admin" | "admin" | "editor";
type BlogCategory = { slug: string; name: string };
type BlogTag = { slug: string; name: string };
type BlogStatus = Blog["status"];
type ContactEmailStatus = "Pending" | "Sent" | "Failed";
type ContactInquiry = {
  inquiry_id: string;
  created_at: string;
  name: string;
  email: string;
  company: string;
  interest: string;
  message: string;
  email_status: ContactEmailStatus;
  provider_message_id: string | null;
  sent_at: string | null;
  error_details: string | null;
  attempts: number;
  updated_at: string;
};

const getBlogRole = (role: unknown): BlogRole | null => {
  if (role === "blog_admin") return "admin";
  if (role === "super_admin" || role === "admin" || role === "editor") return role;
  return null;
};

const toDateTimeLocal = (value: string | null | undefined) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
};

const Summary = ({ label, value }: { label: string; value: number }) => (
  <div className="admin-surface border px-5 py-4">
    <p className="admin-subtle text-[0.6875rem] font-bold uppercase tracking-[0.18em]">{label}</p>
    <p className="mt-2 font-display text-2xl font-black text-white">{value}</p>
  </div>
);

const CategoryPicker = ({
  value,
  onChange,
  categories,
  includeAll = false,
}: {
  value: string;
  onChange: (value: string) => void;
  categories: BlogCategory[];
  includeAll?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const categoryOptions = categories.length
    ? categories.map((category) => ({ id: category.slug, label: category.name }))
    : CATEGORIES;
  const options = includeAll
    ? [{ id: "all", label: "All categories" }, ...categoryOptions]
    : categoryOptions;
  const selected = options.find((category) => category.id === value) || { id: value, label: value || "Select category" };

  return (
    <div className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="admin-control flex w-full items-center justify-between px-3 text-left text-sm font-semibold"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="truncate">{selected.label}</span>
        <ChevronDown size={16} className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div role="listbox" className="absolute left-0 right-0 top-full z-40 mt-1 max-h-[220px] overflow-y-auto overscroll-contain border border-white/20 bg-[#111111] shadow-2xl">
          {options.map((category) => (
            <button
              key={category.id}
              type="button"
              role="option"
              aria-selected={category.id === value}
              className={`block w-full border-b border-white/10 px-3 py-3 text-left text-sm transition-colors hover:bg-[#B6FF00]/15 ${category.id === value ? "text-[#B6FF00]" : "text-white"}`}
              onClick={() => {
                onChange(category.id);
                setIsOpen(false);
              }}
            >
              {category.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const normalizeSlug = (value: string) => value
  .toLowerCase()
  .trim()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, '')
  .slice(0, 80)
  .replace(/-+$/g, "");

const suggestSlug = (title: string) => normalizeSlug(title);

type PasswordFlow = "sign-in" | "request-reset" | "reset-sent" | "reset-expired" | "update-password" | "reset-complete";

const BlogAdmin: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | BlogStatus>("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest" | "title">("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [categories, setCategories] = useState<BlogCategory[]>(CATEGORIES.map(({ id, label }) => ({ slug: id, name: label })));
  const [tags, setTags] = useState<BlogTag[]>([]);
  const [loading, setLoading] = useState(true);
  const [blogError, setBlogError] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Partial<Blog> | null>(null);
  const [isTaxonomyOpen, setIsTaxonomyOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newTagName, setNewTagName] = useState("");
  const [categoryNameEdits, setCategoryNameEdits] = useState<Record<string, string>>({});
  const [tagNameEdits, setTagNameEdits] = useState<Record<string, string>>({});
  const [isAccountCreationOpen, setIsAccountCreationOpen] = useState(false);
  const [isContactInquiriesOpen, setIsContactInquiriesOpen] = useState(false);
  const [contactInquiries, setContactInquiries] = useState<ContactInquiry[]>([]);
  const [contactInquiriesLoading, setContactInquiriesLoading] = useState(false);
  const [userRole, setUserRole] = useState<BlogRole | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingContentImage, setUploadingContentImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Blog | null>(null);
  const [keywordInput, setKeywordInput] = useState("");
  const [focusKeywordInput, setFocusKeywordInput] = useState("");
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const slugRef = useRef<HTMLInputElement>(null);
  const deleteDialogRef = useRef<HTMLDialogElement>(null);
  const pendingStoragePaths = useRef(new Set<string>());
  const authCheckSequence = useRef(0);
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [googleAuthError, setGoogleAuthError] = useState("");
  const [passwordFlow, setPasswordFlow] = useState<PasswordFlow>("sign-in");
  const [passwordResetError, setPasswordResetError] = useState("");
  const [passwordResetStatus, setPasswordResetStatus] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [recoverySessionMissing, setRecoverySessionMissing] = useState(false);
  const [newAccountEmail, setNewAccountEmail] = useState("");
  const [newAccountPassword, setNewAccountPassword] = useState("");
  const [creatingAccount, setCreatingAccount] = useState(false);
  const [accountCreationError, setAccountCreationError] = useState("");

  const insertMarkdown = (pre: string, post: string = "") => {
    const textarea = textAreaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const content = editingBlog?.content || "";
    const selection = content.substring(start, end);

    const newContent =
      content.substring(0, start) +
      pre + selection + post +
      content.substring(end);

    setEditingBlog(prev => ({ ...prev, content: newContent }));

    // Focus back and set cursor
    setTimeout(() => {
      textarea.focus();
      const newCursorPos = start + pre.length + selection.length + post.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  const filteredBlogs = blogs.filter((blog) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery = !query ||
      blog.title.toLowerCase().includes(query) ||
      blog.content.toLowerCase().includes(query) ||
      (blog.category || "").toLowerCase().includes(query) ||
      blog.author_name.toLowerCase().includes(query) ||
      (blog.slug || "").toLowerCase().includes(query);
    const matchesStatus = statusFilter === "all" || blog.status === statusFilter;
    const matchesCategory = categoryFilter === "all" || normalizeBlogCategory(blog.category) === categoryFilter;
    const createdAt = blog.created_at ? new Date(blog.created_at).getTime() : 0;
    const matchesFrom = !dateFrom || createdAt >= new Date(`${dateFrom}T00:00:00`).getTime();
    const matchesTo = !dateTo || createdAt <= new Date(`${dateTo}T23:59:59.999`).getTime();
    return matchesQuery && matchesStatus && matchesCategory && matchesFrom && matchesTo;
  });

  const sortedBlogs = [...filteredBlogs].sort((a, b) => {
    if (sortOrder === "title") return a.title.localeCompare(b.title);
    const aDate = new Date(a.updated_at || a.created_at || 0).getTime();
    const bDate = new Date(b.updated_at || b.created_at || 0).getTime();
    return sortOrder === "oldest" ? aDate - bDate : bDate - aDate;
  });
  const pageCount = Math.max(1, Math.ceil(sortedBlogs.length / pageSize));
  const paginatedBlogs = sortedBlogs.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter, categoryFilter, dateFrom, dateTo, sortOrder]);

  useEffect(() => {
    if (currentPage > pageCount) setCurrentPage(pageCount);
  }, [currentPage, pageCount]);

  const fetchBlogs = useCallback(async () => {
    try {
      setLoading(true);
      setBlogError(null);
      const fetchAllBlogs = async () => {
        const rows: Blog[] = [];
        for (let from = 0; ; from += 500) {
          const { data, error } = await supabase
            .from("blogs")
            .select("*", { count: "exact" })
            .order("updated_at", { ascending: false })
            .range(from, from + 499);
          if (error) throw error;
          rows.push(...(data ?? []));
          if ((data ?? []).length < 500) break;
        }
        return rows;
      };
      const fetchAllTagAssignments = async () => {
        const rows: Array<{ blog_id: string; tag_slug: string }> = [];
        for (let from = 0; ; from += 500) {
          const { data, error } = await supabase
            .from("blog_post_tags")
            .select("blog_id, tag_slug")
            .range(from, from + 499);
          if (error) throw error;
          rows.push(...(data ?? []));
          if ((data ?? []).length < 500) break;
        }
        return rows;
      };
      const [blogRows, categoriesResult, tagsResult, assignments] = await Promise.all([
        fetchAllBlogs(),
        supabase.from("blog_categories").select("slug, name").order("name"),
        supabase.from("blog_tags").select("slug, name").order("name"),
        fetchAllTagAssignments(),
      ]);

      if (categoriesResult.error) throw categoriesResult.error;
      if (tagsResult.error) throw tagsResult.error;

      const tagsByBlog = new Map<string, string[]>();
      for (const assignment of assignments) {
        const attached = tagsByBlog.get(assignment.blog_id) ?? [];
        attached.push(assignment.tag_slug);
        tagsByBlog.set(assignment.blog_id, attached);
      }

      setBlogs(blogRows.map((blog) => ({
        ...blog,
        tags: tagsByBlog.get(blog.id) ?? [],
        author_name: blog.author_name || "Velnix Solutions",
      })));
      setCategories(categoriesResult.data ?? []);
      setTags(tagsResult.data ?? []);
    } catch (error) {
      console.error("Error fetching blogs:", error);
      setBlogError("Unable to load posts right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchContactInquiries = useCallback(async () => {
    if (userRole !== "super_admin" && userRole !== "admin") return;
    setContactInquiriesLoading(true);
    try {
      const { data, error } = await supabase.rpc("admin_list_contact_inquiries");
      if (error) throw error;
      setContactInquiries((data ?? []) as ContactInquiry[]);
    } catch (error) {
      console.error("Could not load contact inquiries:", error);
      toast.error("Unable to load contact inquiries.");
    } finally {
      setContactInquiriesLoading(false);
    }
  }, [userRole]);

  useEffect(() => {
    if (isContactInquiriesOpen && (userRole === "super_admin" || userRole === "admin")) {
      void fetchContactInquiries();
    }
  }, [fetchContactInquiries, isContactInquiriesOpen, userRole]);

  const handleRetryContactNotification = async (inquiryId: string) => {
    try {
      const { error } = await supabase.functions.invoke("send-contact-notification", {
        body: { inquiry_id: inquiryId },
      });
      if (error) throw error;
      toast.success("Contact notification retry started.");
      await fetchContactInquiries();
    } catch (error) {
      console.error("Could not retry contact notification:", error);
      toast.error("Unable to retry the contact notification.");
    }
  };

  const handleCreateCategory = async () => {
    const name = newCategoryName.trim();
    const slug = normalizeSlug(name);
    if (!name || !slug) {
      toast.error("Enter a category name using letters or numbers.");
      return;
    }
    try {
      const { data, error } = await supabase
        .from("blog_categories")
        .insert({ slug, name })
        .select("slug, name")
        .single();
      if (error) throw error;
      setCategories((current) => [...current, data].sort((a, b) => a.name.localeCompare(b.name)));
      setNewCategoryName("");
      toast.success("Category created.");
    } catch (error) {
      console.error("Could not create blog category:", error);
      toast.error("Unable to create the category. Check for an existing name or slug.");
    }
  };

  const handleSaveCategory = async (category: BlogCategory) => {
    const name = (categoryNameEdits[category.slug] ?? category.name).trim();
    const slug = normalizeSlug(name);
    if (!name || !slug) {
      toast.error("Enter a category name using letters or numbers.");
      return;
    }
    try {
      const { data, error } = await supabase
        .from("blog_categories")
        .update({ name, slug })
        .eq("slug", category.slug)
        .select("slug, name")
        .maybeSingle();
      if (error) throw error;
      if (!data) throw new Error("Category not found.");
      setCategories((current) => current.map((item) => item.slug === category.slug ? data : item).sort((a, b) => a.name.localeCompare(b.name)));
      setBlogs((current) => current.map((blog) => blog.category === category.slug ? { ...blog, category: data.slug } : blog));
      setCategoryFilter((current) => current === category.slug ? data.slug : current);
      setEditingBlog((current) => current?.category === category.slug ? { ...current, category: data.slug } : current);
      setCategoryNameEdits((current) => {
        const updated = { ...current };
        delete updated[category.slug];
        return updated;
      });
      toast.success("Category updated.");
    } catch (error) {
      console.error("Could not update blog category:", error);
      toast.error("Unable to update the category. Check for an existing name or slug.");
    }
  };

  const handleDeleteCategory = async (category: BlogCategory) => {
    if (!window.confirm(`Delete "${category.name}"? Posts in this category will become uncategorized.`)) return;
    try {
      const { error } = await supabase.from("blog_categories").delete().eq("slug", category.slug);
      if (error) throw error;
      setCategories((current) => current.filter((item) => item.slug !== category.slug));
      setBlogs((current) => current.map((blog) => blog.category === category.slug ? { ...blog, category: null } : blog));
      setCategoryFilter((current) => current === category.slug ? "all" : current);
      setEditingBlog((current) => current?.category === category.slug ? { ...current, category: null } : current);
      toast.success("Category deleted.");
    } catch (error) {
      console.error("Could not delete blog category:", error);
      toast.error("Unable to delete this category. Please try again.");
    }
  };

  const handleCreateTag = async () => {
    const name = newTagName.trim();
    const slug = normalizeSlug(name);
    if (!name || !slug) {
      toast.error("Enter a tag name using letters or numbers.");
      return;
    }
    try {
      const { data, error } = await supabase
        .from("blog_tags")
        .insert({ slug, name })
        .select("slug, name")
        .single();
      if (error) throw error;
      setTags((current) => [...current, data].sort((a, b) => a.name.localeCompare(b.name)));
      setNewTagName("");
      toast.success("Tag created.");
    } catch (error) {
      console.error("Could not create blog tag:", error);
      toast.error("Unable to create the tag. Check for an existing name or slug.");
    }
  };

  const handleSaveTag = async (tag: BlogTag) => {
    const name = (tagNameEdits[tag.slug] ?? tag.name).trim();
    const slug = normalizeSlug(name);
    if (!name || !slug) {
      toast.error("Enter a tag name using letters or numbers.");
      return;
    }
    try {
      const { data, error } = await supabase
        .from("blog_tags")
        .update({ name, slug })
        .eq("slug", tag.slug)
        .select("slug, name")
        .maybeSingle();
      if (error) throw error;
      if (!data) throw new Error("Tag not found.");
      setTags((current) => current.map((item) => item.slug === tag.slug ? data : item).sort((a, b) => a.name.localeCompare(b.name)));
      setBlogs((current) => current.map((blog) => ({
        ...blog,
        tags: blog.tags.map((item) => item === tag.slug ? data.slug : item),
      })));
      setEditingBlog((current) => current ? { ...current, tags: (current.tags || []).map((item) => item === tag.slug ? data.slug : item) } : current);
      setTagNameEdits((current) => {
        const updated = { ...current };
        delete updated[tag.slug];
        return updated;
      });
      toast.success("Tag updated.");
    } catch (error) {
      console.error("Could not update blog tag:", error);
      toast.error("Unable to update the tag. Check for an existing name or slug.");
    }
  };

  const handleDeleteTag = async (tag: BlogTag) => {
    if (!window.confirm(`Delete "${tag.name}" and remove it from all posts?`)) return;
    try {
      const { error } = await supabase.from("blog_tags").delete().eq("slug", tag.slug);
      if (error) throw error;
      setTags((current) => current.filter((item) => item.slug !== tag.slug));
      setBlogs((current) => current.map((blog) => ({ ...blog, tags: blog.tags.filter((item) => item !== tag.slug) })));
      setEditingBlog((current) => current ? { ...current, tags: (current.tags || []).filter((item) => item !== tag.slug) } : current);
      toast.success("Tag deleted.");
    } catch (error) {
      console.error("Could not delete blog tag:", error);
      toast.error("Unable to delete this tag. Please try again.");
    }
  };

  useEffect(() => {
    if (pendingDelete && deleteDialogRef.current && !deleteDialogRef.current.open) {
      deleteDialogRef.current.showModal();
    }
  }, [pendingDelete]);

  const verifyAdmin = useCallback(async (nextSession: Session) => {
    const checkSequence = ++authCheckSequence.current;
    setAuthLoading(true);
    try {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) throw error;
      if (checkSequence !== authCheckSequence.current) return;

      const role = getBlogRole(user?.app_metadata?.role);
      if (user?.id !== nextSession.user.id) {
        throw new Error("The authenticated account changed during verification.");
      }
      setSession(nextSession);
      setUserRole(role);
      setAuthError("");
      await fetchBlogs();
    } catch (error) {
      if (checkSequence !== authCheckSequence.current) return;
      console.error("Could not verify blog account access:", error);
      setSession(null);
      setUserRole(null);
      setBlogs([]);
      setBlogError(null);
      setAuthError("Unable to verify your account. Please sign in again.");
    } finally {
      if (checkSequence === authCheckSequence.current) {
        setAuthLoading(false);
      }
    }
  }, [fetchBlogs]);

  useEffect(() => {
    let active = true;
    let authTimer: number | undefined;
    const recoveryRequested = new URLSearchParams(window.location.search).get("recovery") === "1";
    const authHashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const authHashError = authHashParams.get("error");
    const authHashErrorCode = authHashParams.get("error_code");

    if (authHashError || authHashErrorCode) {
      setPasswordFlow("reset-expired");
      setPasswordResetError("This reset link is invalid or expired. Request a new reset email.");
      setRecoverySessionMissing(false);
      setAuthLoading(false);

      const cleanUrl = new URL(window.location.href);
      cleanUrl.hash = "";
      window.history.replaceState(window.history.state, "", cleanUrl);
    } else if (recoveryRequested) {
      setPasswordFlow("update-password");
      setRecoverySessionMissing(false);
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!nextSession) {
        authCheckSequence.current += 1;
        setSession(null);
        setUserRole(null);
        setBlogs([]);
        setBlogError(null);
        setAuthLoading(false);
        return;
      }

      if (_event === "PASSWORD_RECOVERY") {
        authCheckSequence.current += 1;
        window.clearTimeout(authTimer);
        setSession(nextSession);
        setUserRole(null);
        setBlogs([]);
        setBlogError(null);
        setAuthError("");
        setPasswordResetError("");
        setRecoverySessionMissing(false);
        setPasswordFlow("update-password");
        setAuthLoading(false);
        return;
      }

      window.clearTimeout(authTimer);
      authTimer = window.setTimeout(() => {
        if (active) void verifyAdmin(nextSession);
      }, 0);
    });

    void (async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (!active) return;
        if (error) throw error;

        if (data.session && recoveryRequested) {
          setSession(data.session);
          setRecoverySessionMissing(false);
          setAuthLoading(false);
        } else if (data.session) {
          await verifyAdmin(data.session);
        } else if (recoveryRequested) {
          setRecoverySessionMissing(true);
          setPasswordResetError("This reset link is invalid or expired. Request a new reset email.");
          setAuthLoading(false);
        } else {
          setAuthLoading(false);
        }
      } catch (error) {
        if (!active) return;
        console.error("Could not load the current auth session:", error);
        setAuthError("Unable to check your sign-in status. Please refresh and try again.");
        setAuthLoading(false);
      }
    })();

    return () => {
      active = false;
      window.clearTimeout(authTimer);
      authCheckSequence.current += 1;
      subscription.unsubscribe();
    };
  }, [verifyAdmin]);

  const handleAuth = async (event: React.FormEvent) => {
    event.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    setGoogleAuthError("");
    setPasswordResetStatus("");

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error || !data.session) {
        if (error) console.error("Blog admin sign-in failed:", error);
        const message = error?.message || "";
        if (/invalid login credentials/i.test(message)) {
          setAuthError("Incorrect email or password. Check your credentials and try again.");
        } else if (/email not confirmed/i.test(message)) {
          setAuthError("Your email address has not been confirmed. Confirm it before signing in.");
        } else if (/rate limit|too many requests/i.test(message)) {
          setAuthError("Too many sign-in attempts. Wait a moment, then try again.");
        } else {
          setAuthError("Unable to sign in. Check your credentials.");
        }
        setAuthLoading(false);
        return;
      }

      await verifyAdmin(data.session);
    } catch (error) {
      console.error("Blog admin sign-in failed:", error);
      setAuthError("Unable to sign in. Please try again.");
      setAuthLoading(false);
    }
  };

  const handleCreateAccount = async (event: React.FormEvent) => {
    event.preventDefault();
    setAccountCreationError("");
    setCreatingAccount(true);

    try {
      const { data: { session: currentSession }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      if (!currentSession) throw new Error("Your session expired. Sign in again.");

      const response = await fetch("/api/create-blog-account", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${currentSession.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: newAccountEmail.trim(),
          password: newAccountPassword,
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(result?.error || "Unable to create this account.");
      }
      if (!result?.account?.email) {
        throw new Error("The account was created, but the response was incomplete.");
      }

      setNewAccountEmail("");
      setNewAccountPassword("");
      toast.success(`Account created for ${result.account.email}.`);
    } catch (error) {
      console.error("Could not create a blog account:", error);
      const message = error instanceof Error ? error.message : "Unable to create this account.";
      setAccountCreationError(message);
    } finally {
      setCreatingAccount(false);
    }
  };

  const handleGoogleAuth = async () => {
    setAuthLoading(true);
    setGoogleAuthError("");
    setPasswordResetStatus("");

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/blog-admin`,
        },
      });

      if (error) throw error;
    } catch (error) {
      console.error("Blog admin Google sign-in failed:", error);
      const message = error instanceof Error ? error.message : "";
      setGoogleAuthError(
        /provider.*not enabled|unsupported provider/i.test(message)
          ? "Google sign-in is disabled. Enable Google under Supabase Authentication → Sign In / Providers."
          : "Unable to start Google sign-in. Please try again."
      );
      setAuthLoading(false);
    }
  };

  const handleRequestPasswordReset = async (event: React.FormEvent) => {
    event.preventDefault();
    setAuthLoading(true);
    setPasswordResetError("");
    setPasswordResetStatus("");

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/blog-admin?recovery=1`,
      });
      if (error) throw error;

      setPasswordResetStatus("If an account exists for that email, a password reset link has been sent.");
      setPasswordFlow("reset-sent");
    } catch (error) {
      console.error("Could not request a blog admin password reset:", error);
      const errorMessage = error instanceof Error ? error.message : "";
      setPasswordResetError(
        /email rate limit exceeded/i.test(errorMessage)
          ? "Supabase has temporarily limited password reset emails. Its built-in email service currently allows about 2 auth emails per hour for the whole project. Wait before retrying, or configure custom SMTP in Supabase Auth settings."
          : "Could not send the reset email. Please try again."
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleUpdatePassword = async (event: React.FormEvent) => {
    event.preventDefault();
    setPasswordResetError("");
    setPasswordResetStatus("");

    if (newPassword !== confirmPassword) {
      setPasswordResetError("The passwords do not match.");
      return;
    }

    setAuthLoading(true);
    try {
      const { data: { session: recoverySession }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      if (!recoverySession) {
        setRecoverySessionMissing(true);
        setPasswordResetError("This reset link is invalid or expired. Request a new reset email.");
        return;
      }

      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;

      setNewPassword("");
      setConfirmPassword("");
      setRecoverySessionMissing(false);
      setPasswordResetStatus("Your password has been updated. Sign in with your new password.");
      setPasswordFlow("reset-complete");

      const cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete("recovery");
      window.history.replaceState(window.history.state, "", cleanUrl);
    } catch (error) {
      console.error("Could not update the blog admin password:", error);
      const errorMessage = error instanceof Error ? error.message : "";
      if (/auth session missing/i.test(errorMessage)) {
        setRecoverySessionMissing(true);
        setPasswordResetError("This reset link is invalid or expired. Request a new reset email.");
      } else {
        setPasswordResetError("Could not update the password. Please try again.");
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleReturnToSignIn = async () => {
    setAuthLoading(true);
    setPasswordResetError("");

    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      setSession(null);
      setUserRole(null);
      setBlogs([]);
      setBlogError(null);
      setAuthError("");
      setPassword("");
      setPasswordFlow("sign-in");
    } catch (error) {
      console.error("Could not finish the password reset sign-out:", error);
      setPasswordResetError("Your password was updated, but we couldn't sign you out. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setSession(null);
      setUserRole(null);
      setBlogs([]);
      setBlogError(null);
      setAuthError("");
    } catch (error) {
      console.error("Could not sign out from blog administration:", error);
      toast.error("Unable to sign out right now. Please try again.");
    }
  };

  const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp", "image/avif"];
  const MAX_IMAGE_SIZE_BYTES = 1024 * 1024;

  const uploadBlogImage = async (file: File, prefix: "cover" | "content") => {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) throw new Error("Your session expired. Sign in again before uploading images.");

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      throw new Error("Use a JPG, PNG, GIF, WebP, or AVIF image.");
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      throw new Error("Images must be 1 MiB or smaller.");
    }

    const fileExt = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const fileName = `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
    const filePath = `${user.id}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("blog-images")
      .upload(filePath, file, {
        contentType: file.type,
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      console.error("Blog image upload failed:", uploadError);
      throw new Error("Image upload failed. Check administrator access and Storage configuration.");
    }

    pendingStoragePaths.current.add(filePath);
    const { data } = supabase.storage.from("blog-images").getPublicUrl(filePath);
    return { publicUrl: data.publicUrl, filePath };
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const file = e.target.files?.[0];
      if (!file) return;

      setUploadingImage(true);
      const { publicUrl } = await uploadBlogImage(file, "cover");
      setEditingBlog(prev => ({ ...prev, image_url: publicUrl }));
      toast.success("Cover image uploaded.");
    } catch (error) {
      console.error("Error uploading image:", error);
      toast.error(error instanceof Error ? error.message : "Image upload failed. Please try again.");
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  const handleContentImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const file = e.target.files?.[0];
      if (!file) return;

      setUploadingContentImage(true);
      const { publicUrl } = await uploadBlogImage(file, "content");
      const markdownImage = `\n![Image description](${publicUrl})\n`;
      setEditingBlog(prev => ({
        ...prev,
        content: (prev?.content || "") + markdownImage,
      }));
      toast.success("Image inserted into content.");
    } catch (error) {
      console.error("Error uploading content image:", error);
      toast.error(error instanceof Error ? error.message : "Image upload failed. Please try again.");
    } finally {
      setUploadingContentImage(false);
      e.target.value = "";
    }
  };

  const extractStoragePaths = (content: string, coverUrl?: string | null): string[] => {
    const paths = new Set<string>();
    const urlRegex = /https?:\/\/[^)\s"']+\/storage\/v1\/object\/public\/blog-images\/([^)\s"']+)/g;

    const addUrlPath = (url: string) => {
      const match = /\/storage\/v1\/object\/public\/blog-images\/([^?#]+)/.exec(url);
      if (!match?.[1]) return;
      try {
        paths.add(decodeURIComponent(match[1]));
      } catch {
        paths.add(match[1]);
      }
    };

    if (coverUrl) addUrlPath(coverUrl);
    for (const match of content.matchAll(urlRegex)) {
      if (match[1]) addUrlPath(match[0]);
    }
    return [...paths];
  };

  const removeStorageFiles = async (filePaths: string[]) => {
    const uniquePaths = [...new Set(filePaths.filter(Boolean))];
    if (uniquePaths.length === 0) return true;

    try {
      const { error } = await supabase.storage.from("blog-images").remove(uniquePaths);
      if (error) throw error;
      uniquePaths.forEach((path) => pendingStoragePaths.current.delete(path));
      return true;
    } catch (error) {
      console.error("Could not remove blog image files:", error);
      return false;
    }
  };

  const removeUnreferencedStorageFiles = async (filePaths: string[]) => {
    const candidates = [...new Set(filePaths.filter(Boolean))];
    if (candidates.length === 0) return true;

    try {
      const { data, error } = await supabase.from("blogs").select("content, image_url");
      if (error) throw error;

      const referencedPaths = new Set(
        (data ?? []).flatMap((blog) => extractStoragePaths(blog.content || "", blog.image_url))
      );
      return removeStorageFiles(candidates.filter((path) => !referencedPaths.has(path)));
    } catch (error) {
      console.error("Could not verify blog image references:", error);
      return false;
    }
  };

  const handleRemoveCoverImage = () => {
    if (!editingBlog?.image_url) return;
    setEditingBlog((previous) => previous ? { ...previous, image_url: null } : null);
    toast.success("Cover removal will be saved with the post.");
  };

  const handleSave = async (status: "draft" | "published" | "scheduled") => {
    if (!editingBlog || saving) return;
    const title = editingBlog.title?.trim() || "";
    const content = editingBlog.content?.trim() || "";
    const slug = normalizeSlug(editingBlog.slug?.trim() || suggestSlug(title));

    if (!title || !content) {
      setValidationError("A title and article content are required.");
      if (!title) titleRef.current?.focus();
      else textAreaRef.current?.focus();
      return;
    }
    if (!slug) {
      setValidationError("Add a title or a valid SEO slug using letters, numbers, and hyphens.");
      slugRef.current?.focus();
      return;
    }

    setValidationError(null);
    setSaving(true);
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        throw new Error("Your admin session has expired. Please sign in again.");
      }

      const scheduledDate = status === "scheduled" && editingBlog.scheduled_at
        ? new Date(editingBlog.scheduled_at)
        : null;
      if (status === "scheduled" && (!scheduledDate || Number.isNaN(scheduledDate.getTime()) || scheduledDate <= new Date())) {
        setValidationError("Choose a future date and time to schedule this post.");
        return;
      }

      if (status === "published" || status === "scheduled") {
        let slugQuery = supabase
          .from("blogs")
          .select("id")
          .eq("slug", slug)
          .in("status", ["published", "scheduled"]);
        if (editingBlog.id) slugQuery = slugQuery.neq("id", editingBlog.id);
        const { data: slugMatches, error: slugError } = await slugQuery;
        if (slugError) throw new Error("Unable to validate this slug. Please try again.");
        if (slugMatches?.length) {
          setValidationError("An active post already uses this slug. Choose another.");
          slugRef.current?.focus();
          return;
        }
      }

      const blogData = {
        title,
        content,
        image_url: editingBlog.image_url || null,
        status,
        category: normalizeBlogCategory(editingBlog.category) || CATEGORIES[0].id,
        author_name: editingBlog.author_name?.trim() || "Velnix Solutions",
        created_by: editingBlog.created_by || user.id,
        scheduled_at: status === "scheduled" && scheduledDate ? scheduledDate.toISOString() : null,
        published_at: status === "scheduled" && scheduledDate
          ? scheduledDate.toISOString()
          : status === "published"
            ? editingBlog.status === "published" ? editingBlog.published_at || new Date().toISOString() : new Date().toISOString()
            : editingBlog.status === "scheduled" ? null : editingBlog.published_at || null,
        archived_at: null,
        faqs: editingBlog.faqs || [],
        meta_title: editingBlog.meta_title?.trim() || title,
        meta_description: editingBlog.meta_description?.trim() || content.slice(0, 160),
        slug,
        search_intent: editingBlog.search_intent || "Informational",
        focus_keyword: editingBlog.focus_keyword || null,
        secondary_keywords: editingBlog.secondary_keywords || null,
      };

      let writeError: { code?: string } | null = null;
      let savedBlogId = editingBlog.id;
      if (editingBlog.id) {
        const { data, error } = await supabase
          .from("blogs")
          .update(blogData)
          .eq("id", editingBlog.id)
          .select("id")
          .maybeSingle();
        writeError = error;
        if (!error && !data) throw new Error("The post could not be updated.");
      } else {
        const { data, error } = await supabase
          .from("blogs")
          .insert([blogData])
          .select("id")
          .single();
        writeError = error;
        savedBlogId = data?.id;
      }
      if (writeError) {
        if (writeError.code === "23505") {
          setValidationError("A published post already uses this slug. Choose another.");
          slugRef.current?.focus();
          return;
        }
        throw new Error("Unable to save this post. Please try again.");
      }
      if (!savedBlogId) throw new Error("Post saved, but its identifier could not be confirmed.");

      const { error: tagsError } = await supabase.rpc("set_blog_post_tags", {
        target_blog_id: savedBlogId,
        tag_slugs: editingBlog.tags || [],
      });
      if (tagsError) {
        await fetchBlogs();
        throw new Error("Post saved, but its tags could not be updated. Reopen the post and try again.");
      }

      const savedPaths = new Set(extractStoragePaths(blogData.content, blogData.image_url));
      const originalBlog = blogs.find((blog) => blog.id === editingBlog.id);
      const oldPaths = originalBlog
        ? extractStoragePaths(originalBlog.content, originalBlog.image_url)
        : [];
      const unusedPendingPaths = [...pendingStoragePaths.current].filter((path) => !savedPaths.has(path));
      savedPaths.forEach((path) => pendingStoragePaths.current.delete(path));
      const stalePaths = oldPaths.filter((path) => !savedPaths.has(path));
      const cleanupSucceeded = await removeUnreferencedStorageFiles([...stalePaths, ...unusedPendingPaths]);

      setIsFormOpen(false);
      setEditingBlog(null);
      setValidationError(null);
      await fetchBlogs();
      toast.success(
        status === "published"
          ? "Post published successfully."
          : status === "scheduled"
            ? "Post scheduled successfully."
            : "Draft saved successfully."
      );
      if (!cleanupSucceeded) {
        toast.error("Post saved, but some old images could not be removed from Storage.");
      }
    } catch (error) {
      console.error("Error saving blog:", error);
      toast.error(error instanceof Error ? error.message : "Unable to save this post. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (blog: Blog) => {
    try {
      setLoading(true);
      const { data: deletedBlog, error: deleteError } = await supabase
        .from("blogs")
        .delete()
        .eq("id", blog.id)
        .select("id")
        .maybeSingle();
      if (deleteError) throw deleteError;
      if (!deletedBlog) {
        throw new Error("The post could not be deleted. Please refresh and try again.");
      }

      setBlogs((current) => current.filter((entry) => entry.id !== blog.id));
      const cleanupSucceeded = await removeUnreferencedStorageFiles(extractStoragePaths(blog.content, blog.image_url));
      if (cleanupSucceeded) {
        toast.success("Post and its images were deleted.");
      } else {
        toast.error("Post deleted, but some images could not be removed from Storage.");
      }
    } catch (error) {
      console.error("Error deleting blog:", error);
      toast.error(error instanceof Error ? error.message : "Could not delete the post. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (blog: Blog, status: BlogStatus) => {
    const now = new Date().toISOString();
    const statusFields = {
      status,
      scheduled_at: null,
      archived_at: status === "archived" ? now : null,
      published_at: status === "published"
        ? blog.status === "published" ? blog.published_at || now : now
        : status === "draft" && blog.status === "scheduled" ? null : blog.published_at,
    };
    try {
      const { data, error } = await supabase
        .from("blogs")
        .update(statusFields)
        .eq("id", blog.id)
        .select("id")
        .maybeSingle();
      if (error) throw error;
      if (!data) throw new Error("The post was not updated. Refresh and try again.");
      await fetchBlogs();
      toast.success(`Post ${status === "published" ? "published" : status === "archived" ? "archived" : status === "draft" ? "unpublished" : "updated"}.`);
    } catch (error) {
      console.error("Could not change blog status:", error);
      toast.error(error instanceof Error ? error.message : "Unable to update this post.");
    }
  };

  const handleDuplicate = async (blog: Blog) => {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) throw new Error("Your session expired. Sign in again.");
      const duplicateData = {
        title: `${blog.title} (Copy)`,
        content: blog.content,
        image_url: blog.image_url,
        category: blog.category,
        status: "draft" as const,
        author_name: blog.author_name,
        created_by: user.id,
        faqs: blog.faqs || [],
        meta_title: blog.meta_title || blog.title,
        meta_description: blog.meta_description || null,
        focus_keyword: blog.focus_keyword || null,
        secondary_keywords: blog.secondary_keywords || null,
        slug: `${blog.slug || suggestSlug(blog.title)}-copy`.slice(0, 80),
        search_intent: blog.search_intent || "Informational",
      };
      const { data, error } = await supabase
        .from("blogs")
        .insert(duplicateData)
        .select("id")
        .single();
      if (error) throw error;
      const { error: tagsError } = await supabase.rpc("set_blog_post_tags", {
        target_blog_id: data.id,
        tag_slugs: blog.tags,
      });
      if (tagsError) throw new Error("The copy was created, but its tags could not be copied.");
      await fetchBlogs();
      toast.success("Draft copy created.");
    } catch (error) {
      console.error("Could not duplicate blog post:", error);
      toast.error(error instanceof Error ? error.message : "Unable to duplicate this post.");
    }
  };

  const openForm = (blog?: Blog) => {
    setEditingBlog(blog
      ? {
          ...blog,
          category: normalizeBlogCategory(blog.category),
          scheduled_at: toDateTimeLocal(blog.scheduled_at),
          faqs: blog.faqs?.map((faq) => ({ ...faq })) || [],
          tags: [...blog.tags],
        }
      : { category: categories[0]?.slug || CATEGORIES[0].id, author_name: "Velnix Solutions", tags: [], faqs: [] });
    setValidationError(null);
    setIsFormOpen(true);
  };

  const discardForm = async () => {
    if (saving || uploadingImage || uploadingContentImage) return;
    const paths = [...pendingStoragePaths.current];
    const cleanupSucceeded = await removeStorageFiles(paths);
    setIsFormOpen(false);
    setEditingBlog(null);
    setValidationError(null);
    if (!cleanupSucceeded) {
      toast.error("Some uncommitted images could not be removed from Storage.");
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFFFF]">
        <Loader2 className="animate-spin brand-lime" size={48} />
      </div>
    );
  }

  if (!session || passwordFlow !== "sign-in") {
    return (
      <div className="blog-admin-page min-h-screen flex flex-col">
        <style>{ADMIN_STYLES}</style>

        {/* ── Full Width Hero Section ── */}
        <section className="w-full border-b border-white/10 px-6 pb-16 pt-32 relative overflow-hidden" style={{ background: BRAND.black }}>
          {/* Glow orbs */}

          <div className="max-w-5xl mx-auto text-center relative z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2.5 rounded-full mb-8">
              <Lock size={14} className="brand-lime" />
              <span className="text-xs font-semibold text-white/80 tracking-widest uppercase">Blog account access</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              Blog Management
            </h1>
            <p className="text-white/80/70 text-lg md:text-xl font-light mb-14 max-w-2xl mx-auto leading-relaxed">
              Sign in to manage, publish, and curate all Velnix blog content.
            </p>


          </div>
        </section>

        {/* ── Form Card (below hero, overlapping) ── */}
        <div className="w-full flex justify-center px-6 pb-20 -mt-6 relative z-20">
          <div className="admin-surface w-full max-w-lg p-6 sm:p-10 border shadow-2xl">
            {/* Header */}
            <div className="mb-8 text-center">
              <h2 id="admin-login-title" className="text-3xl font-extrabold text-white mb-2">
                {passwordFlow === "sign-in" && "Welcome back"}
                {passwordFlow === "request-reset" && "Reset your password"}
                {passwordFlow === "reset-sent" && "Check your email"}
                {passwordFlow === "reset-expired" && "Reset link expired"}
                {passwordFlow === "update-password" && "Choose a new password"}
                {passwordFlow === "reset-complete" && "Password updated"}
              </h2>
              <p className="admin-muted text-sm">
                {passwordFlow === "sign-in" && "Sign in with your blog account."}
                {passwordFlow === "request-reset" && "Enter your admin email and we'll send a secure reset link."}
                {passwordFlow === "reset-sent" && "Check your inbox and follow the password reset link."}
                {passwordFlow === "reset-expired" && "This password reset link is no longer valid. Request a new one."}
                {passwordFlow === "update-password" && "Choose a new password for your account."}
                {passwordFlow === "reset-complete" && "You can now sign in with your new password."}
              </p>
            </div>

            {passwordFlow === "sign-in" && authError && (
              <div role="alert" aria-live="assertive" aria-atomic="true" id="admin-sign-in-error" className="admin-error mb-5 flex items-start gap-3 rounded-none p-4 text-sm">
                <span className="admin-error-icon flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full font-black" aria-hidden="true">!</span>
                <div>
                  <p className="font-bold text-white">Sign-in failed</p>
                  <p className="mt-1 leading-6">{authError}</p>
                </div>
              </div>
            )}

            {passwordFlow !== "sign-in" && passwordResetError && (
              <div role="alert" aria-live="assertive" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {passwordResetError}
              </div>
            )}

            {passwordResetStatus && (
              <p role="status" aria-live="polite" className="mb-5 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
                {passwordResetStatus}
              </p>
            )}

            {passwordFlow === "sign-in" && (
              <>
                <form onSubmit={handleAuth} className="space-y-4" aria-labelledby="admin-login-title">
                  <div>
                    <label htmlFor="admin-email" className="block text-sm font-semibold text-gray-700 tracking-wider mb-2">Email Address</label>
                    <input id="admin-email" name="email" type="email" autoComplete="username" required aria-invalid={Boolean(authError)} aria-describedby={authError ? "admin-sign-in-error" : undefined} value={email} onChange={(e) => { setAuthError(""); setEmail(e.target.value); }}
                      className="w-full h-12 px-4 rounded-none border border-gray-200 bg-white text-gray-900 outline-none focus:ring-2 focus:ring-[#B6FF00]/20 focus:border-[#B6FF00] transition-all text-sm"
                      placeholder="admin@example.com" />
                  </div>

                  <div>
                    <label htmlFor="admin-password" className="block text-sm font-semibold text-gray-700 tracking-wider mb-2">Password</label>
                    <input id="admin-password" name="password" type="password" autoComplete="current-password" required aria-invalid={Boolean(authError)} aria-describedby={authError ? "admin-sign-in-error" : undefined} value={password} onChange={(e) => { setAuthError(""); setPassword(e.target.value); }}
                      className="w-full h-12 px-4 rounded-none border border-gray-200 bg-white text-gray-900 outline-none focus:ring-2 focus:ring-[#B6FF00]/20 focus:border-[#B6FF00] transition-all text-sm"
                      placeholder="Password" />
                  </div>

                  <button type="submit" disabled={authLoading}
                    className="w-full text-black font-medium py-4 transition-all duration-300 flex justify-center items-center shadow-lg disabled:opacity-60 disabled:cursor-not-allowed mt-2 rounded-none hover:shadow-[#B6FF00]/30 border border-black/10"
                    style={{ background: '#B6FF00' }}>
                    {authLoading ? <Loader2 className="animate-spin" size={20} /> : "Sign In securely →"}
                  </button>
                </form>
                <div className="my-5 flex items-center gap-4" aria-hidden="true">
                  <span className="h-px flex-1 bg-white/15" />
                  <span className="admin-subtle text-xs font-semibold uppercase tracking-[0.16em]">Or continue with</span>
                  <span className="h-px flex-1 bg-white/15" />
                </div>
                <button
                  type="button"
                  onClick={() => void handleGoogleAuth()}
                  disabled={authLoading}
                  className="admin-control flex w-full items-center justify-center gap-3 px-4 py-3.5 text-sm font-semibold transition-colors hover:border-[#B6FF00] hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <img
                    src="https://supabase.com/dashboard/img/icons/google-icon.svg"
                    alt=""
                    width="20"
                    height="20"
                    aria-hidden="true"
                  />
                  Continue with Google
                </button>
                {googleAuthError && (
                  <div
                    id="google-sign-in-error"
                    role="alert"
                    aria-live="assertive"
                    aria-atomic="true"
                    className="admin-error mt-4 flex items-start gap-3 p-4 text-sm"
                  >
                    <img
                      src="https://supabase.com/dashboard/img/icons/google-icon.svg"
                      alt=""
                      width="20"
                      height="20"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold text-white">Google sign-in unavailable</p>
                      <p className="mt-1 leading-6">{googleAuthError}</p>
                    </div>
                  </div>
                )}
                <div className="mt-4 text-center">
                  <button type="button" onClick={() => {
                    setPasswordFlow("request-reset");
                    setAuthError("");
                    setPasswordResetError("");
                    setPasswordResetStatus("");
                    setPassword("");
                  }} className="brand-lime text-sm font-semibold underline underline-offset-4">
                    Forgot password?
                  </button>
                </div>
              </>
            )}

            {passwordFlow === "request-reset" && (
              <form onSubmit={handleRequestPasswordReset} className="space-y-4" aria-labelledby="admin-login-title">
                <div>
                  <label htmlFor="admin-email" className="mb-2 block text-sm font-semibold tracking-wider text-gray-700">Email Address</label>
                  <input id="admin-email" name="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-12 rounded-none border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none transition-all focus:border-[#B6FF00] focus:ring-2 focus:ring-[#B6FF00]/20"
                    placeholder="admin@example.com" />
                </div>
                <button type="submit" disabled={authLoading}
                  className="admin-primary mt-2 flex w-full items-center justify-center py-4 font-medium disabled:cursor-not-allowed disabled:opacity-60">
                  {authLoading ? <Loader2 className="animate-spin" size={20} /> : "Send password reset link"}
                </button>
                <button type="button" onClick={() => {
                  setPasswordFlow("sign-in");
                  setPasswordResetError("");
                  setPasswordResetStatus("");
                }} className="w-full py-2 text-sm text-white/70 underline underline-offset-4">
                  Back to sign in
                </button>
              </form>
            )}

            {passwordFlow === "reset-sent" && (
              <div className="space-y-4">
                <button type="button" onClick={() => {
                  setPasswordFlow("request-reset");
                  setPasswordResetError("");
                  setPasswordResetStatus("");
                }} className="admin-primary w-full py-4 font-medium">
                  Try another email
                </button>
                <button type="button" onClick={() => {
                  setPasswordFlow("sign-in");
                  setPasswordResetStatus("");
                }} className="w-full py-2 text-sm text-white/70 underline underline-offset-4">
                  Back to sign in
                </button>
              </div>
            )}

            {passwordFlow === "reset-expired" && (
              <div className="space-y-4">
                <button type="button" onClick={() => {
                  setPasswordFlow("request-reset");
                  setPasswordResetError("");
                  setPasswordResetStatus("");
                  setPassword("");
                }} className="admin-primary w-full py-4 font-medium">
                  Request a new reset email
                </button>
                <button type="button" onClick={() => {
                  setPasswordFlow("sign-in");
                  setPasswordResetError("");
                  setPasswordResetStatus("");
                }} className="w-full py-2 text-sm text-white/70 underline underline-offset-4">
                  Back to sign in
                </button>
              </div>
            )}

            {passwordFlow === "update-password" && recoverySessionMissing && (
              <div className="space-y-4">
                <button type="button" onClick={() => {
                  setPasswordFlow("request-reset");
                  setRecoverySessionMissing(false);
                  setPasswordResetError("");
                  setPasswordResetStatus("");
                }} className="admin-primary w-full py-4 font-medium">
                  Request another reset link
                </button>
                <button type="button" onClick={() => {
                  setPasswordFlow("sign-in");
                  setPasswordResetError("");
                }} className="w-full py-2 text-sm text-white/70 underline underline-offset-4">
                  Back to sign in
                </button>
              </div>
            )}

            {passwordFlow === "update-password" && !recoverySessionMissing && (
              <form onSubmit={handleUpdatePassword} className="space-y-4" aria-labelledby="admin-login-title">
                <div>
                  <label htmlFor="admin-new-password" className="mb-2 block text-sm font-semibold tracking-wider text-gray-700">New password</label>
                  <input id="admin-new-password" name="new-password" type="password" autoComplete="new-password" minLength={8} required value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full h-12 rounded-none border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none transition-all focus:border-[#B6FF00] focus:ring-2 focus:ring-[#B6FF00]/20"
                    placeholder="At least 8 characters" />
                </div>
                <div>
                  <label htmlFor="admin-confirm-password" className="mb-2 block text-sm font-semibold tracking-wider text-gray-700">Confirm new password</label>
                  <input id="admin-confirm-password" name="confirm-password" type="password" autoComplete="new-password" minLength={8} required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full h-12 rounded-none border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none transition-all focus:border-[#B6FF00] focus:ring-2 focus:ring-[#B6FF00]/20"
                    placeholder="Re-enter your new password" />
                </div>
                <button type="submit" disabled={authLoading}
                  className="admin-primary mt-2 flex w-full items-center justify-center py-4 font-medium disabled:cursor-not-allowed disabled:opacity-60">
                  {authLoading ? <Loader2 className="animate-spin" size={20} /> : "Update password"}
                </button>
              </form>
            )}

            {passwordFlow === "reset-complete" && (
              <button type="button" onClick={handleReturnToSignIn} disabled={authLoading}
                className="admin-primary flex w-full items-center justify-center py-4 font-medium disabled:cursor-not-allowed disabled:opacity-60">
                {authLoading ? <Loader2 className="animate-spin" size={20} /> : "Return to sign in"}
              </button>
            )}
          </div>
        </div>

      </div>
    );
  }

  return (
    <div className="blog-admin-page min-h-screen flex flex-col">
      <style>{ADMIN_STYLES}</style>

      {/* Hero Section */}
      <section className="border-b border-white/10 px-4 pb-12 pt-28 shadow-inner relative overflow-hidden" style={{ background: BRAND.black }}>
        {/* Decorative background elements matching Footer */}

        <div className="max-w-6xl mx-auto text-center text-white relative z-10">
          <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-none mb-6 border border-white/20">
            <Lock size={22} className="brand-lime" />
          </div>
          <p className="brand-lime mb-3 text-xs font-semibold uppercase tracking-[0.22em]">Content management</p>
          <h1 className="brand-lime font-display mb-5">Blog Management</h1>
          <p className="text-base md:text-lg text-white/70 max-w-2xl mx-auto font-normal mb-8 leading-relaxed">
          Welcome back, <span className="brand-lime font-medium">{session.user.email || "blog account"}</span>. Manage all blog posts from one place.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={() => openForm()}
              className="admin-primary flex items-center gap-2 px-8 py-3.5 rounded-none transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 font-medium border border-black/10"
              style={{ background: BRAND.lime }}
            >
              <Plus size={20} /> Create New Post
            </button>
            <button
              type="button"
              onClick={() => setIsAccountCreationOpen(true)}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-3.5 rounded-none transition-all duration-300 shadow-sm font-medium"
            >
              <Users size={20} /> Create account
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-3.5 rounded-none transition-all duration-300 shadow-sm font-medium"
            >
              <LogOut size={20} /> Sign Out
            </button>
          </div>
        </div>
      </section>

      <div className="flex-grow">
        <section className="pt-12 pb-8 px-4 max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-8 px-2">
            <div>
              <h2 className="font-display text-2xl font-black text-white">All articles</h2>
              <p className="admin-muted mt-2 text-sm leading-6">
                Create, review, and manage published and unpublished content.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => setIsTaxonomyOpen((open) => !open)} className="admin-control inline-flex min-h-11 items-center justify-center gap-2 px-4 py-3 font-semibold">
                <FolderCog size={17} /> Manage categories & tags
              </button>
              <button type="button" onClick={() => setIsAccountCreationOpen((open) => !open)} className="admin-control inline-flex min-h-11 items-center justify-center gap-2 px-4 py-3 font-semibold">
                <Users size={17} /> Create account
              </button>
              {(userRole === "super_admin" || userRole === "admin") && (
                <button type="button" onClick={() => setIsContactInquiriesOpen((open) => !open)} className="admin-control inline-flex min-h-11 items-center justify-center gap-2 px-4 py-3 font-semibold">
                  <Mail size={17} /> Contact inquiries
                </button>
              )}
              <button onClick={() => openForm()} className="admin-primary inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 font-semibold" style={{ background: BRAND.lime }}><Plus size={18} /> Create New Post</button>
            </div>
          </div>

          <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-5">
            <Summary label="Total posts" value={blogs.length} />
            <Summary label="Published" value={blogs.filter((blog) => blog.status === "published").length} />
            <Summary label="Drafts" value={blogs.filter((blog) => blog.status === "draft").length} />
            <Summary label="Scheduled" value={blogs.filter((blog) => blog.status === "scheduled").length} />
            <Summary label="Archived" value={blogs.filter((blog) => blog.status === "archived").length} />
          </div>

          {isTaxonomyOpen && (
            <section aria-labelledby="taxonomy-title" className="admin-surface mb-5 border p-5 sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <h3 id="taxonomy-title" className="text-xl font-bold text-white">Categories and tags</h3>
                  <p className="admin-muted mt-1 text-sm">Changes to a slug are synchronized with existing articles.</p>
                </div>
                <button type="button" onClick={() => setIsTaxonomyOpen(false)} className="admin-control inline-flex min-h-11 items-center gap-2 px-3" aria-label="Close taxonomy management"><X size={17} /> Close</button>
              </div>
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Categories</h4>
                  <div className="mb-3 flex gap-2">
                    <label className="sr-only" htmlFor="new-category">New category name</label>
                    <input id="new-category" value={newCategoryName} onChange={(event) => setNewCategoryName(event.target.value)} className="admin-control min-w-0 flex-1 px-3" placeholder="New category name" />
                    <button type="button" onClick={() => void handleCreateCategory()} className="admin-primary min-h-11 px-4 font-semibold">Add</button>
                  </div>
                  <ul className="space-y-2">
                    {categories.map((category) => (
                      <li key={category.slug} className="flex flex-wrap items-center gap-2 border-b border-white/10 py-2">
                        <label className="sr-only" htmlFor={`category-${category.slug}`}>Category name</label>
                        <input id={`category-${category.slug}`} value={categoryNameEdits[category.slug] ?? category.name} onChange={(event) => setCategoryNameEdits((current) => ({ ...current, [category.slug]: event.target.value }))} className="admin-control min-w-0 flex-1 px-3" />
                        <button type="button" onClick={() => void handleSaveCategory(category)} className="admin-control min-h-11 px-3 text-sm">Save</button>
                        <button type="button" onClick={() => void handleDeleteCategory(category)} className="admin-control min-h-11 px-3 text-sm text-red-300">Delete</button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Tags</h4>
                  <div className="mb-3 flex gap-2">
                    <label className="sr-only" htmlFor="new-tag">New tag name</label>
                    <input id="new-tag" value={newTagName} onChange={(event) => setNewTagName(event.target.value)} className="admin-control min-w-0 flex-1 px-3" placeholder="New tag name" />
                    <button type="button" onClick={() => void handleCreateTag()} className="admin-primary min-h-11 px-4 font-semibold">Add</button>
                  </div>
                  <ul className="space-y-2">
                    {tags.map((tag) => (
                      <li key={tag.slug} className="flex flex-wrap items-center gap-2 border-b border-white/10 py-2">
                        <label className="sr-only" htmlFor={`tag-${tag.slug}`}>Tag name</label>
                        <input id={`tag-${tag.slug}`} value={tagNameEdits[tag.slug] ?? tag.name} onChange={(event) => setTagNameEdits((current) => ({ ...current, [tag.slug]: event.target.value }))} className="admin-control min-w-0 flex-1 px-3" />
                        <button type="button" onClick={() => void handleSaveTag(tag)} className="admin-control min-h-11 px-3 text-sm">Save</button>
                        <button type="button" onClick={() => void handleDeleteTag(tag)} className="admin-control min-h-11 px-3 text-sm text-red-300">Delete</button>
                      </li>
                    ))}
                    {tags.length === 0 && <li className="admin-muted py-2 text-sm">No tags yet.</li>}
                  </ul>
                </div>
              </div>
            </section>
          )}

          {isAccountCreationOpen && (
            <section aria-labelledby="account-create-title" className="admin-surface mb-5 border p-5 sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <h3 id="account-create-title" className="text-xl font-bold text-white">Create a blog account</h3>
                  <p className="admin-muted mt-1 text-sm">Create an email and password account that can sign in and manage all blog posts.</p>
                </div>
                <button type="button" onClick={() => setIsAccountCreationOpen(false)} className="admin-control inline-flex min-h-11 items-center gap-2 px-3" aria-label="Close account creation"><X size={17} /> Close</button>
              </div>
              <form onSubmit={handleCreateAccount} className="grid gap-4 sm:grid-cols-2" aria-labelledby="account-create-title">
                <div>
                  <label htmlFor="new-account-email" className="mb-2 block text-sm font-semibold">Email address</label>
                  <input id="new-account-email" name="email" type="email" autoComplete="username" required value={newAccountEmail} onChange={(event) => { setNewAccountEmail(event.target.value); setAccountCreationError(""); }}
                    className="admin-control w-full px-3" placeholder="new-account@example.com" />
                </div>
                <div>
                  <label htmlFor="new-account-password" className="mb-2 block text-sm font-semibold">Password</label>
                  <input id="new-account-password" name="new-password" type="password" autoComplete="new-password" minLength={8} maxLength={72} required aria-describedby="new-account-password-help" value={newAccountPassword} onChange={(event) => { setNewAccountPassword(event.target.value); setAccountCreationError(""); }}
                    className="admin-control w-full px-3" placeholder="At least 8 characters" />
                  <p id="new-account-password-help" className="admin-subtle mt-2 text-xs">Use 8–72 characters.</p>
                </div>
                {accountCreationError && <p role="alert" className="admin-error sm:col-span-2 p-3 text-sm">{accountCreationError}</p>}
                <div className="sm:col-span-2">
                  <button type="submit" disabled={creatingAccount} className="admin-primary inline-flex min-h-11 items-center gap-2 px-5 font-semibold disabled:cursor-not-allowed disabled:opacity-60">
                    {creatingAccount ? <Loader2 className="animate-spin" size={18} /> : <Users size={18} />}
                    {creatingAccount ? "Creating account…" : "Create account"}
                  </button>
                </div>
              </form>
            </section>
          )}

          {isContactInquiriesOpen && (userRole === "super_admin" || userRole === "admin") && (
            <section aria-labelledby="contact-inquiries-title" className="admin-surface mb-5 border p-5 sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <h3 id="contact-inquiries-title" className="text-xl font-bold text-white">Contact inquiries</h3>
                  <p className="admin-muted mt-1 text-sm">Email notification status for website contact submissions.</p>
                </div>
                <button type="button" onClick={() => setIsContactInquiriesOpen(false)} className="admin-control inline-flex min-h-11 items-center gap-2 px-3" aria-label="Close contact inquiries"><X size={17} /> Close</button>
              </div>
              {contactInquiriesLoading ? (
                <p role="status" className="admin-muted py-6">Loading inquiries…</p>
              ) : (
                <div className="space-y-3">
                  {contactInquiries.map((inquiry) => (
                    <article key={inquiry.inquiry_id} className="border-b border-white/10 py-4">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <p className="font-semibold text-white">{inquiry.name} · {inquiry.email}</p>
                          <p className="admin-subtle mt-1 text-xs">{inquiry.company} · {inquiry.interest} · {new Date(inquiry.created_at).toLocaleString()}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`rounded-full px-3 py-1 text-xs font-bold ${inquiry.email_status === "Sent" ? "admin-status" : inquiry.email_status === "Failed" ? "admin-error" : "admin-draft"}`}>
                            {inquiry.email_status}
                          </span>
                          {inquiry.email_status === "Failed" && (
                            <button type="button" onClick={() => void handleRetryContactNotification(inquiry.inquiry_id)} className="admin-control inline-flex min-h-11 items-center gap-2 px-3 text-sm">
                              <RefreshCw size={15} /> Retry
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="admin-muted mt-3 whitespace-pre-wrap text-sm leading-6">{inquiry.message}</p>
                      <div className="admin-subtle mt-3 grid gap-1 text-xs sm:grid-cols-2">
                        <span>Attempts: {inquiry.attempts}</span>
                        {inquiry.sent_at && <span>Sent: {new Date(inquiry.sent_at).toLocaleString()}</span>}
                        {inquiry.provider_message_id && <span>Provider ID: {inquiry.provider_message_id}</span>}
                        {inquiry.error_details && <span className="text-red-300 sm:col-span-2">Error: {inquiry.error_details}</span>}
                      </div>
                    </article>
                  ))}
                  {contactInquiries.length === 0 && <p className="admin-muted py-5 text-sm">No contact inquiries were found.</p>}
                </div>
              )}
            </section>
          )}

          <search className="admin-surface mb-5 grid gap-3 border p-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative min-w-0">
              <Search size={17} className="admin-subtle absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <label htmlFor="blog-search" className="sr-only">Search articles</label>
              <input id="blog-search" type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search title, content, author, or slug" className="admin-control w-full pl-10 pr-3 text-sm" />
            </div>
            <div>
              <label className="sr-only" htmlFor="status-filter">Filter by status</label>
              <select id="status-filter" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as "all" | BlogStatus)} className="admin-control w-full px-3 text-sm">
                <option value="all">All statuses</option><option value="published">Published</option><option value="draft">Draft</option><option value="scheduled">Scheduled</option><option value="archived">Archived</option>
              </select>
            </div>
            <div>
              <label className="sr-only" htmlFor="category-filter">Filter by category</label>
              <CategoryPicker value={categoryFilter} onChange={setCategoryFilter} categories={categories} includeAll />
            </div>
            <div>
              <label className="sr-only" htmlFor="sort-order">Sort articles</label>
              <select id="sort-order" value={sortOrder} onChange={(event) => setSortOrder(event.target.value as "newest" | "oldest" | "title")} className="admin-control w-full px-3 text-sm">
                <option value="newest">Recently updated</option><option value="oldest">Least recently updated</option><option value="title">Title A–Z</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs" htmlFor="date-from">Created from</label>
              <input id="date-from" type="date" value={dateFrom} onChange={(event) => setDateFrom(event.target.value)} className="admin-control w-full px-3 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-xs" htmlFor="date-to">Created to</label>
              <input id="date-to" type="date" value={dateTo} onChange={(event) => setDateTo(event.target.value)} className="admin-control w-full px-3 text-sm" />
            </div>
            {(searchQuery || statusFilter !== "all" || categoryFilter !== "all" || dateFrom || dateTo) && (
              <button type="button" onClick={() => { setSearchQuery(""); setStatusFilter("all"); setCategoryFilter("all"); setDateFrom(""); setDateTo(""); }} className="admin-control inline-flex min-h-11 items-center justify-center gap-2 px-3 text-sm">
                <X size={15} /> Clear filters
              </button>
            )}
          </search>

          {loading ? (
            <div role="status" className="admin-surface flex justify-center py-24 rounded-none border shadow-[0_0_40px_rgba(182,255,0,0.06)]">
              <Loader2 className="brand-lime animate-spin" size={40} aria-hidden="true" />
              <span className="sr-only">Loading blog posts</span>
            </div>
          ) : blogError ? (
            <div className="admin-surface border p-10 text-center" role="alert">
              <p className="mb-5 text-white">{blogError}</p>
              <button type="button" onClick={() => void fetchBlogs()} className="admin-primary px-5 py-3 font-semibold">
                Retry loading posts
              </button>
            </div>
          ) : (
            <div className="admin-surface rounded-none shadow-2xl border overflow-hidden">
              <div className="admin-table-wrap overflow-x-auto" role="region" aria-labelledby="blog-table-caption" tabIndex={0}>
                <table className="admin-table w-full text-left border-collapse min-w-[980px]">
                  <caption id="blog-table-caption" className="sr-only">Blog articles and management actions</caption>
                  <thead>
                  <tr className="bg-white/5 border-b admin-divider text-white/60 text-xs">
                    <th scope="col" className="p-4 text-[0.6875rem] font-bold uppercase tracking-[0.14em]">Title</th>
                    <th scope="col" className="p-4 text-[0.6875rem] font-bold uppercase tracking-[0.14em]">Author</th>
                    <th scope="col" className="p-4 text-[0.6875rem] font-bold uppercase tracking-[0.14em]">Category</th>
                    <th scope="col" className="p-4 text-[0.6875rem] font-bold uppercase tracking-[0.14em]">Status</th>
                    <th scope="col" className="p-4 text-[0.6875rem] font-bold uppercase tracking-[0.14em]">Publication</th>
                    <th scope="col" className="p-4 text-[0.6875rem] font-bold uppercase tracking-[0.14em]">Updated</th>
                    <th scope="col" className="p-4 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBlogs.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-12 text-center text-gray-500">
                          <div className="flex flex-col items-center justify-center">
                            <div className="bg-gray-50 p-4 rounded-none border border-gray-100 mb-3 text-[#B6FF00]">
                              <Plus size={32} />
                            </div>
                            <p className="text-lg font-medium text-white">{blogs.length === 0 ? "No posts yet" : "No posts found"}</p>
                            <p className="admin-muted text-sm mt-1">{blogs.length === 0 ? "Create your first blog post to get started." : "Try changing your search or filters."}</p>
                            {blogs.length === 0 ? <button onClick={() => openForm()} className="admin-primary mt-5 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold" style={{ background: BRAND.lime }}><Plus size={16} /> Create New Post</button> : <button onClick={() => { setSearchQuery(""); setStatusFilter("all"); setCategoryFilter("all"); }} className="admin-control mt-5 px-4 py-2.5 text-sm">Clear Filters</button>}
                          </div>
                        </td>
                      </tr>
                    ) : (
                      paginatedBlogs.map((blog) => (
                        <tr key={blog.id} className="admin-row border-b admin-divider transition text-white">
                          <th scope="row" data-label="Title" className="p-4 text-left font-medium">
                            <div className="flex items-center gap-3">
                              {blog.image_url && <img src={blog.image_url} alt="" loading="lazy" className="h-10 w-14 shrink-0 object-cover" />}
                              <span className="line-clamp-1">{blog.title}</span>
                            </div>
                            <div className="admin-subtle text-xs font-normal mt-1">
                              {blog.created_at ? new Date(blog.created_at).toLocaleDateString() : "Date unavailable"}
                            </div>
                          </th>
                          <td data-label="Author" className="admin-muted p-4 text-sm">{blog.author_name}</td>
                          <td data-label="Category" className="admin-muted p-4 capitalize text-sm">
                            {categories.find((category) => category.slug === normalizeBlogCategory(blog.category))?.name || normalizeBlogCategory(blog.category) || "Uncategorized"}
                          </td>
                          <td data-label="Status" className="p-4">
                            <span className={`px-2.5 py-1 text-xs font-semibold tracking-wide ${blog.status === "published" ? "admin-status" : blog.status === "scheduled" ? "border border-sky-300/30 bg-sky-300/10 text-sky-200" : blog.status === "archived" ? "border border-amber-300/30 bg-amber-300/10 text-amber-200" : "admin-draft"}`}>
                              {blog.status.toUpperCase()}
                            </span>
                          </td>
                          <td data-label="Publication" className="admin-muted p-4 text-sm">
                            {blog.status === "scheduled" && blog.scheduled_at
                              ? new Date(blog.scheduled_at).toLocaleString()
                              : blog.published_at ? new Date(blog.published_at).toLocaleDateString() : "—"}
                          </td>
                          <td data-label="Updated" className="admin-muted p-4 text-sm">{blog.updated_at ? new Date(blog.updated_at).toLocaleDateString() : "—"}</td>
                          <td data-label="Actions" className="p-4">
                            <div className="flex flex-wrap justify-end gap-2">
                            <button type="button" onClick={() => openForm(blog)} className="admin-control inline-flex min-h-11 min-w-11 items-center justify-center hover:bg-white/10" aria-label={`Edit ${blog.title}`}>
                              <Edit2 size={18} />
                            </button>
                            <a href={`/blogs?article=${encodeURIComponent(blog.slug || blog.id)}&preview=${encodeURIComponent(blog.id)}`} target="_blank" rel="noopener noreferrer" className="admin-control inline-flex min-h-11 items-center px-3 text-xs">
                              Preview
                            </a>
                            <>
                                {blog.status === "published" ? (
                                  <button type="button" onClick={() => void handleStatusChange(blog, "draft")} className="admin-control inline-flex min-h-11 items-center gap-2 px-3 text-xs" aria-label={`Unpublish ${blog.title}`}>Unpublish</button>
                                ) : blog.status !== "archived" ? (
                                  <button type="button" onClick={() => void handleStatusChange(blog, "published")} className="admin-primary inline-flex min-h-11 items-center gap-2 px-3 text-xs font-semibold" aria-label={`Publish ${blog.title}`}>Publish</button>
                                ) : null}
                                {blog.status === "archived" ? (
                                  <button type="button" onClick={() => void handleStatusChange(blog, "draft")} className="admin-control inline-flex min-h-11 min-w-11 items-center justify-center" aria-label={`Restore ${blog.title}`}><RotateCcw size={17} /></button>
                                ) : (
                                  <button type="button" onClick={() => void handleStatusChange(blog, "archived")} className="admin-control inline-flex min-h-11 min-w-11 items-center justify-center" aria-label={`Archive ${blog.title}`}><Archive size={17} /></button>
                                )}
                                <button type="button" onClick={() => void handleDuplicate(blog)} className="admin-control inline-flex min-h-11 min-w-11 items-center justify-center" aria-label={`Duplicate ${blog.title}`}><Copy size={17} /></button>
                                <button type="button" onClick={() => setPendingDelete(blog)} className="admin-control inline-flex min-h-11 min-w-11 items-center justify-center text-red-300 hover:bg-red-500/10" aria-label={`Delete ${blog.title}`}>
                                  <Trash2 size={17} />
                                </button>
                            </>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
              {filteredBlogs.length > 0 && (
                <div className="flex flex-col gap-3 border-t border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="admin-muted text-sm">Showing {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, sortedBlogs.length)} of {sortedBlogs.length} articles</p>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={currentPage === 1} className="admin-control inline-flex min-h-11 min-w-11 items-center justify-center disabled:opacity-40" aria-label="Previous page"><ChevronLeft size={18} /></button>
                    <span className="admin-muted px-2 text-sm">Page {currentPage} of {pageCount}</span>
                    <button type="button" onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))} disabled={currentPage >= pageCount} className="admin-control inline-flex min-h-11 min-w-11 items-center justify-center disabled:opacity-40" aria-label="Next page"><ChevronRight size={18} /></button>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Blog Form Full Screen Overlay */}
      {isFormOpen && (
        <div className="admin-surface fixed inset-0 z-[70] overflow-y-auto animate-in fade-in slide-in-from-bottom-2 duration-300 flex flex-col">
          {/* Header Bar */}
          <div className="h-20 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white/90 backdrop-blur-xl z-30 px-6 md:px-12 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#B6FF00]/10 flex items-center justify-center rounded-none border border-[#B6FF00]/20">
                <Edit2 size={20} className="text-[#B6FF00]" />
              </div>
              <h2 className="font-display text-xl md:text-2xl font-black text-white tracking-tight">
                {editingBlog?.id ? "EDIT POST" : "CREATE NEW POST"}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => void discardForm()}
              className="group flex items-center gap-2 px-4 py-2 rounded-none hover:bg-gray-50 text-gray-500 hover:text-gray-900 transition-all font-bold text-sm tracking-widest"
            >
              <span>CLOSE</span>
              <div className="w-8 h-8 flex justify-center items-center rounded-none bg-gray-100 group-hover:bg-red-500 group-hover:text-white transition-all">
                <span className="text-xl leading-none">&times;</span>
              </div>
            </button>
          </div>

          <div className="flex-grow bg-gray-50/50">
            <div className="max-w-5xl mx-auto p-6 md:p-12 space-y-10">
              {/* Form Content Area */}
              <div className="admin-surface p-8 md:p-12 shadow-2xl border border-gray-100 space-y-8">
                {validationError && (
                  <p id="post-validation-error" role="alert" className="border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-200">
                    {validationError}
                  </p>
                )}

                <div>
                  <label htmlFor="post-title" className="block text-xs font-black text-gray-400 tracking-[0.2em] mb-3 uppercase">Post Title *</label>
                  <input
                    ref={titleRef}
                    id="post-title"
                    name="title"
                    type="text"
                    required
                    aria-invalid={Boolean(validationError && !editingBlog?.title?.trim())}
                    aria-describedby={validationError && !editingBlog?.title?.trim() ? "post-validation-error" : undefined}
                    value={editingBlog?.title || ""}
                    onChange={(e) => {
                      setValidationError(null);
                      setEditingBlog({ ...editingBlog, title: e.target.value });
                    }}
                    className="w-full h-16 px-6 text-base md:text-lg font-bold rounded-none border-b-2 border-gray-100 bg-white text-gray-900 outline-none focus:border-[#B6FF00] transition-all placeholder:text-gray-200"
                    placeholder="Enter a captivating title..."
                  />
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-black text-gray-400 tracking-[0.2em] mb-3 uppercase">Category Selection</label>
                    <CategoryPicker
                      value={editingBlog?.category || CATEGORIES[0].id}
                      onChange={(category) => setEditingBlog({ ...editingBlog, category })}
                      categories={categories}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-gray-400 tracking-[0.2em] mb-3 uppercase">Main Cover Image</label>
                    <div className="flex items-center gap-3">
                      <label className="cursor-pointer border-2 border-dashed border-gray-200 hover:border-[#B6FF00] bg-white text-gray-600 h-14 px-6 rounded-none flex items-center justify-center gap-3 transition w-full group">
                        {uploadingImage ? <Loader2 className="animate-spin text-[#B6FF00]" size={20} /> : <ImageIcon size={20} className="text-gray-400 group-hover:text-[#B6FF00] transition-colors" />}
                        <span className="font-bold text-xs tracking-wider uppercase">
                          {uploadingImage ? "Uploading..." : "Upload New Cover"}
                        </span>
                        <input type="file" accept="image/jpeg,image/png,image/gif,image/webp,image/avif" className="hidden" onChange={handleImageUpload} disabled={uploadingImage} />
                      </label>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="post-author" className="mb-3 block text-xs font-black uppercase tracking-[0.2em] text-gray-400">Author</label>
                    <input
                      id="post-author"
                      name="author_name"
                      type="text"
                      maxLength={120}
                      value={editingBlog?.author_name || ""}
                      onChange={(event) => setEditingBlog({ ...editingBlog, author_name: event.target.value })}
                      className="admin-control w-full px-4"
                      placeholder="Velnix Solutions"
                    />
                  </div>
                    <div>
                      <label htmlFor="post-schedule" className="mb-3 block text-xs font-black uppercase tracking-[0.2em] text-gray-400">Schedule publication</label>
                      <input
                        id="post-schedule"
                        name="scheduled_at"
                        type="datetime-local"
                        value={editingBlog?.scheduled_at || ""}
                        onChange={(event) => {
                          setValidationError(null);
                          setEditingBlog({ ...editingBlog, scheduled_at: event.target.value });
                        }}
                        className="admin-control w-full px-4"
                        aria-describedby="post-schedule-help"
                      />
                      <p id="post-schedule-help" className="admin-subtle mt-2 text-xs">Choose a future date and time, then select “Schedule post”.</p>
                    </div>
                </div>

                <fieldset className="border-t border-white/10 pt-6">
                  <legend className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-gray-300"><Tag size={15} /> Article tags</legend>
                  {tags.length ? (
                    <div className="flex flex-wrap gap-3">
                      {tags.map((tag) => (
                        <label key={tag.slug} className="admin-control inline-flex min-h-11 cursor-pointer items-center gap-2 px-3 text-sm normal-case tracking-normal">
                          <input
                            type="checkbox"
                            name="blog_tags"
                            checked={(editingBlog?.tags || []).includes(tag.slug)}
                            onChange={(event) => {
                              const selected = new Set(editingBlog?.tags || []);
                              if (event.target.checked) selected.add(tag.slug);
                              else selected.delete(tag.slug);
                              setEditingBlog({ ...editingBlog, tags: [...selected] });
                            }}
                            className="accent-[#B6FF00]"
                          />
                          {tag.name}
                        </label>
                      ))}
                    </div>
                  ) : (
                    <p className="admin-muted text-sm">No tags have been created yet. Use Manage categories & tags to add tags.</p>
                  )}
                </fieldset>

                {editingBlog?.image_url && (
                  <div className="relative group">
                    <div className="w-full aspect-[4/3] md:aspect-[16/9] rounded-none overflow-hidden border border-gray-100 shadow-sm relative">
                      <img src={editingBlog.image_url} alt="Cover" className="w-full h-full object-cover transition duration-700 group-hover:scale-105" />

                      <button
                        type="button"
                        onClick={handleRemoveCoverImage}
                        className="absolute top-4 right-4 bg-red-600/90 backdrop-blur text-white p-2.5 rounded-none hover:bg-black transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100 z-10 shadow-xl border border-white/20"
                        title="Remove cover image"
                        aria-label="Remove cover image"
                      >
                        <Trash2 size={18} />
                      </button>

                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                        <span className="text-white text-xs font-black tracking-widest uppercase bg-[#B6FF00] px-4 py-2 shadow-xl">Active Cover Image</span>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="post-content" className="block text-xs font-black text-gray-400 tracking-[0.2em] mb-3 uppercase">Article Content (Markdown) *</label>
                  <div className="border border-gray-200 rounded-none focus-within:ring-4 focus-within:ring-[#B6FF00]/5 focus-within:border-[#B6FF00] transition-all overflow-hidden bg-white">
                    {/* Professional Markdown Toolbar (Matching Image) */}
                    <div className="bg-[#1e293b] p-3 flex flex-wrap items-center gap-1.5 md:gap-3 sticky top-0 z-20">
                      {/* Style Dropdown Wrapper */}
                      <div className="relative group/style">
                        <button type="button" className="flex items-center gap-2 px-3 py-1.5 bg-[#334155] text-white text-xs font-bold hover:bg-[#475569] transition-all rounded-md">
                          <span>Style</span>
                          <ChevronDown size={14} />
                        </button>
                        <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 shadow-2xl rounded-none py-2 invisible group-hover/style:visible opacity-0 group-hover/style:opacity-100 transition-all z-30">
                          <button type="button" onClick={() => insertMarkdown('# ')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3">
                            <Heading1 size={16} /> <span>Heading 1</span>
                          </button>
                          <button type="button" onClick={() => insertMarkdown('## ')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3">
                            <Heading2 size={16} /> <span>Heading 2</span>
                          </button>
                          <button type="button" onClick={() => insertMarkdown('### ')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3">
                            <Heading3 size={16} /> <span>Heading 3</span>
                          </button>
                          <div className="h-px bg-gray-100 my-1"></div>
                          <button type="button" onClick={() => insertMarkdown('> ')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3">
                            <Quote size={16} /> <span>Blockquote</span>
                          </button>
                        </div>
                      </div>

                      <div className="w-px h-6 bg-[#334155] mx-1 hidden md:block"></div>

                      <button type="button" onClick={() => insertMarkdown('**', '**')} className="p-2 text-gray-400 hover:text-white hover:bg-[#334155] transition flex items-center justify-center rounded-md" title="Bold"><Bold size={18} /></button>
                      <button type="button" onClick={() => insertMarkdown('*', '*')} className="p-2 text-gray-400 hover:text-white hover:bg-[#334155] transition flex items-center justify-center rounded-md" title="Italic"><Italic size={18} /></button>
                      <button type="button" onClick={() => insertMarkdown('- ')} className="p-2 text-gray-400 hover:text-white hover:bg-[#334155] transition flex items-center justify-center rounded-md" title="Bullet List"><List size={18} /></button>
                      <button type="button" onClick={() => insertMarkdown('1. ')} className="p-2 text-gray-400 hover:text-white hover:bg-[#334155] transition flex items-center justify-center rounded-md" title="Numbered List"><ListOrdered size={18} /></button>
                      <button type="button" onClick={() => insertMarkdown('> ')} className="p-2 text-gray-400 hover:text-white hover:bg-[#334155] transition flex items-center justify-center rounded-md" title="Quote"><Quote size={18} /></button>
                      <button type="button" onClick={() => insertMarkdown('`', '`')} className="p-2 text-gray-400 hover:text-white hover:bg-[#334155] transition flex items-center justify-center rounded-md" title="Inline Code"><Braces size={18} /></button>
                      <button type="button" onClick={() => insertMarkdown('\n---\n')} className="p-2 text-gray-400 hover:text-white hover:bg-[#334155] transition flex items-center justify-center rounded-md" title="Horizontal Rule"><Minus size={18} /></button>
                      <button type="button" onClick={() => insertMarkdown('[', '](url)')} className="p-2 text-gray-400 hover:text-white hover:bg-[#334155] transition flex items-center justify-center rounded-md" title="Link"><LinkIcon size={18} /></button>
                      <button type="button" onClick={() => insertMarkdown('```\n', '\n```')} className="p-2 text-gray-400 hover:text-white hover:bg-[#334155] transition flex items-center justify-center rounded-md" title="Code Block text"><Code size={18} /></button>
                      <label className="p-2 text-gray-400 hover:text-white hover:bg-[#334155] cursor-pointer transition flex items-center justify-center rounded-md" title="Upload Image">
                        <ImageIcon size={18} />
                        <input type="file" accept="image/jpeg,image/png,image/gif,image/webp,image/avif" className="hidden" onChange={handleContentImageUpload} disabled={uploadingContentImage} />
                      </label>
                    </div>

                    <textarea
                      ref={textAreaRef}
                      id="post-content"
                      name="content"
                      required
                      aria-invalid={Boolean(validationError && !editingBlog?.content?.trim())}
                      aria-describedby={validationError && !editingBlog?.content?.trim() ? "post-validation-error" : undefined}
                      value={editingBlog?.content || ""}
                      onChange={(e) => {
                        setValidationError(null);
                        setEditingBlog({ ...editingBlog, content: e.target.value });
                      }}
                      rows={20}
                      className="w-full p-8 outline-none resize-y text-gray-800 bg-transparent text-base md:text-lg leading-relaxed font-sans"
                      placeholder="Start sharing your knowledge here... Use Markdown for professional formatting."
                    />
                    <div className="bg-gray-50 border-t border-gray-100 p-4 px-6 flex justify-between items-center">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 text-[0.6875rem] font-black tracking-widest text-gray-400 uppercase">
                          <div className="w-2 h-2 rounded-full bg-green-400"></div>
                          Markdown Live
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <span className="text-[0.6875rem] font-black tracking-widest text-gray-400 uppercase">
                          {editingBlog?.content?.trim().split(/\s+/).filter(Boolean).length || 0} Words
                        </span>
                        <div className="w-1 h-1 rounded-full bg-gray-200"></div>
                        <span className="text-[0.6875rem] font-black tracking-widest text-gray-400 uppercase">
                          {editingBlog?.content?.length || 0} Characters
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* FAQ Section */}
                <div className="pt-10 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <label className="block text-xs font-black text-gray-400 tracking-[0.2em] mb-1 uppercase">Advanced Section</label>
                      <h3 className="text-base font-bold text-gray-900">FAQ Management</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const currentFaqs = editingBlog?.faqs || [];
                        setEditingBlog({ ...editingBlog, faqs: [...currentFaqs, { q: "", a: "" }] });
                      }}
                      className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 text-[0.6875rem] font-black tracking-[0.2em] uppercase hover:bg-[#B6FF00] transition-all"
                    >
                      <Plus size={14} /> Add FAQ Item
                    </button>
                  </div>

                  <div className="space-y-6">
                    {(editingBlog?.faqs || []).map((faq, index) => (
                      <div key={index} className="bg-gray-50 p-6 md:p-8 border border-gray-100 rounded-none relative group/faq transition-all hover:bg-white hover:shadow-xl hover:border-white">
                        <button
                          type="button"
                          onClick={() => {
                            const updatedFaqs = (editingBlog?.faqs || []).filter((_, i) => i !== index);
                            setEditingBlog({ ...editingBlog, faqs: updatedFaqs });
                          }}
                          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-gray-300 hover:text-white hover:bg-red-500 transition-all rounded-none opacity-0 group-hover/faq:opacity-100"
                          title="Remove FAQ"
                        >
                          <Trash2 size={16} />
                        </button>

                        <div className="space-y-4 pr-6">
                          <div>
                            <span className="text-[0.6875rem] font-black text-[#B6FF00] tracking-widest mb-2 block uppercase">Question {index + 1}</span>
                            <input
                              type="text"
                              value={faq.q}
                              onChange={(e) => {
                                const updatedFaqs = (editingBlog?.faqs || []).map((item, itemIndex) =>
                                  itemIndex === index ? { ...item, q: e.target.value } : item
                                );
                                setEditingBlog({ ...editingBlog, faqs: updatedFaqs });
                              }}
                              placeholder="e.g., What are the key benefits of this technology?"
                              className="w-full h-12 px-0 border-b border-gray-200 bg-transparent text-gray-900 font-bold outline-none focus:border-[#B6FF00] transition-all"
                            />
                          </div>
                          <div>
                            <span className="text-[0.6875rem] font-black text-[#B6FF00] tracking-widest mb-2 block uppercase">Detailed Answer</span>
                            <textarea
                              value={faq.a}
                              onChange={(e) => {
                                const updatedFaqs = (editingBlog?.faqs || []).map((item, itemIndex) =>
                                  itemIndex === index ? { ...item, a: e.target.value } : item
                                );
                                setEditingBlog({ ...editingBlog, faqs: updatedFaqs });
                              }}
                              placeholder="Provide a clear, concise answer..."
                              rows={3}
                              className="w-full p-0 border-0 bg-transparent text-gray-600 text-sm leading-relaxed outline-none transition-all resize-none"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    {(editingBlog?.faqs || []).length === 0 && (
                      <div className="text-center py-12 border-2 border-dashed border-gray-100 bg-gray-50/50">
                        <p className="text-xs text-gray-400 font-bold tracking-widest uppercase">No FAQs configured yet.</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* SEO Section (Modern Premium Dashboard Style) */}
                <div className="pt-20 border-t border-gray-100 mb-20 px-1 md:px-3">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-12">
                    <div>
                      <label className="block text-xs font-black text-gray-400 tracking-[0.3em] mb-3 uppercase">Google & Search Optimization</label>
                      <h3 className="font-display text-3xl md:text-4xl font-black text-white flex items-center gap-3 uppercase tracking-tight">
                        <Lock className="text-[#B6FF00]" size={28} />
                        SEO <span className="text-[#B6FF00]">Settings</span>
                      </h3>
                    </div>
                    <div className="flex items-center gap-3 px-5 py-3 bg-gray-50 border border-gray-100 text-[#FFFFFF] text-xs font-black uppercase tracking-widest">
                      <CheckCircle size={16} className="text-green-500" /> SEO Readiness Check
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-8 space-y-12">
                      {/* Suggested URL Slug */}
                      <div className="bg-white p-0 group/seo transition-all">
                        <div className="flex justify-between items-center mb-4">
                          <label htmlFor="post-slug" className="block text-xs font-black text-[#B6FF00] tracking-[0.2em] uppercase">Suggested URL Slug</label>
                          <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-gray-400">/blog/...</span>
                        </div>
                        <input
                          ref={slugRef}
                          id="post-slug"
                          name="slug"
                          type="text"
                          maxLength={80}
                          aria-invalid={Boolean(validationError && validationError.toLowerCase().includes("slug"))}
                          aria-describedby={validationError && validationError.toLowerCase().includes("slug") ? "post-validation-error" : undefined}
                          placeholder={suggestSlug(editingBlog?.title || "your-blog-title")}
                          value={editingBlog?.slug || ""}
                          onChange={(e) => {
                            setValidationError(null);
                            setEditingBlog({
                              ...editingBlog,
                              slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/-+/g, "-").slice(0, 80),
                            });
                          }}
                          className="w-full bg-gray-50 border-0 border-l-4 border-gray-200 px-6 py-5 text-gray-900 font-bold text-lg md:text-xl outline-none focus:border-[#B6FF00] focus:bg-white transition-all shadow-sm"
                        />
                        <p className="mt-3 text-[0.6875rem] font-bold uppercase tracking-wider text-gray-400">Use lowercase words separated by hyphens.</p>
                      </div>

                      {/* Meta Title */}
                      <div className="bg-white p-0 group/seo transition-all">
                        <div className="flex justify-between items-center mb-4">
                          <label className="block text-xs font-black text-[#B6FF00] tracking-[0.2em] uppercase">Meta Title (Search Heading)</label>
                          <span className={`text-[0.6875rem] font-black uppercase tracking-tighter ${(editingBlog?.meta_title?.length || 0) > 60 ? 'text-red-500' : 'text-gray-400'}`}>
                            {editingBlog?.meta_title?.length || 0} / 60 CHARS
                          </span>
                        </div>
                        <input
                          type="text"
                          placeholder="e.g. How AI Chatbots Are Transforming Customer Support in 2026"
                          value={editingBlog?.meta_title || ""}
                          onChange={(e) => setEditingBlog({ ...editingBlog, meta_title: e.target.value })}
                          className="w-full bg-gray-50 border-0 border-l-4 border-gray-200 px-6 py-5 text-gray-900 font-bold text-xl md:text-2xl outline-none focus:border-[#B6FF00] focus:bg-white transition-all shadow-sm"
                        />
                      </div>

                      {/* Meta Description */}
                      <div className="bg-white p-0 group/seo transition-all">
                        <div className="flex justify-between items-center mb-4">
                          <label className="block text-xs font-black text-[#B6FF00] tracking-[0.2em] uppercase">Meta Description (Snippet)</label>
                          <span className={`text-[0.6875rem] font-black uppercase tracking-tighter ${(editingBlog?.meta_description?.length || 0) > 160 ? 'text-red-500' : 'text-gray-400'}`}>
                            {editingBlog?.meta_description?.length || 0} / 160 CHARS
                          </span>
                        </div>
                        <textarea
                          placeholder="Discover how AI chatbots are revolutionizing customer support in 2026 — what they do, when to deploy, and how to get started."
                          value={editingBlog?.meta_description || ""}
                          onChange={(e) => setEditingBlog({ ...editingBlog, meta_description: e.target.value })}
                          rows={6}
                          className="w-full bg-gray-50 border-0 border-l-4 border-gray-200 px-6 py-5 text-gray-600 text-base md:text-lg leading-relaxed outline-none focus:border-[#B6FF00] focus:bg-white transition-all shadow-sm resize-y"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-4 space-y-10">
                      {/* Search Intent */}
                      <div className="bg-white p-0">
                        <label className="block text-xs font-black text-[#B6FF00] tracking-[0.2em] mb-5 uppercase">Search Intent</label>
                        <select
                          value={editingBlog?.search_intent || "Informational"}
                          onChange={(e) => setEditingBlog({ ...editingBlog, search_intent: e.target.value })}
                          className="w-full bg-gray-50 border-0 border-l-4 border-gray-200 px-6 py-5 text-gray-900 font-bold text-base outline-none focus:border-[#B6FF00] focus:bg-white transition-all shadow-sm"
                        >
                          <option>Informational</option>
                          <option>Commercial investigation</option>
                          <option>Transactional</option>
                          <option>Navigational</option>
                        </select>
                      </div>

                      {/* Focus Keyword */}
                      <div className="bg-white p-0">
                        <label className="block text-xs font-black text-[#B6FF00] tracking-[0.2em] mb-5 uppercase">Focus Keyword</label>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {(editingBlog?.focus_keyword || "").split(",").map(kw => kw.trim()).filter(Boolean).map((kw, i) => (
                            <div key={i} className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-none text-[0.6875rem] font-black text-white border border-white/20 uppercase tracking-widest group transition-all hover:bg-white/10 hover:border-[#B6FF00]">
                              {kw}
                              <X
                                size={12}
                                className="cursor-pointer text-gray-300 hover:text-red-500 transition-colors"
                                onClick={() => {
                                  const tags = (editingBlog?.focus_keyword || "").split(",").map(k => k.trim()).filter(Boolean);
                                  const updated = tags.filter((_, idx) => idx !== i).join(", ");
                                  setEditingBlog({ ...editingBlog, focus_keyword: updated });
                                }}
                              />
                            </div>
                          ))}
                        </div>

                        <div className="relative">
                          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B6FF00]" size={16} />
                          <input
                            type="text"
                            placeholder="Add primary keyword..."
                            value={focusKeywordInput}
                            onChange={(e) => setFocusKeywordInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ',') {
                                e.preventDefault();
                                const newKw = focusKeywordInput.trim().replace(/,/g, '');
                                if (newKw) {
                                  const current = (editingBlog?.focus_keyword || "").split(",").map(k => k.trim()).filter(Boolean);
                                  if (!current.includes(newKw) && current.length < 5) {
                                    const updated = [...current, newKw].join(", ");
                                    setEditingBlog({ ...editingBlog, focus_keyword: updated });
                                  } else if (current.length >= 5) {
                                    toast.error("Maximum 5 focus keywords allowed!");
                                  }
                                  setFocusKeywordInput("");
                                }
                              }
                            }}
                            className="w-full bg-gray-50 border-0 border-l-4 border-gray-200 pl-12 pr-6 py-4 text-white placeholder:text-white/45 font-bold outline-none focus:border-[#B6FF00] focus:bg-white transition-all shadow-sm text-sm"
                          />
                        </div>
                      </div>

                      {/* Secondary Keywords */}
                      <div className="bg-white p-0">
                        <label className="block text-xs font-black text-[#B6FF00] tracking-[0.2em] mb-5 uppercase">Secondary Keywords</label>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {(editingBlog?.secondary_keywords || "").split(",").map(kw => kw.trim()).filter(Boolean).map((kw, i) => (
                            <div key={i} className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-none text-[0.6875rem] font-black text-white border border-white/20 uppercase tracking-widest group transition-all hover:bg-white/10 hover:border-[#B6FF00]">
                              {kw}
                              <X
                                size={12}
                                className="cursor-pointer text-gray-300 hover:text-red-500 transition-colors"
                                onClick={() => {
                                  const tags = (editingBlog?.secondary_keywords || "").split(",").map(k => k.trim()).filter(Boolean);
                                  const updated = tags.filter((_, idx) => idx !== i).join(", ");
                                  setEditingBlog({ ...editingBlog, secondary_keywords: updated });
                                }}
                              />
                            </div>
                          ))}
                        </div>

                        <input
                          type="text"
                          placeholder="Add keyword and press Enter..."
                          value={keywordInput}
                          onChange={(e) => setKeywordInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ',') {
                              e.preventDefault();
                              const newKw = keywordInput.trim().replace(/,/g, '');
                              if (newKw) {
                                const current = (editingBlog?.secondary_keywords || "").split(",").map(k => k.trim()).filter(Boolean);
                                if (!current.includes(newKw) && current.length < 5) {
                                  const updated = [...current, newKw].join(", ");
                                  setEditingBlog({ ...editingBlog, secondary_keywords: updated });
                                } else if (current.length >= 5) {
                                  toast.error("Maximum 5 secondary keywords allowed!");
                                }
                                setKeywordInput("");
                              }
                            }
                          }}
                          className="w-full bg-gray-50 border-0 border-l-4 border-gray-200 px-6 py-4 text-white placeholder:text-white/45 text-sm outline-none focus:border-[#B6FF00] focus:bg-white transition-all shadow-sm"
                        />
                        <p className="text-[0.6875rem] text-gray-400 mt-3 font-bold uppercase tracking-widest italic flex items-center gap-1.5">
                          Max 5 keywords (Press Enter)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons Container */}
              <div className="flex flex-col md:flex-row justify-end gap-4 pb-20">
                <button
                  type="button"
                  onClick={() => void discardForm()}
                  disabled={saving || uploadingImage || uploadingContentImage}
                  className="px-10 py-5 text-gray-500 font-black text-xs tracking-[0.2em] uppercase hover:bg-gray-100 transition-all rounded-none border border-transparent"
                >
                  Discard Changes
                </button>
                <button
                  type="button"
                  onClick={() => handleSave("draft")}
                  disabled={saving || uploadingImage || uploadingContentImage}
                  className="admin-draft px-10 py-5 border-2 font-black text-xs tracking-[0.2em] uppercase transition-all rounded-none"
                >
                  {saving ? "Saving..." : editingBlog?.status === "published" ? "Unpublish to Drafts" : "Save to Drafts"}
                </button>
                  <>
                    <button
                      type="button"
                      onClick={() => handleSave("scheduled")}
                      disabled={saving || uploadingImage || uploadingContentImage}
                      className="admin-control inline-flex items-center justify-center gap-2 px-8 py-5 text-xs font-black uppercase tracking-[0.16em] disabled:opacity-50"
                    >
                      <CalendarClock size={17} /> Schedule post
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSave("published")}
                      disabled={saving || uploadingImage || uploadingContentImage}
                      className="px-12 py-5 text-black hover:text-black font-medium text-xs tracking-[0.2em] uppercase transition-all shadow-2xl hover:scale-[1.02] active:scale-95 rounded-none border border-black/10 disabled:opacity-50"
                      style={{ background: "#B6FF00" }}
                    >
                      {saving ? "Saving..." : editingBlog?.status === "published" ? "Save Published Changes" : "Publish Live Post"}
                    </button>
                  </>
              </div>
            </div>
          </div>
        </div>
      )}

      <dialog
        ref={deleteDialogRef}
        aria-labelledby="delete-blog-title"
        aria-describedby="delete-blog-description"
        className="admin-surface fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto border p-6 text-white shadow-2xl"
        onClose={(event) => {
          const action = event.currentTarget.returnValue;
          event.currentTarget.returnValue = "";
          const blogToDelete = pendingDelete;
          setPendingDelete(null);
          if (action === "delete" && blogToDelete) void handleDelete(blogToDelete);
        }}
      >
        <h2 id="delete-blog-title" className="mb-3 text-xl font-bold text-white">Delete this post?</h2>
        <p id="delete-blog-description" className="admin-muted mb-6">
          This permanently removes “{pendingDelete?.title || "this post"}” and attempts to remove its associated images.
        </p>
        <form method="dialog" className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="submit" value="" autoFocus className="admin-control px-5 py-3 font-semibold">
            Cancel
          </button>
          <button type="submit" value="delete" className="bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700">
            Delete post
          </button>
        </form>
      </dialog>

    </div>
  );
};

export default BlogAdmin;
