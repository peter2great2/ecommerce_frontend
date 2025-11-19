import React from "react";
import { useUser } from "../context/useUser";

const UserProfile: React.FC = () => {
  const { user, loading, error } = useUser();

  if (loading) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        <span className="ml-2">Loading user profile...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-md p-4 m-4">
        <div className="flex">
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">
              Error loading profile
            </h3>
            <div className="mt-2 text-sm text-red-700">{error}</div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center p-4">
        <p className="text-gray-500">No user profile available</p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg p-6 m-4">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">User Profile</h2>
      <div className="space-y-2">
        <p>
          <span className="font-medium">Name:</span> {user.firstName}{" "}
          {user.lastName}
        </p>
        <p>
          <span className="font-medium">Email:</span> {user.email}
        </p>
        {user.phone && (
          <p>
            <span className="font-medium">Phone:</span> {user.phone}
          </p>
        )}
        {user.dateOfBirth && (
          <p>
            <span className="font-medium">Date of Birth:</span>{" "}
            {user.dateOfBirth}
          </p>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
