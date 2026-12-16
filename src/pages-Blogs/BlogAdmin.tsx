import React, { useCallback, useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { supabase } from "../lib/supabaseClient";
import type { Session } from "@supabase/supabase-js";
import { Plus, Edit2, Trash2, Image as ImageIcon, Loader2, LogOut, Lock, Bold, Italic, List, ListOrdered, Quote, Link as LinkIcon, Heading1, Heading2, Heading3, Code, Braces, Minus, ChevronDown, CheckCircle, Search, X } from "lucide-react";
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
  white: "#FFFFFF",
  lime: "#B6FF00",
  green: "#7DCC00",
};

const ADMIN_STYLES = `
  .blog-admin-page { background: ${BRAND.black} !important; color: ${BRAND.white}; }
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
  .blog-admin-page dialog:modal { overscroll-behavior: contain; }
  .blog-admin-page dialog::backdrop { overflow: hidden; overscroll-behavior: contain; background: rgba(0,0,0,.72); }
  .blog-admin-page [class*="bg-white"], .blog-admin-page [class*="bg-gray-50"] { background: ${BRAND.graphite} !important; }
  .blog-admin-page [class*="bg-gray-900"] { background: ${BRAND.black} !important; }
  .blog-admin-page [class*="text-gray-900"], .blog-admin-page [class*="text-gray-800"] { color: ${BRAND.white} !important; }
  .blog-admin-page [class*="text-gray-700"], .blog-admin-page [class*="text-gray-600"], .blog-admin-page [class*="text-gray-500"], .blog-admin-page [class*="text-gray-400"] { color: rgba(255,255,255,.58) !important; }
  .blog-admin-page [class*="text-[#ff0ea3]"], .blog-admin-page [class*="text-[#ec4899]"] { color: ${BRAND.lime} !important; }
  .blog-admin-page [class*="border-gray"] { border-color: rgba(255,255,255,.12) !important; }
  @media (max-width: 640px) { .blog-admin-page .admin-table-wrap { overflow: visible; } .blog-admin-page .admin-table { min-width: 0; } .blog-admin-page .admin-table thead { display: none; } .blog-admin-page .admin-table tr { display: block; padding: 1rem; border-bottom: 1px solid rgba(255,255,255,.1); } .blog-admin-page .admin-table td { display: block; padding: .35rem 0; border: 0; } .blog-admin-page .admin-table td:last-child { padding-top: .8rem; } }
  @media print { .blog-admin-page .admin-print-hide { display: none !important; } }
`;

interface Blog {
  id: string;
  title: string;
  content: string;
  image_url: string | null;
  category: string | null;
  status: "draft" | "published" | null;
  created_at: string | null;
  faqs?: { q: string; a: string }[];
  meta_title?: string;
  meta_description?: string;
  slug?: string;
  search_intent?: string;
  focus_keyword?: string;
  secondary_keywords?: string;
  views?: number;
}

const Summary = ({ label, value }: { label: string; value: number }) => (
  <div className="admin-surface border px-5 py-4">
    <p className="admin-subtle text-[10px] font-bold uppercase tracking-[0.18em]">{label}</p>
    <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
  </div>
);

