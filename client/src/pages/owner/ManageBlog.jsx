import React, { useEffect, useState } from 'react';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import { BookOpen, Plus, Trash2, Edit3, Eye, CheckCircle, Clock, User, Sparkles } from 'lucide-react';

const categories = ["Road Trips", "Travel Tips", "Booking Guide", "Fleet & Luxury", "Company News"];

const ManageBlog = () => {
  const { axios } = useAppContext();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);

  const initialForm = {
    title: '',
    slug: '',
    category: 'Road Trips',
    summary: '',
    content: '',
    author: 'GoRido Editorial Team',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1200',
    isPublished: true,
    status: 'published',
    scheduledAt: ''
  };

  const [form, setForm] = useState(initialForm);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/blogs/admin/all');
      if (data.success) {
        setBlogs(data.blogs || []);
      }
    } catch (error) {
      toast.error(error.message || 'Error fetching blog articles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleOpenAdd = () => {
    setEditingBlog(null);
    setForm(initialForm);
    setModalOpen(true);
  };

  const handleOpenEdit = (b) => {
    setEditingBlog(b);
    setForm({
      title: b.title,
      slug: b.slug,
      category: b.category,
      summary: b.summary,
      content: b.content,
      author: b.author || 'GoRido Editorial Team',
      readTime: b.readTime || '5 min read',
      image: b.image,
      isPublished: b.isPublished !== undefined ? b.isPublished : true,
      status: b.status || (b.isPublished ? 'published' : 'draft'),
      scheduledAt: b.scheduledAt ? new Date(b.scheduledAt).toISOString().slice(0, 16) : ''
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.summary.trim() || !form.content.trim()) {
      return toast.error('Please fill in all required fields (title, summary, content)');
    }

    try {
      const payload = {
        ...form,
        id: editingBlog?._id
      };

      const { data } = await axios.post('/api/blogs/admin/save', payload);
      if (data.success) {
        toast.success(data.message);
        setModalOpen(false);
        fetchBlogs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message || 'Failed to save blog post');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this article?')) return;
    try {
      const { data } = await axios.delete(`/api/blogs/admin/${id}`);
      if (data.success) {
        toast.success(data.message);
        fetchBlogs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="flex-1 min-h-screen bg-[#F8FAFC] p-4 sm:p-6 md:p-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <Title title="Manage Blog Articles" subTitle="Publish travel itineraries, road trip guides and SEO articles" />
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 bg-primary hover:bg-primary-dull text-white rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-xs cursor-pointer active:scale-95"
        >
          <Plus size={16} />
          <span>Write New Article</span>
        </button>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400 font-medium text-sm">Loading articles...</div>
      ) : blogs.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center max-w-md mx-auto space-y-4">
          <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto">
            <BookOpen size={28} />
          </div>
          <h3 className="text-base font-bold text-slate-800">No Blog Posts Published</h3>
          <p className="text-xs text-slate-500">
            Publish SEO-optimized guides on outstation routes, airport travel, and car rental tips to rank on Google.
          </p>
          <button
            onClick={handleOpenAdd}
            className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold cursor-pointer"
          >
            Create First Article
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {blogs.map((b) => (
            <div
              key={b._id}
              className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video bg-slate-100 overflow-hidden">
                  <img src={b.image} alt={b.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-primary font-bold text-[10px] px-2.5 py-0.5 rounded-full shadow-xs">
                    {b.category}
                  </span>
                  <span
                    className={`absolute top-3 right-3 text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      b.status === 'scheduled' || (b.scheduledAt && new Date(b.scheduledAt) > new Date())
                        ? 'bg-amber-500 text-white'
                        : b.status === 'draft' || !b.isPublished
                        ? 'bg-slate-700 text-white'
                        : 'bg-emerald-500 text-white'
                    }`}
                  >
                    {b.status === 'scheduled' || (b.scheduledAt && new Date(b.scheduledAt) > new Date())
                      ? `🕒 Scheduled: ${new Date(b.scheduledAt).toLocaleDateString()}`
                      : b.status === 'draft' || !b.isPublished
                      ? 'Draft'
                      : 'Published'}
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium">
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {b.readTime || '5 min read'}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Eye size={11} />
                      {b.views || 0} views
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug">
                    {b.title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                    {b.summary}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-100 mt-2">
                <span className="text-[11px] text-slate-400 font-medium truncate max-w-[150px]">
                  By {b.author}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEdit(b)}
                    className="p-2 hover:bg-slate-100 text-slate-600 hover:text-primary rounded-xl transition cursor-pointer"
                    title="Edit Post"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(b._id)}
                    className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-xl transition cursor-pointer"
                    title="Delete Post"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Blog Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              {editingBlog ? 'Edit Blog Article' : 'Compose New Blog Post'}
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Publish rich articles with highway route itineraries, booking guides, or travel advice.
            </p>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Article Title</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                  placeholder="e.g. Best 5 Scenic Weekend Road Trips from Delhi"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:bg-white focus:border-primary focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:border-primary focus:outline-hidden"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Estimated Read Time</label>
                  <input
                    type="text"
                    value={form.readTime}
                    onChange={(e) => setForm({ ...form, readTime: e.target.value })}
                    placeholder="e.g. 6 min read"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-primary focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Author Name</label>
                  <input
                    type="text"
                    value={form.author}
                    onChange={(e) => setForm({ ...form, author: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-primary focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Featured Cover Image URL</label>
                  <input
                    type="url"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-primary focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Short Excerpt / Summary (SEO)</label>
                <textarea
                  rows={2}
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  required
                  placeholder="A concise 2-sentence summary that hooks travelers and appears in search snippets."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-primary focus:outline-hidden resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Article Body Content</label>
                <textarea
                  rows={8}
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  required
                  placeholder="Write the complete article content here. You can include paragraphs, bullet points, and road trip tips."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-primary focus:outline-hidden font-sans leading-relaxed"
                />
              </div>

              {/* Publishing Status & Scheduling (ADM-06) */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <label className="block text-xs font-bold text-slate-800">Publishing Status & Scheduling</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'published', label: '🚀 Publish Live', desc: 'Visible immediately' },
                    { id: 'scheduled', label: '🕒 Schedule', desc: 'Auto-publish on date' },
                    { id: 'draft', label: '📝 Draft', desc: 'Internal work-in-progress' }
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setForm({ ...form, status: s.id, isPublished: s.id !== 'draft' })}
                      className={`p-2.5 rounded-xl border text-left cursor-pointer transition ${
                        form.status === s.id
                          ? 'bg-white border-primary shadow-xs ring-1 ring-primary'
                          : 'bg-white/60 border-slate-200 hover:bg-white text-slate-600'
                      }`}
                    >
                      <p className={`text-xs font-bold ${form.status === s.id ? 'text-primary' : 'text-slate-800'}`}>
                        {s.label}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{s.desc}</p>
                    </button>
                  ))}
                </div>

                {form.status === 'scheduled' && (
                  <div className="pt-2">
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Select Publish Date & Time
                    </label>
                    <input
                      type="datetime-local"
                      required={form.status === 'scheduled'}
                      value={form.scheduledAt}
                      onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
                      className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:border-primary outline-none"
                    />
                    <p className="text-[10px] text-slate-500 mt-1">
                      Article will automatically unlock and appear on GoRido Blog once this timestamp arrives.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-primary hover:bg-primary-dull text-white rounded-xl text-xs font-bold transition shadow-xs cursor-pointer"
                >
                  {editingBlog ? 'Update Article' : 'Publish Article'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageBlog;
