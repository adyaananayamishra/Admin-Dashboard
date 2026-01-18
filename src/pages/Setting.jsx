import React from 'react';

const Setting = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Profile Settings</h2>
        <div className="space-y-2">
          <label className="block">
            Name:
            <input
              type="text"
              placeholder="Your Name"
              className="ml-2 border rounded px-2 py-1"
            />
          </label>
          <label className="block">
            Email:
            <input
              type="email"
              placeholder="you@example.com"
              className="ml-2 border rounded px-2 py-1"
            />
          </label>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Account Settings</h2>
        <div className="space-y-2">
          <label className="block">
            Password:
            <input
              type="password"
              placeholder="New Password"
              className="ml-2 border rounded px-2 py-1"
            />
          </label>
          <button className="mt-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Update Password
          </button>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Notifications</h2>
        <label className="flex items-center space-x-2">
          <input type="checkbox" />
          <span>Email notifications</span>
        </label>
        <label className="flex items-center space-x-2">
          <input type="checkbox" />
          <span>SMS notifications</span>
        </label>
      </section>
    </div>
  );
}

export default Setting;
