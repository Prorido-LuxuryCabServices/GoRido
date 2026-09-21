import React, { useState } from 'react';
import { assets, ownerMenuLinks } from '../../assets/assets';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const Sidebar = () => {
  const { user, axios, fetchUser } = useAppContext();
  const location = useLocation();
  const [image, setImage] = useState('');

  const updateImage = async () => {
    try {
      const formData = new FormData();
      formData.append('image', image);

      const { data } = await axios.post('/api/owner/update-image', formData);

      if (data.success) {
        fetchUser();
        toast.success(data.message);
        setImage('');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <aside className="relative min-h-screen flex flex-col items-center pt-6 max-w-16 md:max-w-64 w-full border-r border-borderColor bg-white text-xs sm:text-sm shrink-0">
      {/* Brand & User Profile Box */}
      <div className="w-full px-4 mb-4 pb-4 border-b border-borderColor/60 text-center">
        <Link to="/" className="inline-block mb-3">
          <img src={assets.logo} alt="GoRido" className="h-7 w-auto mx-auto hidden md:block object-contain rounded-md" />
        </Link>

        <div className="group relative w-12 h-12 md:w-16 md:h-16 mx-auto">
          <label htmlFor="image" className="cursor-pointer">
            <img
              src={
                image
                  ? URL.createObjectURL(image)
                  : user?.image ||
                    'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=300'
              }
              alt=""
              className="h-full w-full rounded-full object-cover border-2 border-primary/20"
            />
            <input
              type="file"
              id="image"
              accept="image/*"
              hidden
              onChange={(e) => setImage(e.target.files[0])}
            />

            <div className="absolute inset-0 bg-black/40 rounded-full hidden group-hover:flex items-center justify-center text-white text-xs font-bold">
              Edit
            </div>
          </label>
        </div>

        {image && (
          <button
            className="mt-2 text-xs font-bold bg-primary text-white px-3 py-1 rounded-lg cursor-pointer"
            onClick={updateImage}
          >
            Save Photo
          </button>
        )}

        <div className="mt-2 hidden md:block">
          <p className="font-bold text-gray-900 text-sm truncate">{user?.name || 'Administrator'}</p>
          <span className="text-[11px] font-semibold text-primary uppercase tracking-wider bg-primary/10 px-2 py-0.5 rounded-md">
            {user?.role || 'Admin'}
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="w-full space-y-1 overflow-y-auto max-h-[calc(100vh-180px)] pb-8">
        {ownerMenuLinks.map((link, index) => {
          const isActive = location.pathname === link.path;
          return (
            <NavLink
              key={index}
              to={link.path}
              className={`relative flex items-center gap-3 w-full py-2.5 px-4 font-semibold transition ${
                isActive
                  ? 'bg-primary/10 text-primary font-bold'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <img
                src={isActive ? link.coloredIcon || link.icon : link.icon}
                alt=""
                className="w-4 h-4 shrink-0 opacity-80"
              />
              <span className="hidden md:inline">{link.name}</span>
              {isActive && (
                <div className="bg-primary w-1 h-6 rounded-l absolute right-0 top-1/2 -translate-y-1/2" />
              )}
            </NavLink>
          );
        })}

        <div className="pt-4 mt-4 border-t border-borderColor/60 px-4 hidden md:block">
          <Link
            to="/"
            className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-primary transition"
          >
            <span>←</span> Back to Main Website
          </Link>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
