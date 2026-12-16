"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiUser, FiImage, FiMail, FiSave } from "react-icons/fi";
import { authClient, useSession } from "@/lib/auth-client";

export default function ProfilePage() {
  const { data: session } = useSession();
  const user = session?.user;

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setImage(user.image || "");
    }
  }, [user]);

  const avatar =
    image.trim().startsWith("http")
      ? image.trim()
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(name || "User")}&background=0F766E&color=fff`;

  const handleSave = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (name.trim().length < 2) newErrors.name = "Name must be at least 2 characters.";
    if (image.trim()) {
      try {
        const url = new URL(image.trim());
        if (!["http:", "https:"].includes(url.protocol)) throw new Error();
      } catch {
        newErrors.image = "Please enter a valid image link starting with https://";
      }
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      toast.error(Object.values(newErrors)[0]);
      return;
    }

    setSaving(true);
    const { error } = await authClient.updateUser({
      name: name.trim(),
      image: image.trim() || null,
    });
    setSaving(false);

    if (error) {
      toast.error(error.message || "Could not update your profile.");
      return;
    }
    toast.success("Your profile has been updated");
  };

  if (!user) return null;

  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold">My profile</h1>
      <p className="mt-2 opacity-75">Update how other volunteers see you.</p>

      <div className="mt-8 rounded-box border border-base-300 bg-base-100 shadow-lg overflow-hidden">
        {/* Profile header */}
        <div className="bg-primary text-primary-content p-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="avatar">
            <div className="w-24 rounded-full ring-4 ring-primary-content/40">
              <img src={avatar} alt={name || "Profile picture"} referrerPolicy="no-referrer" />
            </div>
          </div>
          <div className="text-center sm:text-left">
            <p className="text-2xl font-bold">{name || "Your name"}</p>
            <p className="mt-1 flex items-center justify-center sm:justify-start gap-2 opacity-90">
              <FiMail /> {user.email}
            </p>
          </div>
        </div>

        {/* Edit form */}
        <form onSubmit={handleSave} noValidate className="p-8 space-y-5">
          <div>
            <label htmlFor="name" className="block mb-2 font-medium">Name</label>
            <label className={`input w-full ${errors.name ? "input-error" : ""}`}>
              <FiUser className="opacity-60" />
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            {errors.name && <p className="mt-1 text-sm text-error">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="image" className="block mb-2 font-medium">
              Profile picture URL <span className="font-normal opacity-60">(optional)</span>
            </label>
            <label className={`input w-full ${errors.image ? "input-error" : ""}`}>
              <FiImage className="opacity-60" />
              <input
                id="image"
                type="url"
                placeholder="https://example.com/your-photo.jpg"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </label>
            {errors.image && <p className="mt-1 text-sm text-error">{errors.image}</p>}
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={saving}>
            {saving ? <span className="loading loading-spinner loading-sm" /> : <FiSave />}
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </main>
  );
}