const CategoryPicker = ({
  value,
  onChange,
  includeAll = false,
}: {
  value: string;
  onChange: (value: string) => void;
  includeAll?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const options = includeAll
    ? [{ id: "all", label: "All categories" }, ...CATEGORIES]
    : CATEGORIES;
  const selected = options.find((category) => category.id === value) || options[0];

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

type PasswordFlow = "sign-in" | "request-reset" | "reset-sent" | "update-password" | "reset-complete";

const BlogAdmin: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [blogError, setBlogError] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Partial<Blog> | null>(null);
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
  const [isAdmin, setIsAdmin] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [passwordFlow, setPasswordFlow] = useState<PasswordFlow>("sign-in");
  const [passwordResetError, setPasswordResetError] = useState("");
  const [passwordResetStatus, setPasswordResetStatus] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [recoverySessionMissing, setRecoverySessionMissing] = useState(false);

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
    const matchesQuery = !query || blog.title.toLowerCase().includes(query) || (blog.category || "").toLowerCase().includes(query);
    const matchesStatus = statusFilter === "all" || blog.status === statusFilter;
    const matchesCategory = categoryFilter === "all" || normalizeBlogCategory(blog.category) === categoryFilter;
    return matchesQuery && matchesStatus && matchesCategory;
  });

  const fetchBlogs = useCallback(async () => {
    try {
      setLoading(true);
      setBlogError(null);
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setBlogs(data ?? []);
    } catch (error) {
      console.error("Error fetching blogs:", error);
      setBlogError("Unable to load posts right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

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

      const authorized = user?.id === nextSession.user.id &&
        user.app_metadata?.role === "blog_admin";
      setSession(nextSession);
      setIsAdmin(authorized);
      setAuthError(authorized ? "" : "This account is not authorized to manage blog posts.");

      if (authorized) {
        await fetchBlogs();
      } else {
        setBlogs([]);
        setBlogError(null);
      }
    } catch (error) {
      if (checkSequence !== authCheckSequence.current) return;
      console.error("Could not verify blog administrator access:", error);
      setSession(nextSession);
      setIsAdmin(false);
      setBlogs([]);
      setBlogError(null);
      setAuthError("Unable to verify administrator access. Please sign in again.");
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

    if (recoveryRequested) {
      setPasswordFlow("update-password");
      setRecoverySessionMissing(false);
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!nextSession) {
        authCheckSequence.current += 1;
        setSession(null);
        setIsAdmin(false);
        setBlogs([]);
        setBlogError(null);
        setAuthLoading(false);
        return;
      }

      if (_event === "PASSWORD_RECOVERY") {
        authCheckSequence.current += 1;
        window.clearTimeout(authTimer);
        setSession(nextSession);
        setIsAdmin(false);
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
    setPasswordResetStatus("");

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error || !data.session) {
        if (error) console.error("Blog admin sign-in failed:", error);
        setAuthError("Unable to sign in. Check your credentials and administrator access.");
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
      setIsAdmin(false);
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
      setIsAdmin(false);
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

  const handleSave = async (status: "draft" | "published") => {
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

      if (status === "published") {
        let slugQuery = supabase
          .from("blogs")
          .select("id")
          .eq("slug", slug)
          .eq("status", "published");
        if (editingBlog.id) slugQuery = slugQuery.neq("id", editingBlog.id);
        const { data: slugMatches, error: slugError } = await slugQuery;
        if (slugError) throw new Error("Unable to validate this slug. Please try again.");
        if (slugMatches?.length) {
          setValidationError("A published post already uses this slug. Choose another.");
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
        faqs: editingBlog.faqs || [],
        meta_title: editingBlog.meta_title?.trim() || title,
        meta_description: editingBlog.meta_description?.trim() || content.slice(0, 160),
        slug,
        search_intent: editingBlog.search_intent || "Informational",
        focus_keyword: editingBlog.focus_keyword || null,
        secondary_keywords: editingBlog.secondary_keywords || null,
      };

      let writeError: { code?: string } | null = null;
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
        const { error } = await supabase
          .from("blogs")
          .insert([blogData])
          .select("id")
          .single();
        writeError = error;
      }
      if (writeError) {
        if (writeError.code === "23505") {
          setValidationError("A published post already uses this slug. Choose another.");
          slugRef.current?.focus();
          return;
        }
        throw new Error("Unable to save this post. Please try again.");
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
      toast.success(status === "published" ? "Post published successfully." : "Draft saved successfully.");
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

  const openForm = (blog?: Blog) => {
    setEditingBlog(blog
      ? { ...blog, category: normalizeBlogCategory(blog.category), faqs: blog.faqs?.map((faq) => ({ ...faq })) || [] }
      : { category: CATEGORIES[0].id, faqs: [] });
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
      <div className="min-h-screen flex items-center justify-center bg-[#0a0435]">
        <Loader2 className="animate-spin brand-lime" size={48} />
      </div>
    );
  }

  if (!session || passwordFlow !== "sign-in") {
    return (
      <div className="blog-admin-page min-h-screen flex flex-col">
        <Navbar />
        <style>{ADMIN_STYLES}</style>

        {/* ── Full Width Hero Section ── */}
        <section className="w-full border-b border-white/10 px-6 pb-16 pt-32 relative overflow-hidden" style={{ background: BRAND.black }}>
          {/* Glow orbs */}

          <div className="max-w-5xl mx-auto text-center relative z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2.5 rounded-full mb-8">
              <Lock size={14} className="brand-lime" />
              <span className="text-xs font-semibold text-white/80 tracking-widest uppercase">Secure admin access</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              Blog Admin
            </h1>
            <p className="text-white/80/70 text-lg md:text-xl font-light mb-14 max-w-2xl mx-auto leading-relaxed">
              Sign in to manage, publish, and curate Velnix blog content.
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
                {passwordFlow === "update-password" && "Choose a new password"}
                {passwordFlow === "reset-complete" && "Password updated"}
              </h2>
              <p className="admin-muted text-sm">
                {passwordFlow === "sign-in" && "Sign in with an authorized administrator account."}
                {passwordFlow === "request-reset" && "Enter your admin email and we'll send a secure reset link."}
                {passwordFlow === "reset-sent" && "Check your inbox and follow the password reset link."}
                {passwordFlow === "update-password" && "Choose a new password for your account."}
                {passwordFlow === "reset-complete" && "You can now sign in with your new password."}
              </p>
            </div>

            {passwordFlow === "sign-in" && authError && (
              <div role="alert" aria-live="assertive" className="mb-5 p-4 bg-red-50 text-red-700 text-sm rounded-xl border border-red-200 flex items-center gap-3">
                <span className="flex-shrink-0 w-5 h-5 bg-red-100 text-red-500 font-bold rounded-full flex items-center justify-center text-xs">!</span>
                {authError}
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
                    <input id="admin-email" name="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-12 px-4 rounded-none border border-gray-200 bg-white text-gray-900 outline-none focus:ring-2 focus:ring-[#ff0ea3]/20 focus:border-[#ff0ea3] transition-all text-sm"
                      placeholder="admin@example.com" />
                  </div>

                  <div>
                    <label htmlFor="admin-password" className="block text-sm font-semibold text-gray-700 tracking-wider mb-2">Password</label>
                    <input id="admin-password" name="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)}
                      className="w-full h-12 px-4 rounded-none border border-gray-200 bg-white text-gray-900 outline-none focus:ring-2 focus:ring-[#ff0ea3]/20 focus:border-[#ff0ea3] transition-all text-sm"
                      placeholder="Password" />
                  </div>

                  <button type="submit" disabled={authLoading}
                    className="w-full text-black font-medium py-4 transition-all duration-300 flex justify-center items-center shadow-lg disabled:opacity-60 disabled:cursor-not-allowed mt-2 rounded-none hover:shadow-[#B6FF00]/30 border border-black/10"
                    style={{ background: '#B6FF00' }}>
                    {authLoading ? <Loader2 className="animate-spin" size={20} /> : "Sign In securely →"}
                  </button>
                </form>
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
                    className="w-full h-12 rounded-none border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none transition-all focus:border-[#ff0ea3] focus:ring-2 focus:ring-[#ff0ea3]/20"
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
                    className="w-full h-12 rounded-none border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none transition-all focus:border-[#ff0ea3] focus:ring-2 focus:ring-[#ff0ea3]/20"
                    placeholder="At least 8 characters" />
                </div>
                <div>
                  <label htmlFor="admin-confirm-password" className="mb-2 block text-sm font-semibold tracking-wider text-gray-700">Confirm new password</label>
                  <input id="admin-confirm-password" name="confirm-password" type="password" autoComplete="new-password" minLength={8} required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full h-12 rounded-none border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none transition-all focus:border-[#ff0ea3] focus:ring-2 focus:ring-[#ff0ea3]/20"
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

        <Footer />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="blog-admin-page min-h-screen flex flex-col">
        <Navbar />
        <style>{ADMIN_STYLES}</style>
        <main className="flex flex-1 items-center justify-center px-6 py-24">
          <section className="admin-surface w-full max-w-lg border p-8 text-center">
            <Lock className="brand-lime mx-auto mb-4" size={36} aria-hidden="true" />
            <h1 className="mb-3 text-2xl font-bold text-white">Administrator access required</h1>
            <p role="alert" className="admin-muted mb-6">
              {authError || "This account is not authorized to manage blog posts."}
            </p>
            <button type="button" onClick={handleLogout} className="admin-primary px-6 py-3 font-semibold">
              Sign out
            </button>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="blog-admin-page min-h-screen flex flex-col">
      <Navbar />
      <style>{ADMIN_STYLES}</style>

      {/* Hero Section */}
      <section className="border-b border-white/10 px-4 pb-12 pt-28 shadow-inner relative overflow-hidden" style={{ background: BRAND.black }}>
        {/* Decorative background elements matching Footer */}

        <div className="max-w-6xl mx-auto text-center text-white relative z-10">
          <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-none mb-6 border border-white/20">
            <Lock size={22} className="brand-lime" />
          </div>
          <p className="brand-lime mb-3 text-xs font-semibold uppercase tracking-[0.22em]">Content management</p>
          <h1 className="brand-lime text-4xl md:text-6xl font-extrabold mb-5 tracking-tight">Blog Management</h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-light mb-8 leading-relaxed">
            Welcome back, <span className="brand-lime font-medium">{session.user.email || "Administrator"}</span>. Manage drafts, edit live articles, and publish new content.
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
              <h2 className="text-2xl font-bold text-white">Your posts</h2>
              <p className="admin-muted mt-1">Create, review, and publish your Velnix knowledge base.</p>
            </div>
            <button onClick={() => openForm()} className="admin-primary inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 font-semibold" style={{ background: BRAND.lime }}><Plus size={18} /> Create New Post</button>
          </div>

          <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Summary label="Total posts" value={blogs.length} />
            <Summary label="Published" value={blogs.filter((blog) => blog.status === "published").length} />
            <Summary label="Drafts" value={blogs.filter((blog) => blog.status === "draft").length} />
          </div>

          <div className="admin-surface mb-5 flex flex-col gap-3 border p-3 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1"><Search size={17} className="admin-subtle absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" /><label htmlFor="blog-search" className="sr-only">Search posts</label><input id="blog-search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search posts..." className="admin-control w-full pl-10 pr-3 text-sm" /></div>
            <div className="flex flex-col gap-3 sm:flex-row"><label className="sr-only" htmlFor="status-filter">Filter by status</label><select id="status-filter" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as "all" | "published" | "draft")} className="admin-control px-3 text-sm"><option value="all">All statuses</option><option value="published">Published</option><option value="draft">Draft</option></select><label className="sr-only" htmlFor="category-filter">Filter by category</label><div className="min-w-[220px]"><CategoryPicker value={categoryFilter} onChange={setCategoryFilter} includeAll /></div>{(searchQuery || statusFilter !== "all" || categoryFilter !== "all") && <button type="button" onClick={() => { setSearchQuery(""); setStatusFilter("all"); setCategoryFilter("all"); }} className="admin-control inline-flex items-center justify-center gap-2 px-3 text-sm"><X size={15} /> Clear</button>}</div>
          </div>

          {loading ? (
            <div role="status" className="flex justify-center py-24 bg-white rounded-none shadow-[0_0_40px_rgba(0,0,0,0.05)] border border-gray-200">
              <Loader2 className="animate-spin text-[#ff0ea3]" size={40} aria-hidden="true" />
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
              <div className="admin-table-wrap overflow-x-auto">
                <table className="admin-table w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="bg-white/5 border-b admin-divider text-white/60 text-xs">
                      <th className="p-4 font-semibold uppercase tracking-wider">Title</th>
                      <th className="p-4 font-semibold uppercase tracking-wider">Status</th>
                      <th className="p-4 font-semibold uppercase tracking-wider">Category</th>
                      <th className="p-4 font-semibold uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBlogs.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="p-12 text-center text-gray-500">
                          <div className="flex flex-col items-center justify-center">
                            <div className="bg-gray-50 p-4 rounded-none border border-gray-100 mb-3 text-[#ec4899]">
                              <Plus size={32} />
                            </div>
                            <p className="text-lg font-medium text-white">{blogs.length === 0 ? "No posts yet" : "No posts found"}</p>
                            <p className="admin-muted text-sm mt-1">{blogs.length === 0 ? "Create your first blog post to get started." : "Try changing your search or filters."}</p>
                            {blogs.length === 0 ? <button onClick={() => openForm()} className="admin-primary mt-5 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold" style={{ background: BRAND.lime }}><Plus size={16} /> Create New Post</button> : <button onClick={() => { setSearchQuery(""); setStatusFilter("all"); setCategoryFilter("all"); }} className="admin-control mt-5 px-4 py-2.5 text-sm">Clear Filters</button>}
                          </div>
                        </td>
                      </tr>
                    ) : (
                      filteredBlogs.map((blog) => (
                        <tr key={blog.id} className="admin-row border-b admin-divider transition text-white">
                          <td className="p-4 font-medium">
                            <div className="line-clamp-1">{blog.title}</div>
                            <div className="admin-subtle text-xs font-normal mt-1">
                              {blog.created_at ? new Date(blog.created_at).toLocaleDateString() : "Date unavailable"}
                            </div>
                          </td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-none text-xs font-semibold tracking-wide ${blog.status === 'published' ? 'admin-status' : 'admin-draft'}`}>
                              {(blog.status || "draft").toUpperCase()}
                            </span>
                          </td>
                          <td className="p-4 admin-muted capitalize text-sm">
                            {CATEGORIES.find(c => c.id === normalizeBlogCategory(blog.category))?.label || normalizeBlogCategory(blog.category) || "Uncategorized"}
                          </td>
                          <td className="p-4 flex gap-2 justify-end">
                            <button onClick={() => openForm(blog)} className="p-2 brand-lime hover:bg-white/10 rounded-none transition" title="Edit post" aria-label={`Edit ${blog.title}`}>
                              <Edit2 size={18} />
                            </button>
                            <button type="button" onClick={() => setPendingDelete(blog)} className="p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-none transition" title="Delete post" aria-label={`Delete ${blog.title}`}>
                              <Trash2 size={18} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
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
              <div className="w-10 h-10 bg-[#ff0ea3]/10 flex items-center justify-center rounded-none border border-[#ff0ea3]/20">
                <Edit2 size={20} className="text-[#ff0ea3]" />
              </div>
              <h2 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight">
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
                    className="w-full h-16 px-6 text-base md:text-lg font-bold rounded-none border-b-2 border-gray-100 bg-white text-gray-900 outline-none focus:border-[#ff0ea3] transition-all placeholder:text-gray-200"
                    placeholder="Enter a captivating title..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <label className="block text-xs font-black text-gray-400 tracking-[0.2em] mb-3 uppercase">Category Selection</label>
                    <CategoryPicker
                      value={editingBlog?.category || CATEGORIES[0].id}
                      onChange={(category) => setEditingBlog({ ...editingBlog, category })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-gray-400 tracking-[0.2em] mb-3 uppercase">Main Cover Image</label>
                    <div className="flex items-center gap-3">
                      <label className="cursor-pointer border-2 border-dashed border-gray-200 hover:border-[#ff0ea3] bg-white text-gray-600 h-14 px-6 rounded-none flex items-center justify-center gap-3 transition w-full group">
                        {uploadingImage ? <Loader2 className="animate-spin text-[#ff0ea3]" size={20} /> : <ImageIcon size={20} className="text-gray-400 group-hover:text-[#ff0ea3] transition-colors" />}
                        <span className="font-bold text-xs tracking-wider uppercase">
                          {uploadingImage ? "Uploading..." : "Upload New Cover"}
                        </span>
                        <input type="file" accept="image/jpeg,image/png,image/gif,image/webp,image/avif" className="hidden" onChange={handleImageUpload} disabled={uploadingImage} />
                      </label>
                    </div>
                  </div>
                </div>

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
                        <span className="text-white text-xs font-black tracking-widest uppercase bg-[#ff0ea3] px-4 py-2 shadow-xl">Active Cover Image</span>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="post-content" className="block text-xs font-black text-gray-400 tracking-[0.2em] mb-3 uppercase">Article Content (Markdown) *</label>
                  <div className="border border-gray-200 rounded-none focus-within:ring-4 focus-within:ring-[#ff0ea3]/5 focus-within:border-[#ff0ea3] transition-all overflow-hidden bg-white">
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
                      className="w-full p-8 outline-none resize-y text-gray-800 bg-transparent text-base md:text-lg leading-relaxed font-serif"
                      placeholder="Start sharing your knowledge here... Use Markdown for professional formatting."
                    />
                    <div className="bg-gray-50 border-t border-gray-100 p-4 px-6 flex justify-between items-center">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 text-[10px] font-black tracking-widest text-gray-400 uppercase">
                          <div className="w-2 h-2 rounded-full bg-green-400"></div>
                          Markdown Live
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <span className="text-[10px] font-black tracking-widest text-gray-400 uppercase">
                          {editingBlog?.content?.trim().split(/\s+/).filter(Boolean).length || 0} Words
                        </span>
                        <div className="w-1 h-1 rounded-full bg-gray-200"></div>
                        <span className="text-[10px] font-black tracking-widest text-gray-400 uppercase">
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
                      className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 text-[10px] font-black tracking-[0.2em] uppercase hover:bg-[#ff0ea3] transition-all"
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
                            <span className="text-[10px] font-black text-[#ff0ea3] tracking-widest mb-2 block uppercase">Question {index + 1}</span>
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
                              className="w-full h-12 px-0 border-b border-gray-200 bg-transparent text-gray-900 font-bold outline-none focus:border-[#ff0ea3] transition-all"
                            />
                          </div>
                          <div>
                            <span className="text-[10px] font-black text-[#ff0ea3] tracking-widest mb-2 block uppercase">Detailed Answer</span>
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
                      <h3 className="text-3xl md:text-4xl font-black text-[#0a0435] flex items-center gap-3 italic uppercase tracking-tighter">
                        <Lock className="text-[#ec4899]" size={28} />
                        SEO <span className="text-[#ec4899]">Settings</span>
                      </h3>
                    </div>
                    <div className="flex items-center gap-3 px-5 py-3 bg-gray-50 border border-gray-100 text-[#0a0435] text-xs font-black uppercase tracking-widest">
                      <CheckCircle size={16} className="text-green-500" /> SEO Readiness Check
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-8 space-y-12">
                      {/* Suggested URL Slug */}
                      <div className="bg-white p-0 group/seo transition-all">
                        <div className="flex justify-between items-center mb-4">
                          <label htmlFor="post-slug" className="block text-xs font-black text-[#ec4899] tracking-[0.2em] uppercase">Suggested URL Slug</label>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">/blog/...</span>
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
                          className="w-full bg-gray-50 border-0 border-l-4 border-gray-200 px-6 py-5 text-gray-900 font-bold text-lg md:text-xl outline-none focus:border-[#ec4899] focus:bg-white transition-all shadow-sm"
                        />
                        <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-gray-400">Use lowercase words separated by hyphens.</p>
                      </div>

                      {/* Meta Title */}
                      <div className="bg-white p-0 group/seo transition-all">
                        <div className="flex justify-between items-center mb-4">
                          <label className="block text-xs font-black text-[#ec4899] tracking-[0.2em] uppercase">Meta Title (Search Heading)</label>
                          <span className={`text-[9px] font-black uppercase tracking-tighter ${(editingBlog?.meta_title?.length || 0) > 60 ? 'text-red-500' : 'text-gray-400'}`}>
                            {editingBlog?.meta_title?.length || 0} / 60 CHARS
                          </span>
                        </div>
                        <input
                          type="text"
                          placeholder="e.g. How AI Chatbots Are Transforming Customer Support in 2026"
                          value={editingBlog?.meta_title || ""}
                          onChange={(e) => setEditingBlog({ ...editingBlog, meta_title: e.target.value })}
                          className="w-full bg-gray-50 border-0 border-l-4 border-gray-200 px-6 py-5 text-gray-900 font-bold text-xl md:text-2xl outline-none focus:border-[#ec4899] focus:bg-white transition-all shadow-sm"
                        />
                      </div>

                      {/* Meta Description */}
                      <div className="bg-white p-0 group/seo transition-all">
                        <div className="flex justify-between items-center mb-4">
                          <label className="block text-xs font-black text-[#ec4899] tracking-[0.2em] uppercase">Meta Description (Snippet)</label>
                          <span className={`text-[9px] font-black uppercase tracking-tighter ${(editingBlog?.meta_description?.length || 0) > 160 ? 'text-red-500' : 'text-gray-400'}`}>
                            {editingBlog?.meta_description?.length || 0} / 160 CHARS
                          </span>
                        </div>
                        <textarea
                          placeholder="Discover how AI chatbots are revolutionizing customer support in 2026 — what they do, when to deploy, and how to get started."
                          value={editingBlog?.meta_description || ""}
                          onChange={(e) => setEditingBlog({ ...editingBlog, meta_description: e.target.value })}
                          rows={6}
                          className="w-full bg-gray-50 border-0 border-l-4 border-gray-200 px-6 py-5 text-gray-600 text-base md:text-lg leading-relaxed outline-none focus:border-[#ec4899] focus:bg-white transition-all shadow-sm resize-y"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-4 space-y-10">
                      {/* Search Intent */}
                      <div className="bg-white p-0">
                        <label className="block text-xs font-black text-[#ec4899] tracking-[0.2em] mb-5 uppercase">Search Intent</label>
                        <select
                          value={editingBlog?.search_intent || "Informational"}
                          onChange={(e) => setEditingBlog({ ...editingBlog, search_intent: e.target.value })}
                          className="w-full bg-gray-50 border-0 border-l-4 border-gray-200 px-6 py-5 text-gray-900 font-bold text-base outline-none focus:border-[#ec4899] focus:bg-white transition-all shadow-sm"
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
                            <div key={i} className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-none text-[10px] font-black text-white border border-white/20 uppercase tracking-widest group transition-all hover:bg-white/10 hover:border-[#B6FF00]">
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
                        <label className="block text-xs font-black text-[#ec4899] tracking-[0.2em] mb-5 uppercase">Secondary Keywords</label>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {(editingBlog?.secondary_keywords || "").split(",").map(kw => kw.trim()).filter(Boolean).map((kw, i) => (
                            <div key={i} className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-none text-[10px] font-black text-white border border-white/20 uppercase tracking-widest group transition-all hover:bg-white/10 hover:border-[#ec4899]">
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
                          className="w-full bg-gray-50 border-0 border-l-4 border-gray-200 px-6 py-4 text-white placeholder:text-white/45 text-sm outline-none focus:border-[#ec4899] focus:bg-white transition-all shadow-sm"
                        />
                        <p className="text-[9px] text-gray-400 mt-3 font-bold uppercase tracking-widest italic flex items-center gap-1.5">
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
                  className="px-10 py-5 border-2 border-orange-500/20 bg-orange-50 text-orange-700 font-black text-xs tracking-[0.2em] uppercase hover:bg-orange-100 transition-all rounded-none shadow-sm"
                >
                  {saving ? "Saving..." : editingBlog?.status === "published" ? "Unpublish to Drafts" : "Save to Drafts"}
                </button>
                <button
                  type="button"
                  onClick={() => handleSave("published")}
                  disabled={saving || uploadingImage || uploadingContentImage}
                  className="px-12 py-5 text-black hover:text-black font-medium text-xs tracking-[0.2em] uppercase transition-all shadow-2xl hover:scale-[1.02] active:scale-95 rounded-none border border-black/10"
                  style={{ background: '#B6FF00' }}
                >
                  {saving ? "Saving..." : editingBlog?.status === "published" ? "Save Published Changes" : "Publish Live Post"}
                </button>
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

      <Footer />
    </div>
  );
};

export default BlogAdmin;
