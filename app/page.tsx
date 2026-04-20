"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  logoutUser,
  myProfile,
  refreshToken,
  updateProfile,
} from "./service/authAPI";

interface User {
  name: string;
  surname: string;
  address: string;
  phone: string;
  email: string;
}

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    let isMounted = true;

    async function checkAuth() {
      try {
        await refreshToken();
      } catch (err) {
        if (isMounted) {
          router.replace("/login");
        }
      }
    }

    checkAuth();

    return () => {
      isMounted = false;
    };
  }, [router]);

  const [userData, setUserData] = useState<User | null>(null);
  const [formData, setFormData] = useState<User | null>(null);

  useEffect(() => {
    async function UserData() {
      try {
        const req = await myProfile();
        setUserData(req);
        setFormData(req);
      } catch (err) {
        console.log("ERROR:", err);
      }
    }

    UserData();
  }, []);

  const [editField, setEditField] = useState<keyof User | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  let pressTimer: any;

  const handleMouseDown = (field: keyof User) => {
    pressTimer = setTimeout(() => {
      setEditField(field);
    }, 600);
  };

  const handleMouseUp = () => {
    clearTimeout(pressTimer);
  };

  const handleDoubleClick = (field: keyof User) => {
    setEditField(field);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!formData) return;

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async (field: keyof User) => {
    if (!formData) return;

    setLoading(true);
    setMessage("");

    try {
      await updateProfile({
        [field]: formData[field],
      });

      setUserData(formData);
      setMessage("✅ Saqlandi");
    } catch (err) {
      setMessage("❌ Xatolik yuz berdi");
    } finally {
      setLoading(false);
      setEditField(null);

      setTimeout(() => setMessage(""), 2000);
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    field: keyof User,
  ) => {
    if (e.key === "Escape") {
      setEditField(null);
      setFormData(userData);
    } else if (e.key === "Enter") {
      handleSave(field);
    }
  };

  const renderField = (label: string, field: keyof User) => {
    return (
      <h1 className="text-2xl font-medium">
        {label}:{" "}
        {editField === field ? (
          <input
            name={field}
            value={formData?.[field] || ""}
            onChange={handleChange}
            onBlur={() => handleSave(field)}
            onKeyDown={(e) => handleKeyDown(e, field)}
            autoFocus
            className="border px-2 py-1 rounded"
          />
        ) : (
          <span
            onDoubleClick={() => handleDoubleClick(field)}
            onMouseDown={() => handleMouseDown(field)}
            onMouseUp={handleMouseUp}
            onTouchStart={() => handleMouseDown(field)}
            onTouchEnd={handleMouseUp}
            className="cursor-pointer hover:text-blue-500"
          >
            {formData ? formData[field] : "Yuklanmoqda..."}
          </span>
        )}
      </h1>
    );
  };

  async function handleLogout() {
    try {
      await logoutUser();
      router.replace("/login");
    } catch (err) {
      console.log("ERROR:", err);
    }
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="flex flex-col gap-3">
        {renderField("Name", "name")}
        {renderField("Surname", "surname")}
        {renderField("Address", "address")}
        {renderField("Phone", "phone")}
        {renderField("Email", "email")}

        {loading && <p className="text-gray-500">Saqlanmoqda...</p>}

        {message && <p className="text-green-600">{message}</p>}

        <button
          onClick={handleLogout}
          className="bg-[#111827] py-2 px-4 rounded-md text-white cursor-pointer mt-10"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
